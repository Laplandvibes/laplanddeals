import type { Lang } from '../i18n/useLang';

/**
 * Cabins from the affiliate Worker's /_cabins endpoint (Lomarengas Adtraction product feed pfid 375,
 * parsed into KV at most once per 24 h): photo, capacity, bedrooms, floor area, place and Lomarengas's
 * own quality class. Shared by the live list on the sheet (components/LiveCabins.tsx) and the
 * front-page hero (components/heroToday/HeroToday.tsx): one request per page view, one link shape.
 *
 * 🔴 No price (Vesa 26.9.2026). The feed's price field could not be verified as a weekly price, so the
 * Worker withholds it network-wide (`weeklyFrom` is null) and every surface says the price is on
 * Lomarengas instead. Do not show `weeklyFrom` here until the Worker sends a verified one.
 */

export type ApiCabin = {
  id: string; name: string; img: string; slug: string; place: string; muni: string;
  p: number | null; pe: number; sqm: number | null; br: number | null; stars: number | null; weeklyFrom: number | null;
};
export type CabinsApi = { updatedAt: string; totals: Record<string, number>; groups: Record<string, ApiCabin[]> };

const CABINS_API = 'https://go.laplandvibes.com/_cabins';
const REDIRECT = 'https://go.laplandvibes.com/go/lomarengas';
export const MAX_CABINS = 12;
const GROUP_ORDER = ['levi', 'yllas', 'saariselka', 'ruka', 'lapland'];

/** Lomarengas has no English page for these cabins (HEAD measured 19.12.2026: 404 in English,
 *  200 in Finnish). Non-Finnish readers are sent to the Finnish page instead of a 404. */
const FI_ONLY = new Set([
  'enontekio-katkasuvanto-lohikoski-erakamppa-16213',
  'inari-ivalo-inarijarven-kontio-erakamppa-13774',
  'inari-saariselka-siularinne-c-19-14677',
  'kittila-sirkka-villa-kuura-13570',
  'kolari-akaslompolo-helmi-7135',
  'kolari-akaslompolo-jankaluppo-2-16140',
  'kolari-akaslompolo-kataja-15375',
  'kolari-akaslompolo-myllykaltio-353-804385',
  'kolari-akaslompolo-seitatupa-17392',
  'kolari-akaslompolo-tunturin-vilina-16774',
  'kolari-akaslompolo-valke-ii-16805',
  'kolari-akaslompolo-venuskukkula-14668',
  'kolari-akaslompolo-yllastar-3-as-607-6819',
  'kolari-vetheinen-17338',
  'kolari-yllasjarvi-nordic-chalet-9312-16262',
  'kolari-yllasjarvi-tunturivanamo-a-7102',
  'kolari-yllasjarvi-yllas-chalets-2301-14514',
  'kolari-yllasjarvi-yllas-chalets-4206-16741',
  'kolari-yllasjarvi-yllas-chalets-a205-16345',
  'kolari-yllasjarvi-yllaskumpu-1-7359',
  'kolari-yllasjarvi-yllaskumpu-3-sivakka-14488',
  'kuusamo-lomaniemi-13521',
  'kuusamo-rukatunturi-rukasammal-15612',
  'kuusamo-uivelo-12769',
  'pelkosenniemi-pyhatunturi-piekkola-16052',
  'pelkosenniemi-pyhatunturi-skicamp-1-16078',
  'pello-huvila-tornionjoen-rannalla-17475',
  'posio-ylakiri-17411',
  'salla-kelloselka-kelloselka-b-17473',
  'sodankyla-luosto-tunturitupas-17203',
]);

/** Cabins that return 404 in both languages (19.12.2026), i.e. they have left Lomarengas's
 *  selection. They are left out of every list, including the hero's round-robin picks. */
const GONE = new Set([
  'saariselka-lymy-17765',
]);

/** Lomarengas's feed images carry the partner's own stamp in their bottom 18 % (measured 4.10.2026 on
 *  60 feed images): the share of the photo kept out of view at the bottom of every frame. */
export const CABIN_STAMP_SHARE = 0.2;

let cache: CabinsApi | null = null;
let inflight: Promise<CabinsApi | null> | null = null;

/** One request per page view, whichever component asks first. Resolves null when the feed fails. */
export function loadCabins(): Promise<CabinsApi | null> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch(CABINS_API)
      .then((r) => (r.ok ? (r.json() as Promise<CabinsApi>) : null))
      .then((d) => { if (d && d.groups) cache = d; return cache; })
      .catch(() => null);
  }
  return inflight;
}

/** The answer already in memory (another component loaded it), or null. */
export function cachedCabins(): CabinsApi | null {
  return cache;
}

export function cabinHref(slug: string, sid: string, lang: Lang): string {
  const dest = lang === 'fi' || FI_ONLY.has(slug)
    ? `https://www.lomarengas.fi/mokit/${slug}`
    : `https://www.lomarengas.fi/en/cottages/${slug}`;
  return `${REDIRECT}?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(dest)}`;
}

/** Lomarengas's OWN last-minute filter for Lapland: the only honest "last-minute" link, because the
 *  feed carries no discount field. */
export function lastMinuteHref(lang: Lang, sid = 'live_cabins_lastminute'): string {
  const dest = lang === 'fi'
    ? 'https://www.lomarengas.fi/mokkihaku/lappi?lastMinuteOffer=true'
    : 'https://www.lomarengas.fi/en/cottage-search/lappi?lastMinuteOffer=true';
  return `${REDIRECT}?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(dest)}`;
}

/** The feed writes names in sentence case with unit codes in lower case ("Levin stara c 15",
 *  "Villa arcus a"); the page shows them as names ("Levin Stara C 15"). */
export function cabinName(name: string): string {
  return name.split(' ').map((w) => (w === 'ja' ? w : w.charAt(0).toLocaleUpperCase('fi') + w.slice(1))).join(' ');
}

/** "82.5" → "82,5" in Finnish, German, French …: the reader's own decimal mark. */
export function fmtArea(sqm: number, lang: Lang): string {
  try { return new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(sqm); } catch { return String(sqm); }
}

/** Take one cabin from each resort group in turn (so the first ones never all come from Levi), keeping
 *  only cabins with a photo and a capacity. */
export function roundRobin(groups: Record<string, ApiCabin[]>, max = MAX_CABINS): ApiCabin[] {
  const keys = [...GROUP_ORDER.filter((k) => groups[k]), ...Object.keys(groups).filter((k) => !GROUP_ORDER.includes(k))];
  const seen = new Set<string>();
  const out: ApiCabin[] = [];
  for (let i = 0; out.length < max; i++) {
    let took = false;
    for (const k of keys) {
      const cab = groups[k][i];
      if (!cab) continue;
      took = true;
      if (!cab.img || !cab.p || seen.has(cab.id) || GONE.has(cab.slug)) continue;
      seen.add(cab.id); out.push(cab);
      if (out.length === max) break;
    }
    if (!took) break;
  }
  return out;
}

/** Cabins in the feed across the resort groups (the Worker's own count per group). */
export function cabinTotal(api: CabinsApi): number {
  return Object.values(api.totals || {}).reduce((s, n) => s + (Number.isFinite(n) ? n : 0), 0);
}
