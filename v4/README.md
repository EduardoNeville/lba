# Legal Boutique Advisers v4

The marketing site for Legal Boutique Advisers: a lawyer, real estate and private client team in Marbella. Built with React 19, Vite 8, Tailwind CSS 3.4 and a small Node 24 API with no npm runtime dependencies.

## Run locally

```sh
npm install
npm run build
npm run check
npm run preview -- --host 127.0.0.1 --port 4173
```

For the full site with the API, start the API on port 3000 and use the Vite proxy:

```sh
DATA_DIR=./data \
ADMIN_EMAIL=admin@legalboutiqueadvisers.com \
ADMIN_PASSWORD=choose-a-strong-password \
SESSION_SECRET=choose-a-long-random-secret \
node server/index.mjs

npm run dev -- --host 0.0.0.0 --port 5173
```

`npm run preview` also proxies `/api` and `/uploads` to port 3000. Without the API the public pages fall back to bundled posts and residences, and enquiries are kept locally in the browser.

## Routes

- `/` home: Kobu-inspired sticky editorial bar, image-led hero carousel with service chips and partner card, two-tone firm statement, staggered service photo collage, unboxed situations ticker, warm Residences band, On location Marbella, The Journal, enquiry band and giant LBA footer wordmark. Includes the Vercel demo interaction patterns: scroll reveals, parallax, reading panel drawer, search/menu sheet, theme toggle and subject carry-over.
- `/blog` and `/blog/:slug` journal and article pages.
- `/residences` and `/residences/:slug` searchable residence portfolio and detail pages.
- `/contact` private enquiry form with server-side validation when the API is running.
- `/admin` token-protected workspace for journal posts, residences and enquiries.
- `/brand` standalone brand guidelines page.
- `/privacy` and `/terms` legal pages.

## Brand guidelines

The `/brand` page presents two supplied logos as distinct assets:

- **LBA monogram**: the LBA letterforms, for avatars, favicons and square spaces.
- **Legal Boutique Advisers lockup**: the full mark and wordmark signature, with a derived wordmark-only crop for situations where the monogram is already present.

Each form has its own colourways, clear-space diagram, misuse rules and downloadable SVG/PNG files in `public/brand-kit/`. The combined kit is `public/brand-kit/lba-brand-kit.zip`. The brand page also includes palette, type scale, theme toggle and interactive monogram/lockup animation controls.

## API and deployment

The Node API is documented in `docs/API.md`. It seeds `data/posts.json` and `data/residences.json`, writes atomically under `DATA_DIR`, signs admin tokens with HMAC-SHA256 and serves uploaded images under `/uploads/`.

Docker Compose builds the static nginx frontend (`lba-v4`) and the API (`lba-api`). Nginx proxies `/api/` and `/uploads/` to the API and serves the SPA with a `/brand` fallback.
