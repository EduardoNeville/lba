import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createStore } from './store.mjs';
import { createRateLimiter, safeEqual, signToken, verifyToken } from './auth.mjs';

const DEFAULT_ADMIN_EMAIL = 'admin@legalboutiqueadvisers.com';
const MAX_JSON_BYTES = 1024 * 1024;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const TOKEN_TTL_SECONDS = 12 * 60 * 60;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 10;

const UPLOAD_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const STATIC_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const RESIDENCE_TYPES = ['villa', 'apartment', 'penthouse', 'townhouse', 'plot', 'finca', 'commercial'];
const RESIDENCE_AVAILABILITY = ['available', 'reserved', 'sold'];
const RESIDENCE_OPERATIONS = ['sale', 'rent'];
const RESIDENCE_STATUSES = ['draft', 'published'];
const PRICE_LABELS = ['fixed', 'from', 'reduced'];
const CONTACT_INTERESTS = ['residence', 'property', 'legal', 'private-client', 'general'];

class HttpError extends Error {
  constructor(status, message, headers = {}) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.headers = headers;
  }
}

function applySecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
}

function sendJson(res, status, body, headers = {}) {
  applySecurityHeaders(res);
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end(payload);
}

function sendMethodNotAllowed(res, allow) {
  sendJson(res, 405, { error: 'Method not allowed.' }, { Allow: allow });
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return String(first || req.socket?.remoteAddress || 'unknown').split(',')[0].trim() || 'unknown';
}

async function readBody(req, maxBytes) {
  const declared = Number(req.headers['content-length']);
  if (Number.isFinite(declared) && declared > maxBytes) {
    throw new HttpError(413, 'Request body is too large.', { Connection: 'close' });
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) throw new HttpError(413, 'Request body is too large.', { Connection: 'close' });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, total);
}

async function readJson(req) {
  const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') throw new HttpError(415, 'Content-Type must be application/json.');
  const body = await readBody(req, MAX_JSON_BYTES);
  if (body.length === 0) throw new HttpError(400, 'Request body is required.');
  let parsed;
  try {
    parsed = JSON.parse(body.toString('utf8'));
  } catch {
    throw new HttpError(400, 'Invalid JSON body.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new HttpError(400, 'Request body must be a JSON object.');
  }
  return parsed;
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'untitled';
}

function cleanString(value, name, { required = false, max = 5000 } = {}) {
  if (typeof value !== 'string') {
    if (required) throw new HttpError(400, `${name} is required.`);
    throw new HttpError(400, `${name} must be a string.`);
  }
  const trimmed = value.trim();
  if (required && !trimmed) throw new HttpError(400, `${name} is required.`);
  if (trimmed.length > max) throw new HttpError(400, `${name} must be ${max} characters or fewer.`);
  return trimmed;
}

function nullableString(value, name, max) {
  if (value === null) return null;
  if (typeof value !== 'string') throw new HttpError(400, `${name} must be a string.`);
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length > max) throw new HttpError(400, `${name} must be ${max} characters or fewer.`);
  return trimmed;
}

function imageUrlField(value, fallback = null) {
  if (value === undefined) return fallback;
  if (value === null) return null;
  if (typeof value !== 'string') throw new HttpError(400, 'Image URL must be a string.');
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length > 1000) throw new HttpError(400, 'Image URL is too long.');
  if (trimmed.startsWith('/uploads/')) {
    if (trimmed.includes('..')) throw new HttpError(400, 'Image URL is not allowed.');
    return trimmed;
  }
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  throw new HttpError(400, 'Image URL must be an http(s) URL or an /uploads/ path.');
}

function enumField(value, name, allowed) {
  if (typeof value !== 'string' || !allowed.includes(value)) {
    throw new HttpError(400, `${name} must be one of: ${allowed.join(', ')}.`);
  }
  return value;
}

function priceLabelField(value, fallback = null) {
  if (value === undefined) return fallback ?? null;
  if (value === null || value === '') return null;
  if (typeof value !== 'string' || !PRICE_LABELS.includes(value)) {
    throw new HttpError(400, 'Price label must be fixed, from, reduced or null.');
  }
  return value;
}

function numberField(value, name, { integer = false, min = 0, max = 1_000_000_000 } = {}) {
  if (value === null || value === '') return null;
  const number = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(number)) throw new HttpError(400, `${name} must be a number.`);
  if (number < min || number > max) throw new HttpError(400, `${name} is out of range.`);
  if (integer && !Number.isInteger(number)) throw new HttpError(400, `${name} must be a whole number.`);
  return number;
}

function booleanField(value, name, fallback) {
  if (value === undefined) return fallback;
  if (typeof value !== 'boolean') throw new HttpError(400, `${name} must be true or false.`);
  return value;
}

function stringListField(value, name, fallback) {
  if (value === undefined) return fallback;
  if (!Array.isArray(value)) throw new HttpError(400, `${name} must be a list.`);
  if (value.length > 60) throw new HttpError(400, `${name} has too many entries.`);
  const output = [];
  for (const item of value) {
    if (typeof item !== 'string') throw new HttpError(400, `${name} entries must be strings.`);
    const trimmed = item.trim();
    if (trimmed.length > 100) throw new HttpError(400, `${name} entry is too long.`);
    if (trimmed) output.push(trimmed);
  }
  return output;
}

function imagesField(value, fallback) {
  if (value === undefined) return fallback;
  if (!Array.isArray(value)) throw new HttpError(400, 'Images must be a list.');
  if (value.length > 50) throw new HttpError(400, 'Too many images.');
  return value.map((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new HttpError(400, `Image ${index + 1} must be an object.`);
    }
    const url = imageUrlField(item.url, null);
    if (!url) throw new HttpError(400, `Image ${index + 1} URL is required.`);
    const alt = item.alt === undefined || item.alt === null ? '' : cleanString(item.alt, `Image ${index + 1} alt`, { max: 300 });
    return { url, alt };
  });
}

function normalizePost(body, existing = null) {
  const now = new Date().toISOString();
  const title = body.title === undefined ? existing?.title : cleanString(body.title, 'Title', { required: true, max: 300 });
  if (!title) throw new HttpError(400, 'Title is required.');
  const rawSlug = typeof body.slug === 'string' && body.slug.trim() ? slugify(body.slug) : null;
  const slug = rawSlug ?? existing?.slug ?? slugify(title);
  const excerpt = body.excerpt === undefined ? (existing?.excerpt ?? '') : (body.excerpt === null ? '' : cleanString(body.excerpt, 'Excerpt', { max: 4000 }));
  const bodyMarkdown = body.bodyMarkdown === undefined ? (existing?.bodyMarkdown ?? '') : (body.bodyMarkdown === null ? '' : cleanString(body.bodyMarkdown, 'Body', { max: 100000 }));
  const coverImageUrl = imageUrlField(body.coverImageUrl, existing?.coverImageUrl ?? null);
  const status = body.status === undefined ? (existing?.status ?? 'draft') : enumField(body.status, 'Status', RESIDENCE_STATUSES);
  const author = body.author === undefined
    ? (existing?.author ?? 'Legal Boutique Advisers')
    : (body.author === null ? 'Legal Boutique Advisers' : (cleanString(body.author, 'Author', { max: 120 }) || 'Legal Boutique Advisers'));
  const createdAt = existing?.createdAt ?? now;
  const updatedAt = now;
  const publishedAt = status === 'published' ? (existing?.publishedAt ?? now) : (existing?.publishedAt ?? null);
  return { title, slug, excerpt, bodyMarkdown, coverImageUrl, status, author, createdAt, updatedAt, publishedAt };
}

function normalizeResidence(body, { existing = null, nextRefCode = () => 'LBA-0001' } = {}) {
  const now = new Date().toISOString();
  const title = body.title === undefined ? existing?.title : cleanString(body.title, 'Title', { required: true, max: 300 });
  if (!title) throw new HttpError(400, 'Title is required.');
  const rawSlug = typeof body.slug === 'string' && body.slug.trim() ? slugify(body.slug) : null;
  const slug = rawSlug ?? existing?.slug ?? slugify(title);

  let refCode;
  if (body.refCode === undefined || body.refCode === null || (typeof body.refCode === 'string' && !body.refCode.trim())) {
    refCode = existing?.refCode ?? nextRefCode();
  } else if (typeof body.refCode !== 'string') {
    throw new HttpError(400, 'Ref code must be a string.');
  } else {
    refCode = body.refCode.trim();
    if (refCode.length > 40) throw new HttpError(400, 'Ref code must be 40 characters or fewer.');
  }

  const status = body.status === undefined ? (existing?.status ?? 'draft') : enumField(body.status, 'Status', RESIDENCE_STATUSES);
  const availability = body.availability === undefined
    ? (existing?.availability ?? 'available')
    : enumField(body.availability, 'Availability', RESIDENCE_AVAILABILITY);
  const operation = body.operation === undefined ? (existing?.operation ?? 'sale') : enumField(body.operation, 'Operation', RESIDENCE_OPERATIONS);
  const type = body.type === undefined ? (existing?.type ?? 'villa') : enumField(body.type, 'Type', RESIDENCE_TYPES);
  const area = body.area === undefined ? (existing?.area ?? '') : (body.area === null ? '' : cleanString(body.area, 'Area', { max: 100 }));
  const district = body.district === undefined ? (existing?.district ?? '') : (body.district === null ? '' : cleanString(body.district, 'District', { max: 120 }));
  const price = body.price === undefined ? (existing?.price ?? null) : numberField(body.price, 'Price', { min: 0, max: 1_000_000_000 });
  const priceLabel = priceLabelField(body.priceLabel, existing?.priceLabel ?? null);
  const beds = body.beds === undefined ? (existing?.beds ?? null) : numberField(body.beds, 'Bedrooms', { integer: true, min: 0, max: 100 });
  const baths = body.baths === undefined ? (existing?.baths ?? null) : numberField(body.baths, 'Bathrooms', { integer: true, min: 0, max: 100 });
  const buildArea = body.buildArea === undefined ? (existing?.buildArea ?? null) : numberField(body.buildArea, 'Build area', { min: 0, max: 1_000_000 });
  const terraceArea = body.terraceArea === undefined ? (existing?.terraceArea ?? null) : numberField(body.terraceArea, 'Terrace area', { min: 0, max: 1_000_000 });
  const plotArea = body.plotArea === undefined ? (existing?.plotArea ?? null) : numberField(body.plotArea, 'Plot area', { min: 0, max: 100_000_000 });
  const yearBuilt = body.yearBuilt === undefined ? (existing?.yearBuilt ?? null) : numberField(body.yearBuilt, 'Year built', { integer: true, min: 1000, max: 3000 });
  const energyRating = body.energyRating === undefined
    ? (existing?.energyRating ?? '')
    : (body.energyRating === null ? '' : cleanString(body.energyRating, 'Energy rating', { max: 10 }));
  const features = stringListField(body.features, 'Features', existing?.features ?? []);
  const images = imagesField(body.images, existing?.images ?? []);
  if (status === 'published' && images.length === 0) throw new HttpError(400, 'Add at least one image before publishing.');
  const featured = booleanField(body.featured, 'Featured', existing?.featured ?? false);
  let featuredRank = existing?.featuredRank ?? 100;
  if (body.featuredRank !== undefined) {
    featuredRank = numberField(body.featuredRank, 'Featured rank', { integer: true, min: 0, max: 100000 }) ?? 100;
  }
  const excerpt = body.excerpt === undefined ? (existing?.excerpt ?? '') : (body.excerpt === null ? '' : cleanString(body.excerpt, 'Excerpt', { max: 4000 }));
  const descriptionMarkdown = body.descriptionMarkdown === undefined ? (existing?.descriptionMarkdown ?? '') : (body.descriptionMarkdown === null ? '' : cleanString(body.descriptionMarkdown, 'Description', { max: 100000 }));
  const createdAt = existing?.createdAt ?? now;
  const updatedAt = now;
  const publishedAt = status === 'published' ? (existing?.publishedAt ?? now) : (existing?.publishedAt ?? null);

  return {
    title,
    slug,
    refCode,
    status,
    availability,
    operation,
    type,
    area,
    district,
    price,
    priceLabel,
    beds,
    baths,
    buildArea,
    terraceArea,
    plotArea,
    yearBuilt,
    energyRating,
    features,
    images,
    featured,
    featuredRank,
    excerpt,
    descriptionMarkdown,
    createdAt,
    updatedAt,
    publishedAt,
  };
}

function normalizeEnquiry(body, existing = null) {
  const interest = body.interest === undefined ? existing?.interest : body.interest;
  if (typeof interest !== 'string' || !CONTACT_INTERESTS.includes(interest)) {
    throw new HttpError(400, 'Please choose an area of interest.');
  }
  const fullName = body.fullName === undefined ? existing?.fullName : cleanString(body.fullName, 'Full name', { required: true, max: 120 });
  if (!fullName) throw new HttpError(400, 'Please tell us your name.');
  let email;
  if (body.email === undefined) {
    email = existing?.email;
  } else {
    email = cleanString(body.email, 'Email', { required: true, max: 200 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Please enter a valid email address.');
  }
  if (!email) throw new HttpError(400, 'Please enter your email address.');
  const message = body.message === undefined ? existing?.message : cleanString(body.message, 'Message', { required: true, max: 5000 });
  if (!message) throw new HttpError(400, 'Please tell us how we can assist you.');
  const consent = body.consent === undefined ? (existing?.consent ?? false) : body.consent;
  if (consent !== true) throw new HttpError(400, 'We need your consent to contact you.');
  const phone = body.phone === undefined ? (existing?.phone ?? null) : nullableString(body.phone, 'Phone', 60);
  const country = body.country === undefined ? (existing?.country ?? null) : nullableString(body.country, 'Country', 80);
  const subject = body.subject === undefined ? (existing?.subject ?? null) : nullableString(body.subject, 'Subject', 200);
  const reference = body.reference === undefined ? (existing?.reference ?? null) : nullableString(body.reference, 'Reference', 80);
  return {
    id: existing?.id ?? randomUUID(),
    interest,
    fullName,
    email,
    phone,
    country,
    message,
    consent: true,
    subject,
    reference,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  };
}

function timeValue(value) {
  const parsed = Date.parse(value || '');
  return Number.isNaN(parsed) ? 0 : parsed;
}

function sortPosts(list) {
  return [...list].sort((a, b) => timeValue(b.publishedAt ?? b.updatedAt) - timeValue(a.publishedAt ?? a.updatedAt));
}

function sortResidences(list) {
  return [...list].sort((a, b) => (a.featuredRank ?? 100) - (b.featuredRank ?? 100) || timeValue(b.publishedAt) - timeValue(a.publishedAt));
}

function sortEnquiries(list) {
  return [...list].sort((a, b) => timeValue(b.createdAt) - timeValue(a.createdAt));
}

async function serveUpload(req, res, rest, method, store) {
  if (method !== 'GET' && method !== 'HEAD') return sendMethodNotAllowed(res, 'GET, HEAD');
  if (rest.length !== 1) throw new HttpError(404, 'Not found.');
  const filename = rest[0];
  if (!filename || filename === '.' || filename === '..' || filename.includes('/') || filename.includes('\\') || filename.includes('\0')) {
    throw new HttpError(404, 'Not found.');
  }
  const contentType = STATIC_TYPES[extname(filename).toLowerCase()];
  if (!contentType) throw new HttpError(404, 'Not found.');
  const uploadsDir = store.uploadsDir;
  const filePath = resolve(uploadsDir, filename);
  if (!filePath.startsWith(`${uploadsDir}${sep}`)) throw new HttpError(404, 'Not found.');
  let info;
  try {
    info = await stat(filePath);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') throw new HttpError(404, 'Not found.');
    throw error;
  }
  if (!info.isFile()) throw new HttpError(404, 'Not found.');
  applySecurityHeaders(res);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': info.size,
    'Cache-Control': 'public, max-age=86400',
    'Cross-Origin-Resource-Policy': 'same-origin',
  });
  if (method === 'HEAD') {
    res.end();
    return;
  }
  res.end(await readFile(filePath));
}

export function createRequestHandler({ store, adminEmail, adminPassword, sessionSecret }) {
  const loginLimiter = createRateLimiter({ windowMs: LOGIN_WINDOW_MS, max: LOGIN_MAX_ATTEMPTS });

  function requireAuth(req, res) {
    const header = req.headers.authorization || '';
    const match = /^Bearer\s+(.+)$/i.exec(header);
    if (!match) {
      sendJson(res, 401, { error: 'Authentication required.' });
      return null;
    }
    const payload = verifyToken(match[1].trim(), sessionSecret);
    if (!payload || payload.email !== adminEmail) {
      sendJson(res, 401, { error: 'Invalid or expired session.' });
      return null;
    }
    return payload;
  }

  async function handleLogin(req, res) {
    const ip = getClientIp(req);
    const limit = loginLimiter.consume(ip);
    if (!limit.allowed) {
      sendJson(res, 429, { error: 'Too many sign-in attempts. Please try again later.' }, { 'Retry-After': String(limit.retryAfter) });
      return;
    }
    const body = await readJson(req);
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!email || !password) throw new HttpError(400, 'Enter your email and password.');
    const emailMatches = safeEqual(email.toLowerCase(), adminEmail.toLowerCase());
    const passwordMatches = safeEqual(password, adminPassword);
    if (!emailMatches || !passwordMatches) throw new HttpError(401, 'Invalid email or password.');
    loginLimiter.reset(ip);
    const token = signToken({ email: adminEmail }, sessionSecret, TOKEN_TTL_SECONDS);
    sendJson(res, 200, { token, email: adminEmail });
  }

  async function handleUpload(req, res) {
    const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const extension = UPLOAD_TYPES[contentType];
    if (!extension) throw new HttpError(415, 'Only JPEG, PNG or WebP images can be uploaded.');
    const bytes = await readBody(req, MAX_UPLOAD_BYTES);
    if (bytes.length === 0) throw new HttpError(400, 'Upload body is empty.');
    const filename = `${randomUUID()}${extension}`;
    await store.saveUpload(filename, bytes);
    sendJson(res, 201, { url: `/uploads/${filename}` });
  }

  async function route(req, res) {
    const method = req.method || 'GET';
    const url = new URL(req.url || '/', 'http://localhost');
    let parts;
    try {
      parts = url.pathname.split('/').filter(Boolean).map((part) => decodeURIComponent(part));
    } catch {
      throw new HttpError(400, 'Invalid URL.');
    }

    if (parts[0] === 'uploads') {
      await serveUpload(req, res, parts.slice(1), method, store);
      return;
    }

    if (parts[0] !== 'api') throw new HttpError(404, 'Not found.');

    const resource = parts[1];
    const rawSub = parts[2] ?? null;
    const sub = resource === 'admin' && rawSub === 'uploads' ? 'upload' : rawSub;

    if (resource === 'health') {
      if (parts.length !== 2) throw new HttpError(404, 'Not found.');
      if (method !== 'GET') return sendMethodNotAllowed(res, 'GET');
      sendJson(res, 200, { ok: true, service: 'lba-api', time: new Date().toISOString() });
      return;
    }

    if (resource === 'posts') {
      if (method !== 'GET') return sendMethodNotAllowed(res, 'GET');
      if (parts.length === 2) {
        sendJson(res, 200, { posts: sortPosts(store.listPosts().filter((post) => post.status === 'published')) });
        return;
      }
      if (parts.length === 3) {
        const post = store.getPost(sub);
        if (!post || post.status !== 'published') throw new HttpError(404, 'Post not found.');
        sendJson(res, 200, { post });
        return;
      }
      throw new HttpError(404, 'Not found.');
    }

    if (resource === 'residences') {
      if (method !== 'GET') return sendMethodNotAllowed(res, 'GET');
      if (parts.length === 2) {
        sendJson(res, 200, { residences: sortResidences(store.listResidences().filter((residence) => residence.status === 'published')) });
        return;
      }
      if (parts.length === 3) {
        const residence = store.getResidence(sub);
        if (!residence || residence.status !== 'published') throw new HttpError(404, 'Residence not found.');
        sendJson(res, 200, { residence });
        return;
      }
      throw new HttpError(404, 'Not found.');
    }

    if (resource === 'contact') {
      const contactRoute = parts.length === 2 || (parts.length === 3 && sub === 'enquiries');
      if (!contactRoute) throw new HttpError(404, 'Not found.');
      if (method !== 'POST') return sendMethodNotAllowed(res, 'POST');
      const body = await readJson(req);
      const enquiry = normalizeEnquiry(body);
      await store.createEnquiry(enquiry);
      sendJson(res, 201, { enquiry });
      return;
    }

    if (resource === 'admin') {
      if (sub === 'login') {
        if (parts.length !== 3) throw new HttpError(404, 'Not found.');
        if (method !== 'POST') return sendMethodNotAllowed(res, 'POST');
        await handleLogin(req, res);
        return;
      }
      if (!requireAuth(req, res)) return;

      if (sub === 'me') {
        if (parts.length !== 3) throw new HttpError(404, 'Not found.');
        if (method !== 'GET') return sendMethodNotAllowed(res, 'GET');
        sendJson(res, 200, { email: adminEmail });
        return;
      }

      if (sub === 'posts') {
        if (parts.length === 3) {
          if (method === 'GET') {
            sendJson(res, 200, { posts: sortPosts(store.listPosts()) });
            return;
          }
          if (method === 'POST') {
            const body = await readJson(req);
            const post = normalizePost(body);
            if (store.getPost(post.slug)) throw new HttpError(409, 'A post with that slug already exists.');
            await store.createPost(post);
            sendJson(res, 201, { post });
            return;
          }
          return sendMethodNotAllowed(res, 'GET, POST');
        }
        if (parts.length === 4) {
          const slug = parts[3];
          if (method === 'GET') {
            const post = store.getPost(slug);
            if (!post) throw new HttpError(404, 'Post not found.');
            sendJson(res, 200, { post });
            return;
          }
          if (method === 'PUT' || method === 'PATCH') {
            const existing = store.getPost(slug);
            if (!existing) throw new HttpError(404, 'Post not found.');
            const body = await readJson(req);
            const post = normalizePost(body, existing);
            if (post.slug !== slug && store.getPost(post.slug)) throw new HttpError(409, 'A post with that slug already exists.');
            await store.updatePost(slug, post);
            sendJson(res, 200, { post });
            return;
          }
          if (method === 'DELETE') {
            const deleted = await store.deletePost(slug);
            if (!deleted) throw new HttpError(404, 'Post not found.');
            sendJson(res, 200, { ok: true });
            return;
          }
          return sendMethodNotAllowed(res, 'GET, PUT, PATCH, DELETE');
        }
        throw new HttpError(404, 'Not found.');
      }

      if (sub === 'residences') {
        if (parts.length === 3) {
          if (method === 'GET') {
            sendJson(res, 200, { residences: sortResidences(store.listResidences()) });
            return;
          }
          if (method === 'POST') {
            const body = await readJson(req);
            const residence = normalizeResidence(body, { nextRefCode: () => store.nextRefCode() });
            if (store.getResidence(residence.slug)) throw new HttpError(409, 'A residence with that slug already exists.');
            const refClash = store.listResidences().find((item) => String(item.refCode || '').toLowerCase() === residence.refCode.toLowerCase());
            if (refClash) throw new HttpError(409, 'A residence with that ref code already exists.');
            await store.createResidence(residence);
            sendJson(res, 201, { residence });
            return;
          }
          return sendMethodNotAllowed(res, 'GET, POST');
        }
        if (parts.length === 4) {
          const slug = parts[3];
          if (method === 'GET') {
            const residence = store.getResidence(slug);
            if (!residence) throw new HttpError(404, 'Residence not found.');
            sendJson(res, 200, { residence });
            return;
          }
          if (method === 'PUT' || method === 'PATCH') {
            const existing = store.getResidence(slug);
            if (!existing) throw new HttpError(404, 'Residence not found.');
            const body = await readJson(req);
            const residence = normalizeResidence(body, { existing, nextRefCode: () => store.nextRefCode() });
            if (residence.slug !== slug && store.getResidence(residence.slug)) throw new HttpError(409, 'A residence with that slug already exists.');
            const refClash = store.listResidences().find((item) => item.slug !== slug && String(item.refCode || '').toLowerCase() === residence.refCode.toLowerCase());
            if (refClash) throw new HttpError(409, 'A residence with that ref code already exists.');
            await store.updateResidence(slug, residence);
            sendJson(res, 200, { residence });
            return;
          }
          if (method === 'DELETE') {
            const deleted = await store.deleteResidence(slug);
            if (!deleted) throw new HttpError(404, 'Residence not found.');
            sendJson(res, 200, { ok: true });
            return;
          }
          return sendMethodNotAllowed(res, 'GET, PUT, PATCH, DELETE');
        }
        throw new HttpError(404, 'Not found.');
      }

      if (sub === 'enquiries') {
        if (parts.length === 3) {
          if (method !== 'GET') return sendMethodNotAllowed(res, 'GET');
          sendJson(res, 200, { enquiries: sortEnquiries(store.listEnquiries()) });
          return;
        }
        if (parts.length === 4) {
          const id = parts[3];
          if (method === 'GET') {
            const enquiry = store.getEnquiry(id);
            if (!enquiry) throw new HttpError(404, 'Enquiry not found.');
            sendJson(res, 200, { enquiry });
            return;
          }
          if (method === 'PATCH') {
            const existing = store.getEnquiry(id);
            if (!existing) throw new HttpError(404, 'Enquiry not found.');
            const body = await readJson(req);
            const enquiry = normalizeEnquiry(body, existing);
            await store.updateEnquiry(id, enquiry);
            sendJson(res, 200, { enquiry });
            return;
          }
          if (method === 'DELETE') {
            const deleted = await store.deleteEnquiry(id);
            if (!deleted) throw new HttpError(404, 'Enquiry not found.');
            sendJson(res, 200, { ok: true });
            return;
          }
          return sendMethodNotAllowed(res, 'GET, PATCH, DELETE');
        }
        throw new HttpError(404, 'Not found.');
      }

      if (sub === 'upload') {
        if (parts.length !== 3) throw new HttpError(404, 'Not found.');
        if (method !== 'POST') return sendMethodNotAllowed(res, 'POST');
        await handleUpload(req, res);
        return;
      }

      throw new HttpError(404, 'Not found.');
    }

    throw new HttpError(404, 'Not found.');
  }

  return async function handle(req, res) {
    try {
      await route(req, res);
    } catch (error) {
      if (res.headersSent) {
        res.destroy();
        return;
      }
      if (error instanceof HttpError) {
        sendJson(res, error.status, { error: error.message }, error.headers);
        return;
      }
      if (error && error.code === 'ENOENT') {
        sendJson(res, 404, { error: 'Not found.' });
        return;
      }
      console.error(error);
      sendJson(res, 500, { error: 'Internal server error.' });
    }
  };
}

export async function startServer({ env = process.env } = {}) {
  const adminEmail = String(env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim() || DEFAULT_ADMIN_EMAIL;
  const adminPassword = env.ADMIN_PASSWORD || '';
  const sessionSecret = env.SESSION_SECRET || '';
  if (!adminPassword || !sessionSecret) {
    throw new Error('ADMIN_PASSWORD and SESSION_SECRET must be set in the environment.');
  }
  const port = Number(env.PORT) || 3000;
  const dataDir = env.DATA_DIR || './data';
  const store = await createStore({ dataDir });
  const handler = createRequestHandler({ store, adminEmail, adminPassword, sessionSecret });
  const server = createServer(handler);
  await new Promise((resolveListen, rejectListen) => {
    server.once('error', rejectListen);
    server.listen(port, '0.0.0.0', () => {
      server.off('error', rejectListen);
      resolveListen();
    });
  });
  console.log(`lba-api listening on port ${port}`);
  return server;
}

const entryPath = process.argv[1];
if (entryPath && import.meta.url === pathToFileURL(resolve(entryPath)).href) {
  startServer().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
