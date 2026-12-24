// Post-prerender SEO sync (25.12.2026):
// 1. Sets exact short H1 from src/locales/seoMeta.ts in static prerendered HTML on /, /hotels/, /activities/ (12 languages).
// 2. Replaces stale #lv-prerender text on /, /hotels/, /activities/ with localized DEALS_UI permanent content (no partner price lists, >= 300 words).
// 3. Removes closed domains (laplandhoteldeals.com, laplandtours.online) from static prerender links.
import fs from 'node:fs';
import path from 'node:path';
import { SEO_META } from '../src/locales/seoMeta.ts';
import { DEALS_UI } from '../src/locales/dealsUi.ts';

const DIST = path.resolve('dist');
const LANG_MAP = {
  '': 'en', fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR',
  cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function buildBodyParagraphs(route, lang) {
  const ui = DEALS_UI[lang];
  const parts = [];
  if (route === '/') {
    parts.push(ui.board.title, ui.board.lead, ui.empty.lead, ui.empty.appTitle, ui.empty.appLead);
    parts.push(ui.how.title, ui.how.lead);
    for (const s of ui.how.steps) parts.push(s.title, s.body);
    parts.push(ui.browse.title, ui.browse.lead, ui.browse.hotelsTitle, ui.browse.hotelsBody, ui.browse.activitiesTitle, ui.browse.activitiesBody);
    parts.push(ui.faq.title, ui.faq.lead);
    for (const f of ui.faq.items) parts.push(f.q, f.a);
    parts.push(ui.related.title, ui.related.lead, ui.related.stays.body, ui.related.activities.body, ui.related.hub.body);
  } else if (route === '/hotels/') {
    parts.push(ui.board.hotelsTitle, ui.board.hotelsLead, ui.empty.lead, ui.empty.appTitle, ui.empty.appLead);
    parts.push(ui.hotelsGuide.title, ui.hotelsGuide.lead);
    for (const c of ui.hotelsGuide.cards) parts.push(c.title, c.body);
    parts.push(ui.how.title, ui.how.lead);
    for (const s of ui.how.steps) parts.push(s.title, s.body);
    for (const f of ui.faq.items) parts.push(f.q, f.a);
  } else if (route === '/activities/') {
    parts.push(ui.board.activitiesTitle, ui.board.activitiesLead, ui.empty.lead, ui.empty.appTitle, ui.empty.appLead);
    parts.push(ui.activitiesGuide.title, ui.activitiesGuide.lead);
    for (const c of ui.activitiesGuide.cards) parts.push(c.title, c.body);
    parts.push(ui.how.title, ui.how.lead);
    for (const s of ui.how.steps) parts.push(s.title, s.body);
    for (const f of ui.faq.items) parts.push(f.q, f.a);
  }
  return parts.map((t) => `<p>${esc(t)}</p>`).join('');
}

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

  // Remove closed sibling domains from static links
  const cleaned = html.replace(/<a[^>]+href="https:\/\/(laplandhoteldeals\.com|laplandtours\.online)[^"]*"[^>]*>.*?<\/a>/gi, '');
  if (cleaned !== html) {
    html = cleaned;
    changed = true;
  }

  if (route in SEO_META) {
    const meta = SEO_META[route][lang];
    const pfx = langPrefix ? `/${langPrefix}` : '';
    const navLinks = [
      `${pfx}/`, `${pfx}/hotels/`, `${pfx}/activities/`,
      `${pfx}/flights/`, `${pfx}/cars/`, `${pfx}/packages/`, `${pfx}/summer/`,
    ].map((href) => `<a href="${href}">${href}</a>`).join(' ');
    const block = `<div id="lv-prerender"><h1>${esc(meta.h1)}</h1><p>${esc(meta.description)}</p><nav>${navLinks}</nav>${buildBodyParagraphs(route, lang)}</div>`;

    const next = html.replace(/<div id="lv-prerender">[\s\S]*?<\/div>(?=\s*<\/div>|\s*<script|\s*<!--)/, block);
    if (next !== html) {
      html = next;
      changed = true;
    } else if (html.includes('<div id="lv-prerender">')) {
      // Fallback: replace just the h1 inside lv-prerender
      html = html.replace(/(<div id="lv-prerender">[\s\S]*?<h1>)[\s\S]*?(<\/h1>)/, `$1${esc(meta.h1)}$2`);
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(file, html, 'utf8');
    updated++;
  }
}
console.log(`[sync-seo-h1] updated ${updated} prerendered HTML files`);
