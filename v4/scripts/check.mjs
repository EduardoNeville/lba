// Source contract check for LBA v4 (v3 recreation + v2 motion + panels + brand page +
// journal, residences, contact, admin API and logo animation).
// Run with `npm run check` (no browser or extra dependency needed).
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), 'utf8');
const fail = (message) => {
  console.error(`check failed: ${message}`);
  process.exitCode = 1;
};

const pkg = JSON.parse(read('package.json'));
const html = read('index.html');
const main = read('src/main.tsx');
const app = read('src/App.tsx');
const data = read('src/data.ts');
const header = read('src/components/Header.tsx');

if (pkg.name !== 'lba-v4') fail(`package name is ${pkg.name}`);
for (const dep of ['react', 'react-dom', 'lenis', 'react-router-dom', 'marked', 'dompurify']) {
  if (!pkg.dependencies?.[dep]) fail(`missing dependency ${dep}`);
}
if (!pkg.scripts?.build?.includes('tsc --noEmit')) fail('build script should run tsc --noEmit');

const files = [
  'vite.config.ts', 'tailwind.config.js', 'postcss.config.js', 'tsconfig.json',
  'Dockerfile', 'docker-compose.yml', 'deploy/nginx.conf', '.env.example',
  'src/index.css', 'src/motion.css', 'src/brand.css', 'src/blog.css',
  'src/residences.css', 'src/contact.css', 'src/admin.css',
  'src/motion/index.ts', 'src/motion/scroll.ts', 'src/motion/reveal.ts',
  'src/motion/parallax.ts', 'src/motion/tap.ts',
  'src/lib/api.ts', 'src/lib/markdown.ts', 'src/lib/format.ts',
  'src/components/ui.tsx', 'src/components/Reveal.tsx',
  'src/components/Header.tsx', 'src/components/Hero.tsx', 'src/components/hero.css',
  'src/components/Statement.tsx', 'src/components/Services.tsx',
  'src/components/Properties.tsx', 'src/components/Firm.tsx',
  'src/components/Team.tsx', 'src/components/CtaBand.tsx',
  'src/components/Footer.tsx', 'src/components/Ticker.tsx', 'src/components/ticker.css',
  'src/components/LogoAnimated.tsx', 'src/components/logo-animated.css',
  'src/assets/logoParts.ts', 'scripts/build-logo-parts.py',
  'src/components/residences/filters.ts', 'src/components/residences/meta.ts',
  'src/components/residences/PropertyCard.tsx', 'src/components/residences/ResidenceGallery.tsx',
  'src/components/admin/ui.tsx', 'src/components/admin/JournalManager.tsx',
  'src/components/admin/ResidencesManager.tsx', 'src/components/admin/ImageManager.tsx',
  'src/components/admin/EnquiriesPanel.tsx',
  'src/panel/PanelProvider.tsx', 'src/panel/panelData.ts', 'src/panel/panel.css',
  'src/pages/HomePage.tsx', 'src/pages/BrandPage.tsx', 'src/pages/BlogPage.tsx',
  'src/pages/BlogPostPage.tsx', 'src/pages/ResidencesPage.tsx', 'src/pages/ResidencePage.tsx',
  'src/pages/ContactPage.tsx', 'src/pages/AdminPage.tsx', 'src/pages/NotFoundPage.tsx',
  'server/index.mjs', 'server/store.mjs', 'server/auth.mjs', 'server/seeds.mjs',
  'server/Dockerfile', 'docs/API.md',
  'public/favicon.png',
  'public/fonts/MonaSansVF.ttf', 'public/fonts/MonaSansVF-Italic.ttf',
  'public/fonts/FiraMono-400.woff2', 'public/fonts/FiraMono-500.woff2',
  'public/brand-kit/lba-brand-kit.zip',
  'public/brand-kit/lba-logo-master.svg', 'public/brand-kit/lba-logo-burgundy.svg',
  'public/brand-kit/lba-logo-ink.svg', 'public/brand-kit/lba-logo-warmwhite.svg',
  'public/brand-kit/lba-logo-metal.svg',
  'public/brand-kit/lba-logo-burgundy.png', 'public/brand-kit/lba-logo-ink.png',
  'public/brand-kit/lba-logo-warmwhite.png', 'public/brand-kit/lba-logo-metal.png',
];
for (const file of files) {
  if (!existsSync(join(root, file))) fail(`missing ${file}`);
}
if (existsSync(join(root, 'src/components/header.css'))) fail('header.css should be gone (v3 navbar)');

// No em dashes anywhere in source, server, docs, README or SVG assets.
const emDashCheck = [
  'index.html', 'README.md', 'docs/API.md', '.env.example',
];
for (const file of emDashCheck) {
  if (existsSync(join(root, file)) && read(file).includes('\u2014')) fail(`em dash found in ${file}`);
}
const walk = (dir) => {
  if (!existsSync(join(root, dir))) return;
  for (const name of readdirSync(join(root, dir))) {
    const rel = join(dir, name);
    const stat = statSync(join(root, rel));
    if (stat.isDirectory()) walk(rel);
    else if (['.ts', '.tsx', '.js', '.mjs', '.py', '.css', '.html', '.svg', '.md', '.json'].includes(extname(name))) {
      if (stat.size > 2_000_000) continue;
      if (read(rel).includes('\u2014')) fail(`em dash found in ${rel}`);
    }
  }
};
for (const dir of ['src', 'server', 'scripts', 'docs', 'public/brand-kit']) walk(dir);
// Seeded JSON content must not contain em dashes either.
for (const file of ['data/posts.json', 'data/residences.json']) {
  if (existsSync(join(root, file)) && read(file).includes('\u2014')) fail(`em dash found in ${file}`);
}

const required = {
  'src/index.css': [
    /--accent: #4a1d1a/, /--accent-ink: #fffcf9/, /--accent: #c08a7c/,
    /\.link-underline/, /\.group-underline/, /background-size: 0% 1px/,
  ],
  'index.html': [/lba-theme/, /no-entrance/, /__lbaAlive/],
  'src/main.tsx': [/import '\.\/index\.css'/, /import '\.\/motion\.css'/, /__lbaAlive/],
  'src/App.tsx': [
    /BrowserRouter/, /Routes/, /Outlet/, /ScrollManager/, /SiteLayout/, /PanelProvider/,
    /path="\/blog"/, /path="\/blog\/:slug"/, /path="\/residences"/, /path="\/residences\/:slug"/,
    /path="\/contact"/, /path="\/admin"/, /path="\/brand"/, /bootMotion\(\)/,
  ],
  'src/data.ts': [
    /label: 'Law', href: '\/#law'/, /label: 'Residences', href: '\/residences'/,
    /label: 'Journal', href: '\/blog'/, /label: 'About', href: '\/#about'/,
    /panel: 'service-legal'/, /panel: 'property-1'/, /panel: 'team-marisela'/,
    /panel: 'area-buying'/, /export const situations/, /export const contact/,
  ],
  'src/motion/scroll.ts': [/Lenis/, /0\.115/, /lockScroll/, /unlockScroll/, /scrollToTop/, /onScroll/],
  'src/motion/reveal.ts': [/IntersectionObserver/, /MutationObserver/, /data-reveal/, /data-stagger/, /revealAtBottom/],
  'src/motion/parallax.ts': [/IntersectionObserver/, /MutationObserver/, /data-parallax/, /5\.2/],
  'src/motion/tap.ts': [/SCROLL_SETTLE_MS/, /lastScroll/, /scrolling/],
  'src/motion/index.ts': [/settled/, /entered/, /initReveal/, /initParallax/],
  'src/motion.css': [/\[data-reveal='photo'\]/, /\.photo > img\[data-parallax\]/, /prefers-reduced-motion/],
  'src/components/ui.tsx': [/export function Arrow/],
  'src/components/Header.tsx': [
    /sticky top-0 z-30 bg-background border-b border-border/, /NavLink/, /mobile-menu/,
    /link-underline/, /lba-theme/, /to="\/contact"/, /mobileNav/, /logo-lba-mark\.svg\?raw/,
  ],
  'src/components/Hero.tsx': [/data-hero/, /data-parallax/, /data-enter/, /hero__veil/, /group-underline/],
  'src/components/Statement.tsx': [/Reveal/, /Link to="\/contact"/, /link-underline/],
  'src/components/Services.tsx': [/usePanel/, /openPanel\(item\.panel\)/, /aria-haspopup="dialog"/, /group-underline/, /data-parallax/, /Link to="\/contact"/, /data-reveal="photo"/],
  'src/components/Properties.tsx': [/usePanel/, /openPanel\(item\.panel\)/, /group-underline/, /data-parallax/, /id="properties"/, /Link to="\/residences"/],
  'src/components/Firm.tsx': [/id="about"/, /link-underline/, /data-parallax/],
  'src/components/Team.tsx': [/usePanel/, /openPanel\(member\.panel\)/, /group-underline/, /Link to="\/contact"/],
  'src/components/CtaBand.tsx': [/Reveal/, /link-underline/, /to="\/contact"/, /data-parallax/],
  'src/components/Footer.tsx': [/link-underline/, /to="\/brand\/"/, /to="\/residences"/, /to="\/blog"/, /to="\/contact"/, /to="\/admin"/, /logo-lba\.svg\?raw/],
  'src/components/Ticker.tsx': [
    /useLayoutEffect/, /data-ready/, /openPanel\(item\.panel\)/, /LOOP_SPEED = 32/,
    /aria-hidden/, /Pause situations/, /Play situations/, /<svg/,
  ],
  'src/components/ticker.css': [/data-ready/, /@keyframes ticker/, /--accent/, /html:not\(\.touch\):not\(\.scrolling\)\) \.ticker:hover/, /prefers-reduced-motion/],
  'src/components/tap.ts': [/SCROLL_SETTLE_MS/, /lastScroll/],
  'src/components/LogoAnimated.tsx': [
    /LogoAnimatedMode/, /'rest' \| 'entrance' \| 'bounce' \| 'draw'/, /lba-glyph__stroke/,
    /pathLength/, /prefers-reduced-motion/, /LOGO_GLYPHS/, /dissectDx/,
  ],
  'src/components/logo-animated.css': [/lba-glyph__stroke/, /lba-glyph-stroke-draw/, /lba-glyph__fill/, /prefers-reduced-motion/],
  'src/assets/logoParts.ts': [
    /Cormorant Garamond/, /The Seasons Light/, /monogram/, /wordmark|word/,
    /LOGO_GLYPHS/, /LEGAL/, /BOUTIQUE/, /ADVISERS/, /dissectDx/,
  ],
  'scripts/build-logo-parts.py': [/Cormorant Garamond/, /The Seasons Light/, /DISSECT_GAP/, /dissectDx/, /LOGO_GLYPHS|logoParts\.ts/],
  'src/pages/BrandPage.tsx': [
    /logo-motion/, /LogoAnimated/, /lba-brand-kit\.zip/, /clipboard/, /lba-theme/,
    /document\.title/, /Draw/, /Entrance/, /Bounce/, /Dissect/, /Cormorant Garamond/,
    /logo-lba-mark\.svg\?raw/, /markOnly/,
  ],
  'src/pages/BlogPage.tsx': [/getPublishedPosts/, /document\.title/, /\/blog\//, /data-reveal/],
  'src/pages/BlogPostPage.tsx': [/getPublishedPost/, /renderMarkdown/, /useParams/, /document\.title/, /blog-prose/],
  'src/pages/ResidencesPage.tsx': [/getPublishedResidences/, /useSearchParams/, /residence-type|residence-search/, /setPageMeta/],
  'src/pages/ResidencePage.tsx': [/getPublishedResidence/, /renderMarkdown/, /ResidenceGallery|residence-prose/, /\/contact\?interest=residence/],
  'src/components/residences/ResidenceGallery.tsx': [/role="dialog"/, /aria-modal/, /Escape/, /lockScroll/, /unlockScroll/],
  'src/pages/ContactPage.tsx': [/submitEnquiry/, /useSearchParams/, /CONTACT_INTERESTS/, /contact-success/, /document\.title/],
  'src/pages/AdminPage.tsx': [/adminLogin/, /adminMe/, /sessionStorage/, /lba-admin-token/, /useSearchParams/, /document\.title/, /JournalManager|ResidencesManager|EnquiriesPanel/],
  'src/components/admin/JournalManager.tsx': [/adminCreatePost/, /adminUpdatePost/, /adminDeletePost/, /adminUploadImage/, /renderMarkdown|Preview/],
  'src/components/admin/ResidencesManager.tsx': [/adminCreateResidence/, /adminUpdateResidence/, /adminDeleteResidence/, /PROPERTY_FEATURES/, /priceLabel: form\.priceLabel === '' \? null : form\.priceLabel/],
  'src/components/admin/ImageManager.tsx': [/adminUploadImage/, /Upload images/, /Make cover/],
  'src/components/admin/EnquiriesPanel.tsx': [/adminListEnquiries/, /adminDeleteEnquiry/, /CONTACT_INTERESTS/],
  'src/lib/api.ts': [/getPublishedPosts/, /getPublishedResidences/, /submitEnquiry/, /adminLogin/, /adminUploadImage/, /adminListEnquiries/, /ResidenceInput/],
  'src/lib/markdown.ts': [/marked/, /DOMPurify/, /renderMarkdown/],
  'src/lib/format.ts': [/slugify/, /formatPrice/, /formatDate/],
  'src/panel/panelData.ts': [
    /id: 'area-law'/, /id: 'area-tax'/, /id: 'area-corporate'/, /id: 'area-buying'/,
    /id: 'area-relocation'/, /id: 'area-home'/, /id: 'service-legal'/, /id: 'service-property'/,
    /id: 'service-private-client'/, /id: 'team-marisela'/, /id: 'team-esther'/,
    /id: 'team-bettina'/, /id: 'team-joseluis'/, /id: 'team-galina'/,
    /id: 'property-1'/, /id: 'property-2'/,
  ],
  'src/panel/PanelProvider.tsx': [/usePanel/, /lockScroll/, /unlockScroll/, /panel-drawer/, /role="dialog"/, /Escape/, /\/contact\?subject=/, /Link/],
  'src/brand.css': [/\.brandpage/, /var\(--accent\)/, /brand-logo-motion/],
  'server/index.mjs': [
    /resource === 'health'/, /resource === 'posts'/, /resource === 'residences'/,
    /resource === 'contact'/, /sub === 'login'/, /sub === 'upload'/, /sub === 'enquiries'/,
    /requireAuth/, /parts\[0\] === 'uploads'/, /image\/jpeg/, /image\/png/, /image\/webp/,
    /DATA_DIR/,
  ],
  'server/auth.mjs': [/timingSafeEqual/, /createHmac/, /signToken/, /verifyToken/, /createRateLimiter/],
  'server/store.mjs': [/DATA_DIR|dataDir/, /rename|writeFile/],
  'server/seeds.mjs': [/buying-property-in-spain/, /villa-infinity-pool-golden-mile/, /LBA-0421/],
  'server/Dockerfile': [/node:24-bookworm-slim/, /USER node/, /EXPOSE 3000/, /HEALTHCHECK/],
  'docker-compose.yml': [
    /lba-api/, /lba-v4-web|lba-v4:/, /Host\(`lba-dev\.eduardoneville\.com`\)/,
    /ADMIN_PASSWORD/, /SESSION_SECRET/, /\.\/data:\/app\/data/, /proxy-net/,
    /depends_on/, /condition: service_healthy/,
  ],
  'deploy/nginx.conf': [
    /location \/api\//, /location \/uploads\//, /resolver 127\.0\.0\.11/, /lba-api:3000/,
    /location ~ \^\/brand\/\?\$/, /try_files \$uri \$uri\/ \/index\.html/,
    /Content-Security-Policy/, /X-Robots-Tag/, /client_max_body_size 5m/,
  ],
};
for (const [file, patterns] of Object.entries(required)) {
  if (!existsSync(join(root, file))) continue;
  const content = read(file);
  for (const pattern of patterns) {
    if (!pattern.test(content)) fail(`${file} does not match ${pattern}`);
  }
}

// Logo pipeline: full glyph outlines from Cormorant Garamond + The Seasons Light, no clip slices.
const logoPartsSource = read('src/assets/logoParts.ts');
const logoComponentSource = read('src/components/LogoAnimated.tsx');
if (/clip\s*:|LOGO_MASK|clipPath/.test(logoPartsSource)) fail('logoParts.ts still contains mask/clip slices');
if (/LOGO_MASK|clipPath|clip\s*:/.test(logoComponentSource)) fail('LogoAnimated.tsx still contains mask/clip logic');
if (/cloneNode/.test(logoComponentSource)) fail('unexpected cloneNode in LogoAnimated.tsx');

// The v4 header is a fixed editorial bar that becomes a floating capsule over the hero.
// Keep the old pill/sheet v2 names out, but allow the reference header states.
for (const banned of ['header__nav-pill', 'header-sheet', 'header.css']) {
  if (header.includes(banned)) fail(`Header.tsx still contains v2 header motion (${banned})`);
}
// LBA badges removed.
if (/export function Badge/.test(read('src/components/ui.tsx'))) fail('Badge should be removed from ui.tsx');
for (const file of ['src/components/Hero.tsx', 'src/components/Services.tsx', 'src/components/Properties.tsx']) {
  if (/<Badge/.test(read(file))) fail(`${file} still renders Badge`);
}
// Ticker duplicates are React-rendered (not DOM cloned) so panel handlers survive.
const ticker = read('src/components/Ticker.tsx');
if (/cloneNode/.test(ticker)) fail('Ticker.tsx must not clone DOM nodes');
if (!/\[\.\.\.row, \.\.\.row\]/.test(ticker)) fail('Ticker.tsx should render React duplicates');

// Brand page and new page CSS must stay scoped.
const scopedCss = [
  ['src/brand.css', '.brandpage'],
  ['src/blog.css', '.blog'],
  ['src/residences.css', '.residence|.res-'],
  ['src/contact.css', '.contact'],
  ['src/admin.css', '.admin'],
];
for (const [file, prefix] of scopedCss) {
  const css = read(file);
  const bad = css.split('\n').filter((line) => {
    const m = line.trim().match(/^([^{}]+)\{$/);
    if (!m) return false;
    const sel = m[1].trim();
    if (sel.startsWith('@') || /^(from|to|\d+%)$/.test(sel)) return false;
    return !(new RegExp(prefix).test(sel));
  });
  if (bad.length) fail(`unscoped selector in ${file}: ${bad[0].trim()}`);
}

// Content sanity.
const situationTitles = data.split('export const situations')[1]?.match(/title: '/g) || [];
if (situationTitles.length !== 10) fail(`expected 10 situations, found ${situationTitles.length}`);
if (!/Marbella · Costa del Sol/.test(data)) fail('v3 statement meta missing');
const assetFiles = readdirSync(join(root, 'src/assets'));
if (assetFiles.length < 18) fail(`expected at least 18 top-level assets, found ${assetFiles.length}`);
const seedImages = existsSync(join(root, 'server/seed-images')) ? readdirSync(join(root, 'server/seed-images')) : [];
if (seedImages.length < 10) fail(`expected at least 10 seed images, found ${seedImages.length}`);

// No host ports published for the proxied site.
if (/^\s*ports:/m.test(read('docker-compose.yml'))) fail('docker-compose.yml must not publish host ports');

if (!process.exitCode) {
  console.log(
    'check ok: v3 page + v2 motion + panels + burgundy accents + underline utilities + /brand, ' +
    'journal + residences + contact + admin pages, Node API + seeds + Docker/nginx wiring, ' +
    'logo dissection + animation, no em dashes'
  );
}
