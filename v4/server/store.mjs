import { constants } from 'node:fs';
import { copyFile, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { seedPosts, seedResidences } from './seeds.mjs';

const SEED_IMAGE_DIR = fileURLToPath(new URL('./seed-images', import.meta.url));
const UPLOAD_NAME_PATTERN = /^[A-Za-z0-9._-]+$/;

async function writeJsonAtomic(filePath, value) {
  const tempPath = `${filePath}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`;
  try {
    await writeFile(tempPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
    await rename(tempPath, filePath);
  } catch (error) {
    await rm(tempPath, { force: true });
    throw error;
  }
}

async function readCollection(filePath, key, seedValue) {
  let raw;
  try {
    raw = await readFile(filePath, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    const initial = structuredClone(seedValue);
    await writeJsonAtomic(filePath, initial);
    return initial;
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`Invalid JSON in ${filePath}`);
  }
  const list = Array.isArray(parsed) ? parsed : parsed?.[key];
  if (!Array.isArray(list)) throw new Error(`Expected an array of ${key} in ${filePath}`);
  return list;
}

async function copySeedImages(uploadsDir) {
  let names;
  try {
    names = await readdir(SEED_IMAGE_DIR);
  } catch (error) {
    if (error.code === 'ENOENT') return;
    throw error;
  }
  for (const name of names) {
    if (!UPLOAD_NAME_PATTERN.test(name) || name.startsWith('.')) continue;
    const source = join(SEED_IMAGE_DIR, name);
    const info = await stat(source);
    if (!info.isFile()) continue;
    const target = join(uploadsDir, name);
    try {
      await copyFile(source, target, constants.COPYFILE_EXCL);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
}

export async function createStore({ dataDir = process.env.DATA_DIR || './data' } = {}) {
  const root = resolve(dataDir);
  const uploadsDir = join(root, 'uploads');
  await mkdir(uploadsDir, { recursive: true });

  const postsPath = join(root, 'posts.json');
  const residencesPath = join(root, 'residences.json');
  const enquiriesPath = join(root, 'enquiries.json');

  const posts = await readCollection(postsPath, 'posts', seedPosts);
  const residences = await readCollection(residencesPath, 'residences', seedResidences);
  const enquiries = await readCollection(enquiriesPath, 'enquiries', []);
  await copySeedImages(uploadsDir);

  const queues = new Map();
  function persist(filePath, value) {
    const previous = queues.get(filePath) ?? Promise.resolve();
    const next = previous.catch(() => {}).then(() => writeJsonAtomic(filePath, value));
    queues.set(filePath, next);
    return next;
  }

  return {
    dataDir: root,
    uploadsDir,
    listPosts: () => posts,
    getPost: (slug) => posts.find((post) => post.slug === slug) ?? null,
    async createPost(post) {
      posts.push(post);
      await persist(postsPath, posts);
      return post;
    },
    async updatePost(slug, post) {
      const index = posts.findIndex((item) => item.slug === slug);
      if (index === -1) return null;
      posts[index] = post;
      await persist(postsPath, posts);
      return post;
    },
    async deletePost(slug) {
      const index = posts.findIndex((item) => item.slug === slug);
      if (index === -1) return false;
      posts.splice(index, 1);
      await persist(postsPath, posts);
      return true;
    },
    listResidences: () => residences,
    getResidence: (slug) => residences.find((residence) => residence.slug === slug) ?? null,
    async createResidence(residence) {
      residences.push(residence);
      await persist(residencesPath, residences);
      return residence;
    },
    async updateResidence(slug, residence) {
      const index = residences.findIndex((item) => item.slug === slug);
      if (index === -1) return null;
      residences[index] = residence;
      await persist(residencesPath, residences);
      return residence;
    },
    async deleteResidence(slug) {
      const index = residences.findIndex((item) => item.slug === slug);
      if (index === -1) return false;
      residences.splice(index, 1);
      await persist(residencesPath, residences);
      return true;
    },
    nextRefCode() {
      let highest = 0;
      for (const residence of residences) {
        const match = /^LBA-(\d+)$/i.exec(String(residence.refCode || ''));
        if (match) highest = Math.max(highest, Number(match[1]));
      }
      return `LBA-${String(highest + 1).padStart(4, '0')}`;
    },
    listEnquiries: () => enquiries,
    getEnquiry: (id) => enquiries.find((enquiry) => enquiry.id === id) ?? null,
    async createEnquiry(enquiry) {
      enquiries.push(enquiry);
      await persist(enquiriesPath, enquiries);
      return enquiry;
    },
    async updateEnquiry(id, enquiry) {
      const index = enquiries.findIndex((item) => item.id === id);
      if (index === -1) return null;
      enquiries[index] = enquiry;
      await persist(enquiriesPath, enquiries);
      return enquiry;
    },
    async deleteEnquiry(id) {
      const index = enquiries.findIndex((item) => item.id === id);
      if (index === -1) return false;
      enquiries.splice(index, 1);
      await persist(enquiriesPath, enquiries);
      return true;
    },
    async saveUpload(filename, bytes) {
      if (!UPLOAD_NAME_PATTERN.test(filename)) throw new Error('Invalid upload filename.');
      const tempPath = join(uploadsDir, `.${filename}.${randomBytes(4).toString('hex')}.tmp`);
      const targetPath = join(uploadsDir, filename);
      try {
        await writeFile(tempPath, bytes);
        await rename(tempPath, targetPath);
      } catch (error) {
        await rm(tempPath, { force: true });
        throw error;
      }
      return targetPath;
    },
  };
}
