# LBA v4 API

Node 24 API for the Legal Boutique Advisers site. It uses only Node built-ins (no npm dependencies), runs as ESM, and stores JSON data under `DATA_DIR` (default `./data`).

## Runtime

- `PORT` defaults to `3000`.
- `DATA_DIR` defaults to `./data`. The directory holds `posts.json`, `residences.json`, `enquiries.json` and `uploads/`.
- `ADMIN_EMAIL` defaults to `admin@legalboutiqueadvisers.com`.
- `ADMIN_PASSWORD` and `SESSION_SECRET` are required. The server refuses to start without them.

Start locally:

```bash
DATA_DIR=./data ADMIN_PASSWORD=secret SESSION_SECRET=local-secret node server/index.mjs
```

In Docker Compose, `lba-api` runs behind nginx. Nginx proxies `/api/` and `/uploads/` to `lba-api:3000` and applies the 5 MB body limit.

## Storage and seeds

- Every JSON write is atomic: the server writes a temporary file and renames it over the target file, so readers never see a partial document.
- A fresh `DATA_DIR` is seeded from `server/seeds.mjs` with three published journal posts and seven residences (six published, one draft) including `villa-infinity-pool-golden-mile` with reference `LBA-0421`.
- Seed images in `server/seed-images/` are copied into `DATA_DIR/uploads/` on startup when missing. Seeded content uses local URLs under `/uploads/`.
- Uploaded files use random UUID filenames and live in `DATA_DIR/uploads/`.

## Response conventions

- JSON responses are UTF-8 objects. Errors use `{ "error": "message" }` with an appropriate 4xx or 5xx status.
- All API and upload responses include `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and a restrictive `Content-Security-Policy`. API JSON responses are sent with `Cache-Control: no-store`.
- Request bodies for JSON endpoints must use `Content-Type: application/json` and stay under 1 MB.

## Public endpoints

| Method | Path | Response |
| --- | --- | --- |
| GET | `/api/health` | `{ "ok": true, "service": "lba-api", "time": "ISO-8601" }` |
| GET | `/api/posts` | `{ "posts": Post[] }`, published only, newest first |
| GET | `/api/posts/:slug` | `{ "post": Post }`, published only; 404 for drafts or unknown slugs |
| GET | `/api/residences` | `{ "residences": Residence[] }`, published only |
| GET | `/api/residences/:slug` | `{ "residence": Residence }`, published only; 404 for drafts or unknown slugs |
| GET | `/uploads/:file` | Image bytes for `.jpg`, `.jpeg`, `.png` and `.webp` files in `DATA_DIR/uploads`; path traversal is rejected |

### Contact enquiries

`POST /api/contact/enquiries` submits an enquiry. `POST /api/contact` is accepted as an alias for the same handler.

Request body:

```json
{
  "interest": "residence",
  "fullName": "Ana Example",
  "email": "ana@example.com",
  "phone": "+32 470 00 00 00",
  "country": "Belgium",
  "message": "I would like to view the villa on the Golden Mile.",
  "consent": true,
  "subject": "Villa with infinity pool above the Golden Mile",
  "reference": "LBA-0421"
}
```

- `interest` must be one of `residence`, `property`, `legal`, `private-client` or `general`.
- `fullName`, `email`, `message` and `consent: true` are required. `email` must look like an email address.
- `phone`, `country`, `subject` and `reference` are optional strings.
- Success returns `201` with `{ "enquiry": Enquiry }`. Invalid input returns `400` with `{ "error": "..." }`.

## Admin authentication

`POST /api/admin/login` accepts `{ "email": "...", "password": "..." }` and returns `{ "token": "...", "email": "..." }`.

- Credentials are compared with `timingSafeEqual` after hashing, so comparisons do not leak timing or length.
- The token is an HMAC-SHA256 signed payload using `SESSION_SECRET`, valid for 12 hours. It contains `email`, `iat` and `exp`.
- Login is rate limited per client IP with `createRateLimiter`: 10 attempts per 15 minutes. A successful login resets the counter. Rate-limited requests receive `429` with `Retry-After`.
- Protected routes read `Authorization: Bearer <token>` and reject missing, invalid or expired tokens with `401`.

`GET /api/admin/me` returns `{ "email": "admin@legalboutiqueadvisers.com" }` for a valid token.

## Admin endpoints

All admin endpoints except login require a valid bearer token.

### Journal posts

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/admin/posts` | `{ "posts": Post[] }`, all statuses |
| POST | `/api/admin/posts` | Create a post; `201` with `{ "post": Post }` |
| GET | `/api/admin/posts/:slug` | `{ "post": Post }` |
| PUT, PATCH | `/api/admin/posts/:slug` | Update a post; `{ "post": Post }` |
| DELETE | `/api/admin/posts/:slug` | Delete a post; `{ "ok": true }` |

Post input fields: `title` (required), `slug` (optional, derived from the title when blank), `excerpt`, `bodyMarkdown`, `coverImageUrl` (nullable, must be an `http(s)` URL or an `/uploads/` path), `status` (`draft` or `published`), `author`. The server sets `createdAt`, `updatedAt` and `publishedAt`. Duplicate slugs return `409`.

### Residences

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/admin/residences` | `{ "residences": Residence[] }`, all statuses |
| POST | `/api/admin/residences` | Create a residence; `201` with `{ "residence": Residence }` |
| GET | `/api/admin/residences/:slug` | `{ "residence": Residence }` |
| PUT, PATCH | `/api/admin/residences/:slug` | Update a residence; `{ "residence": Residence }` |
| DELETE | `/api/admin/residences/:slug` | Delete a residence; `{ "ok": true }` |

Residence input fields: `title` (required), `slug`, `refCode` (when blank on create the server assigns the next `LBA-####`), `status`, `availability` (`available`, `reserved`, `sold`), `operation` (`sale`, `rent`), `type` (`villa`, `apartment`, `penthouse`, `townhouse`, `plot`, `finca`, `commercial`), `area`, `district`, `price`, `priceLabel` (`null`, `fixed`, `from`, `reduced`), `beds`, `baths`, `buildArea`, `terraceArea`, `plotArea`, `yearBuilt`, `energyRating`, `features`, `images` (`[{ "url": "...", "alt": "..." }]`), `featured`, `featuredRank`, `excerpt`, `descriptionMarkdown`. A published residence must have at least one image. Duplicate slugs or ref codes return `409`.

### Enquiries

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/admin/enquiries` | `{ "enquiries": Enquiry[] }`, newest first |
| GET | `/api/admin/enquiries/:id` | `{ "enquiry": Enquiry }` |
| PATCH | `/api/admin/enquiries/:id` | Update enquiry fields; `{ "enquiry": Enquiry }` |
| DELETE | `/api/admin/enquiries/:id` | Delete an enquiry; `{ "ok": true }` |

### Image uploads

`POST /api/admin/uploads` accepts a raw binary body with `Content-Type` set to `image/jpeg`, `image/png` or `image/webp` and a maximum size of 4 MB. `POST /api/admin/upload` is accepted as an alias. The optional `X-File-Name` header is not used for the stored filename.

Success returns `201` with `{ "url": "/uploads/<uuid>.<ext>" }`. Unsupported media types return `415`; oversized bodies return `413`; empty bodies return `400`.

## Data models

### Post

`{ title, slug, excerpt, bodyMarkdown, coverImageUrl, status, author, createdAt, updatedAt, publishedAt }`

- `status`: `draft` or `published`.
- Dates are ISO-8601 strings. `publishedAt` is `null` while a post has never been published.

### Residence

`{ title, slug, refCode, status, availability, operation, type, area, district, price, priceLabel, beds, baths, buildArea, terraceArea, plotArea, yearBuilt, energyRating, features, images, featured, featuredRank, excerpt, descriptionMarkdown, createdAt, updatedAt, publishedAt }`

- Numeric fields accept numbers or numeric strings and store numbers or `null`.
- `priceLabel` stores `null`, `fixed`, `from` or `reduced`.
- `images` is an ordered list of `{ url, alt }`; the first image is the cover in the admin UI.

### Enquiry

`{ id, interest, fullName, email, phone, country, message, consent, subject, reference, createdAt }`

- `id` is a random UUID.
- Optional fields store `null` when absent.

## Security notes

- Only published posts and residences are exposed on public routes.
- Static `/uploads/` serving decodes and validates a single filename, requires a known image extension, and checks the resolved path stays inside `DATA_DIR/uploads`.
- Admin authentication failures and validation errors do not expose internal details. Unexpected errors return a generic `500`.
- Upload MIME types are limited to JPEG, PNG and WebP. Image magic bytes are not verified; nginx applies `nosniff` and the API sends `nosniff` plus a restrictive CSP. Upgrade here if untrusted uploads ever need content inspection.
