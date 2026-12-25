/**
 * Kolmen sivun (/hotels/, /ruka/, /levi/) noindex ja sivukartta palvelimella (Hero 25.12.2026).
 *
 * Sivu on noindex ja poissa sivukartasta, kunnes sivulla on vähintään kolme oikeaa paikkaa.
 * Ehto lasketaan pyynnön yhteydessä Cloudflare Pages Functionissa samasta lähteestä kuin sivun
 * oma lista: yrittäjäportaalin viime tingan paikat ja järjestäjien vapaat lähdöt (/api/tanaan)
 * sekä /ruka/ ja /levi/ -sivuilla vain kyseisen paikan paikat. Kun paikkoja on kolme tai enemmän,
 * X-Robots-Tag-otsake jää pois ja URL palaa sivukarttaan itsestään. Staattisessa HTML:ssä ei ole
 * kiinteää noindex-merkintää, koska se ei poistuisi Googlen näkemästä sivusta.
 */
import { parseList, visibleOffers, type LastMinuteOffer, type OfferKind } from '../../lib/lastMinute.ts';
import { selectDepartures } from '../../lib/departures.ts';
import { lueTanaan } from '../tanaan/lue.ts';
import type { TanaanVastaus } from '../tanaan/retket.ts';

export type NoindexSivu = 'hotels' | 'ruka' | 'levi';

const SIVUT: readonly NoindexSivu[] = ['hotels', 'ruka', 'levi'];
const LASTMINUTE_API = 'https://yrittaja.laplandvibes.com/api/public/lastminute';
const KIELI_ETULIITTEET = new Set(['fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv']);
const KIELI_PREFIX: readonly string[] = ['', 'fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'];
const HREFLANG: Record<string, string> = { '': 'en', fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR', cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' };
const PAIKKA: Record<'ruka' | 'levi', string> = { ruka: 'Ruka', levi: 'Levi' };
const SITE = 'https://laplanddeals.com';
const CACHE_TTL_S = 300;

function varasto(): Cache | null {
  try {
    if (typeof caches === 'undefined') return null;
    return (caches as unknown as { default?: Cache }).default ?? null;
  } catch {
    return null;
  }
}

/** Polusta sivun tunniste, jos kyseessä on yksi kolmesta seurattavasta sivusta (millä tahansa kielellä). */
export function noindexSivuPolusta(pathname: string): NoindexSivu | null {
  const palat = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (palat.length === 0) return null;
  const loput = KIELI_ETULIITTEET.has(palat[0]) ? palat.slice(1) : palat;
  if (loput.length !== 1) return null;
  return (SIVUT as readonly string[]).includes(loput[0]) ? (loput[0] as NoindexSivu) : null;
}

async function haeLista(kind: OfferKind, nyt: number): Promise<LastMinuteOffer[]> {
  try {
    const res = await fetch(`${LASTMINUTE_API}?kind=${kind}`, { headers: { Accept: 'application/json' } });
    if (!res.ok || !(res.headers.get('content-type') ?? '').includes('json')) return [];
    return visibleOffers(parseList(await res.json(), kind), nyt);
  } catch {
    return [];
  }
}

async function haeTanaan(origin: string): Promise<TanaanVastaus | null> {
  const cache = varasto();
  const key = new Request(new URL('/api/tanaan', origin).toString());
  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) return (await hit.json()) as TanaanVastaus;
    } catch { /* lasketaan alla */ }
  }
  try {
    const v = await lueTanaan((url, init) => fetch(url, init));
    if (v.luetut.length > 0 && cache) {
      try {
        const res = new Response(JSON.stringify(v), {
          headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60, s-maxage=600' },
        });
        await cache.put(key, res);
      } catch { /* välimuisti ei ole pakollinen */ }
    }
    return v;
  } catch {
    return null;
  }
}

async function laske(sivu: NoindexSivu, origin: string): Promise<number> {
  const nyt = Date.now();
  if (sivu === 'hotels') {
    const room = await haeLista('room', nyt);
    return room.filter((o) => !o.demo).length;
  }
  const paikka = PAIKKA[sivu];
  const norm = (s: string) => s.trim().toLowerCase();
  const [room, tour, tanaan] = await Promise.all([
    haeLista('room', nyt),
    haeLista('tour', nyt),
    haeTanaan(origin),
  ]);
  const offers = [...room, ...tour].filter((o) => !o.demo && norm(o.dest) === norm(paikka)).length;
  // Vain kyseisen paikan lähdöt (sama rajaus kuin sivun omassa laskennassa).
  const cards = tanaan ? selectDepartures(tanaan, { when: 'all', dest: paikka, kind: 'all' }, nyt).cards.length : 0;
  return offers + cards;
}

/** Sivun oikeiden paikkojen määrä (enintään välimuistista, 5 min). */
export async function paikkamaara(sivu: NoindexSivu, origin: string): Promise<number> {
  const cache = varasto();
  const key = cache ? new Request(new URL(`/__lv-noindex/v1/${sivu}`, origin).toString()) : null;
  if (cache && key) {
    try {
      const hit = await cache.match(key);
      if (hit) {
        const data = (await hit.json()) as { n?: unknown };
        if (typeof data.n === 'number' && Number.isFinite(data.n)) return data.n;
      }
    } catch { /* lasketaan alla */ }
  }
  let n = 0;
  try {
    n = await laske(sivu, origin);
  } catch {
    n = 0;
  }
  if (cache && key) {
    try {
      const res = new Response(JSON.stringify({ n }), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${CACHE_TTL_S}` },
      });
      await cache.put(key, res);
    } catch { /* välimuisti ei ole pakollinen */ }
  }
  return n;
}

/** true = sivu pidetään poissa Googlesta (alle kolme oikeaa paikkaa tai laskenta epäonnistui). */
export async function pidetaanNoindexissa(sivu: NoindexSivu, origin: string): Promise<boolean> {
  return (await paikkamaara(sivu, origin)) < 3;
}

function urlLohko(sivu: NoindexSivu, prefix: string, pvm: string): string {
  const path = `/${sivu}/`;
  const loc = (p: string) => (p ? `${SITE}/${p}${path}` : `${SITE}${path}`);
  const rivit = KIELI_PREFIX.map((p) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[p]}" href="${loc(p)}" />`);
  rivit.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('')}" />`);
  return `  <url>\n    <loc>${loc(prefix)}</loc>\n    <lastmod>${pvm}</lastmod>\n    <priority>${prefix === '' ? '0.7' : '0.6'}</priority>\n${rivit.join('\n')}\n  </url>`;
}

/** Poistaa sivukartan URL-lohkot niiltä kolmelta sivulta, jotka ovat yhä noindexissa; palauttaa ne takaisin, kun ehto täyttyy. */
export async function suodataSivukartta(xml: string, origin: string): Promise<string> {
  const pvm = new Date().toISOString().slice(0, 10);
  const noindex = new Map<NoindexSivu, boolean>();
  for (const sivu of SIVUT) noindex.set(sivu, await pidetaanNoindexissa(sivu, origin));

  const loytyy = new Set<NoindexSivu>();
  const suodatettu = xml.replace(/<url>[\s\S]*?<\/url>\s*/g, (lohko) => {
    const loc = /<loc>([^<]+)<\/loc>/.exec(lohko)?.[1];
    if (!loc) return lohko;
    let sivu: NoindexSivu | null = null;
    try {
      const u = new URL(loc);
      if (u.hostname === 'laplanddeals.com') sivu = noindexSivuPolusta(u.pathname);
    } catch { /* jätä lohko ennalleen */ }
    if (!sivu) return lohko;
    loytyy.add(sivu);
    return noindex.get(sivu) ? '' : lohko;
  });

  let lisat = '';
  for (const sivu of SIVUT) {
    if (noindex.get(sivu) || loytyy.has(sivu)) continue;
    for (const prefix of KIELI_PREFIX) lisat += `\n${urlLohko(sivu, prefix, pvm)}`;
  }
  const out = suodatettu.replace(/\n{3,}/g, '\n\n');
  if (!lisat) return out;
  return out.replace(/<\/urlset>\s*$/, `${lisat}\n</urlset>\n`);
}
