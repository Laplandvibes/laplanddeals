// Generates light-mode 1200x630 OG cards (mallit-vaalea-20261223) using Playwright Chromium.
// Run on GitHub Actions before `npm run build` so og-jako.mjs picks up all 12-language cards.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
const { chromium } = req(process.env.PW_MODULE || 'playwright-core');
import { SEO_META } from '../src/locales/seoMeta.ts';

const ROOT = process.cwd();
const PUB = path.join(ROOT, 'public');
const OG_DIR = path.join(PUB, 'og');
fs.mkdirSync(OG_DIR, { recursive: true });

const logoSvg = fs.readFileSync(path.join(PUB, 'brand', 'laplanddeals-vaalealle.svg'), 'utf8');
const logoDataUrl = 'data:image/svg+xml;base64,' + Buffer.from(logoSvg).toString('base64');
const fontWoff = fs.readFileSync(path.join(PUB, 'fonts', 'SchibstedGrotesk-latin.woff2')).toString('base64');
const fontExtWoff = fs.readFileSync(path.join(PUB, 'fonts', 'SchibstedGrotesk-latin-ext.woff2')).toString('base64');

function imgDataUrl(relPath) {
  const buf = fs.readFileSync(path.join(PUB, relPath));
  const ext = path.extname(relPath).slice(1);
  const mime = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
  return `data:${mime};base64,${buf.toString('base64')}`;
}

const PHOTOS = {
  homeWinter: imgDataUrl('images/home-hero-1280.webp'),
  homeSummer: imgDataUrl('images/home-hero-summer-1280.webp'),
  hotels: imgDataUrl('images/hero-hotels-1280.webp'),
  activities: imgDataUrl('images/hero-activities-1280.webp'),
  flights: imgDataUrl('images/hero-flights-1280.webp'),
  cars: imgDataUrl('images/hero-cars-1280.webp'),
  packages: imgDataUrl('images/hero-packages-1280.webp'),
  summer: imgDataUrl('images/hero-summer-1280.webp'),
};

const LANG_SUFFIX = {
  en: '', fi: '-fi', sv: '-sv', de: '-de', fr: '-fr', es: '-es',
  it: '-it', nl: '-nl', 'pt-BR': '-pt-br', ja: '-ja', ko: '-ko', 'zh-CN': '-zh-cn',
};

function cardHtml(title, photoUrl, lang) {
  const isCjk = /^(ja|ko|zh)/.test(lang);
  const fontSize = isCjk ? 34 : title.length > 36 ? 34 : title.length > 26 ? 38 : 44;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
    @font-face { font-family: 'Schibsted Grotesk'; font-weight: 400 900; src: url(data:font/woff2;base64,${fontWoff}) format('woff2'); }
    @font-face { font-family: 'Schibsted Grotesk'; font-weight: 400 900; src: url(data:font/woff2;base64,${fontExtWoff}) format('woff2'); }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px; height: 630px; overflow: hidden;
      background: linear-gradient(180deg, #F4F8FD 0%, #DCE9F7 100%);
      font-family: 'Schibsted Grotesk', 'Noto Sans CJK JP', 'Noto Sans CJK KR', 'Noto Sans CJK SC', system-ui, sans-serif;
      display: flex; flex-direction: column; align-items: center; padding: 30px 64px 28px;
    }
    .logo { height: 42px; width: auto; display: block; }
    .line {
      margin-top: 14px; max-width: 1020px; text-align: center;
      font-size: ${fontSize}px; font-weight: 760; line-height: 1.15; letter-spacing: ${isCjk ? '0' : '-0.025em'};
      color: #002F6C; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .photo {
      margin-top: 22px; width: 1072px; flex: 1; border-radius: 22px; overflow: hidden;
      border: 1px solid #B4C7DD; box-shadow: 0 18px 34px -20px rgba(0,47,108,0.45);
      background: #C9D8E8;
    }
    .photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 45%; display: block; }
  </style></head><body>
    <img class="logo" src="${logoDataUrl}" alt="" />
    <div class="line">${title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</div>
    <div class="photo"><img src="${photoUrl}" alt="" /></div>
  </body></html>`;
}

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

async function renderCard(outPath, title, photoUrl, lang) {
  await page.setContent(cardHtml(title, photoUrl, lang), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: outPath, type: 'jpeg', quality: 84 });
}

// 1. Default homepage cards (og-winter.jpg, og-summer.jpg, og-default.jpg) + 12-language etusivu-* cards
const enHome = SEO_META['/'].en.ogTitle;
await renderCard(path.join(PUB, 'og-winter.jpg'), enHome, PHOTOS.homeWinter, 'en');
await renderCard(path.join(PUB, 'og-summer.jpg'), enHome, PHOTOS.homeSummer, 'en');
fs.copyFileSync(path.join(PUB, 'og-winter.jpg'), path.join(PUB, 'og-default.jpg'));

for (const [lang, suf] of Object.entries(LANG_SUFFIX)) {
  if (!suf) continue;
  const t = SEO_META['/'][lang].ogTitle;
  await renderCard(path.join(OG_DIR, `etusivu${suf}-winter.jpg`), t, PHOTOS.homeWinter, lang);
  await renderCard(path.join(OG_DIR, `etusivu${suf}-summer.jpg`), t, PHOTOS.homeSummer, lang);
}

// 2. Hotels & Activities (EN + 11 localized variants)
for (const [route, slug, photo] of [
  ['/hotels/', 'hotels', PHOTOS.hotels],
  ['/activities/', 'activities', PHOTOS.activities],
]) {
  for (const [lang, suf] of Object.entries(LANG_SUFFIX)) {
    const t = SEO_META[route][lang].ogTitle;
    const wPath = path.join(OG_DIR, `${slug}${suf}-winter.jpg`);
    const sPath = path.join(OG_DIR, `${slug}${suf}-summer.jpg`);
    await renderCard(wPath, t, photo, lang);
    fs.copyFileSync(wPath, sPath);
  }
}

// 3. Preserved subpages (/flights/, /cars/, /packages/, /summer/)
for (const [slug, title, photo] of [
  ['flights', 'Flights to Finnish Lapland', PHOTOS.flights],
  ['cars', 'Car Rental in Lapland', PHOTOS.cars],
  ['packages', 'Lapland Trip Ideas', PHOTOS.packages],
  ['summer', 'Lapland Summer Deals', PHOTOS.summer],
]) {
  const wPath = path.join(OG_DIR, `${slug}-winter.jpg`);
  const sPath = path.join(OG_DIR, `${slug}-summer.jpg`);
  await renderCard(wPath, title, photo, 'en');
  fs.copyFileSync(wPath, sPath);
}

await browser.close();
console.log('[make-light-og] generated all light-mode OG cards in public/og/');
