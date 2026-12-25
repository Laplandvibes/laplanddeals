// Post-prerender SEO sync (25.12.2026):
// 1. Sets the exact short H1 and description from src/locales/seoMeta.ts in the static prerendered
//    crawlable block (#lv-prerender) on /, /hotels/, /activities/ in all 12 languages, without
//    touching the attributes or the rest of the harvested crawlable body.
// 2. Removes closed sibling domains (laplandhoteldeals.com, laplandtours.online) from static links.
// Fails the build if the count of updated H1s does not match 3 routes x 12 languages, so a silent
// selector miss can never ship stale H1s in the server HTML again.
import fs from 'node:fs';
import path from 'node:path';
import { SEO_META } from '../src/locales/seoMeta.ts';
import { DESTINATION_DEALS } from '../src/locales/rukaLevi.ts';

const EXTRA = {
  '/ruka/': Object.fromEntries(Object.entries(DESTINATION_DEALS.ruka).map(([l, v]) => [l, { h1: v.h1, description: v.description }])),
  '/levi/': Object.fromEntries(Object.entries(DESTINATION_DEALS.levi).map(([l, v]) => [l, { h1: v.h1, description: v.description }])),
};

const DIST = path.resolve('dist');
const LANG_MAP = {
  '': 'en', fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR',
  cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(full));
    else if (e.name === 'index.html') out.push(full);
  }
  return out;
}

let updated = 0;
let h1Matched = 0;
for (const file of walk(DIST)) {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  const segs = rel.replace(/(^|\/)index\.html$/, '').split('/').filter(Boolean);
  let langPrefix = '';
  if (segs[0] && segs[0] in LANG_MAP) {
    langPrefix = segs.shift();
  }
  const lang = LANG_MAP[langPrefix] || 'en';
  const route = segs.length ? `/${segs.join('/')}/` : '/';

  let html = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Remove closed sibling domains from static links.
  const cleaned = html.replace(/<a[^>]+href="https:\/\/(laplandhoteldeals\.com|laplandtours\.online)[^"]*"[^>]*>.*?<\/a>/gi, '');
  if (cleaned !== html) {
    html = cleaned;
    changed = true;
  }

  if (route in SEO_META || route in EXTRA) {
    const meta = route in SEO_META ? SEO_META[route][lang] : EXTRA[route][lang];
    const start = html.indexOf('<div id="lv-prerender"');
    if (start >= 0 && meta) {
      const rest = html.slice(start);
      const h1Re = /<h1([^>]*)>[\s\S]*?<\/h1>/;
      if (h1Re.test(rest)) {
        let next = rest.replace(h1Re, (_m, attrs) => `<h1${attrs}>${esc(meta.h1)}</h1>`);
        next = next.replace(/(<\/h1>\s*<p[^>]*>)[\s\S]*?(<\/p>)/, (_m, a, b) => `${a}${esc(meta.description)}${b}`);
        const h1Now = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(next)?.[1];
        if (h1Now === esc(meta.h1)) {
          h1Matched++;
          if (next !== rest) {
            html = html.slice(0, start) + next;
            changed = true;
          }
        }
      }
    }
  }

  if (changed) {
    fs.writeFileSync(file, html, 'utf8');
    updated++;
  }
}

const expected = Object.keys(SEO_META).length * 12 + Object.keys(EXTRA).length * 12;
console.log(`[sync-seo-h1] updated ${updated} prerendered HTML files, ${h1Matched} H1s match (expected ${expected})`);
if (h1Matched !== expected) {
  console.error(`[sync-seo-h1] refusing a green build: expected ${expected} H1 matches, got ${h1Matched}`);
  process.exit(1);
}
