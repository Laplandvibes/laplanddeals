/**
 * Viime tingan paikat (last-minute free spots), 7.12.2026: tour spots and hotel rooms the companies post
 * themselves in the entrepreneur portal (yrittaja.laplandvibes.com), read in the browser from its public list.
 *
 * The same file lives in laplanddeals-new and laplandhoteldeals-new; keep the two equal. It imports nothing,
 * so `node --test scripts/last-minute.test.mjs` loads it directly (Node strips the types).
 *
 * Contract: side-session note "viime-tinka-rajapinta-20261207.md". Its four rules, as this module keeps them:
 *  1. The comparison price is the company's own normal price, shown only as given (`normalCents`), and only
 *     when it is above the offer price. The percentage is computed only then.
 *  2. "Only N left" only when `seatsLeft !== null` (it comes from the calendar). Otherwise no count at all.
 *  3. An expired offer is never shown: `visibleOffers` filters by `until` (and a tour by its start), and the
 *     section re-runs it on a timer (`nextChange`). Nothing is prerendered: the list is fetched in the browser.
 *  4. The image is always the company's own. A card whose image fails to load is dropped (the component).
 */

export type SiteLang = 'en' | 'fi' | 'de' | 'ja' | 'es' | 'pt-BR' | 'zh-CN' | 'ko' | 'fr' | 'it' | 'nl' | 'sv';
export type OfferKind = 'tour' | 'room';

export const PORTAL_ORIGIN = 'https://yrittaja.laplandvibes.com';
export const LASTMINUTE_API = `${PORTAL_ORIGIN}/api/public/lastminute`;
/** Preview of the entrepreneur portal (sample offers only; never used on laplanddeals.com). */
export const PREVIEW_PORTAL_ORIGIN = 'https://viime-tinka-esikatselu.laplandvibes.pages.dev';
const PORTAL_HOSTS = new Set([new URL(PORTAL_ORIGIN).host, new URL(PREVIEW_PORTAL_ORIGIN).host]);
/** The site whose booking page embeds the booking engine of a company that sells in its own system (Bókun). */
export const ACTIVITIES_ORIGIN = 'https://laplandactivities.fi';

interface OfferBase {
  id: string;
  kind: OfferKind;
  dest: string;
  postedAt: string;
  until: string;
  image: string;
  company: { name: string; businessId: string | null };
  demo?: boolean;
}

export interface TourPrice {
  label: string;
  cents: number;
  normalCents: number;
}

export interface TourOffer extends OfferBase {
  kind: 'tour';
  productId: string;
  booking: 'instant' | 'confirm' | 'external';
  lang: 'fi' | 'en';
  title: string;
  summary: string | null;
  texts: Record<string, { title?: string; summary?: string }>;
  category: string;
  durationMinutes: number | null;
  startsAt: string;
  seatsLeft: number | null;
  pricing: 'person' | 'group';
  prices: TourPrice[];
  bookUrl: string | null;
}

export type RoomType = 'single' | 'double' | 'twin' | 'family' | 'suite' | 'apartment' | 'cabin' | 'glass';

export interface RoomOffer extends OfferBase {
  kind: 'room';
  roomType: RoomType;
  roomName: string | null;
  guests: number;
  checkIn: string;
  nights: number;
  cents: number;
  normalCents: number;
  per: 'night' | 'stay';
  contactUrl: string | null;
  contactPhone: string | null;
}

export type LastMinuteOffer = TourOffer | RoomOffer;

const ROOM_TYPES: readonly RoomType[] = ['single', 'double', 'twin', 'family', 'suite', 'apartment', 'cabin', 'glass'];
const BOOKINGS = ['instant', 'confirm', 'external'] as const;

/** BCP 47 locale for Intl per site language (English: British dates, like the rest of the network). */
export const INTL_LOCALE: Record<SiteLang, string> = {
  en: 'en-GB', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN',
  ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

/** The portal's text keys (`texts`) and the booking page's `lang`: the primary language part. */
export const PORTAL_LANG: Record<SiteLang, string> = {
  en: 'en', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'pt', 'zh-CN': 'zh', ko: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};

/** laplandactivities.fi's path prefix of a language (English none), as on every network site. */
export const ACTIVITIES_PREFIX: Record<SiteLang, string> = {
  en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br', 'zh-CN': 'cn', ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};

// ─── Reading the list ────────────────────────────────────────────────────────

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isInt = (v: unknown, min = 0): v is number => typeof v === 'number' && Number.isInteger(v) && v >= min;
const isTime = (v: unknown): v is string => isStr(v) && Number.isFinite(Date.parse(v));

/** An https address, optionally on one host only. Anything else is not rendered as a link or an image. */
export function httpsUrl(v: unknown, host?: string): string | null {
  if (!isStr(v)) return null;
  try {
    const u = new URL(v);
    if (u.protocol !== 'https:') return null;
    if (host && u.host !== host) return null;
    return u.href;
  } catch {
    return null;
  }
}

/** A booking-window link: https and on the portal's production or preview host, nothing else. */
export function portalBookUrl(v: unknown): string | null {
  const u = httpsUrl(v);
  if (!u) return null;
  return PORTAL_HOSTS.has(new URL(u).host) ? u : null;
}

/** A phone number for a `tel:` link: digits and one leading plus, at least six digits. */
export function telHref(v: unknown): string | null {
  if (!isStr(v)) return null;
  const digits = v.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
  return /^\+?\d{6,15}$/.test(digits) ? `tel:${digits}` : null;
}

function readBase(o: Record<string, unknown>, kind: OfferKind) {
  if (o.kind !== kind || !isStr(o.id) || !isStr(o.dest) || !isTime(o.until)) return null;
  const image = httpsUrl(o.image);
  const company = isObj(o.company) && isStr(o.company.name) ? o.company : null;
  if (!image || !company) return null;
  return {
    id: o.id,
    kind,
    dest: (o.dest as string).trim(),
    postedAt: isTime(o.postedAt) ? o.postedAt : (o.until as string),
    until: o.until as string,
    image,
    company: { name: (company.name as string).trim(), businessId: isStr(company.businessId) ? company.businessId : null },
  };
}

function readTour(o: Record<string, unknown>): TourOffer | null {
  const base = readBase(o, 'tour');
  if (!base) return null;
  if (!isStr(o.productId) || !isStr(o.title) || !isTime(o.startsAt)) return null;
  const booking = BOOKINGS.find((b) => b === o.booking);
  if (!booking) return null;
  // Sold out is not an offer (the portal should not list one; if it does, it does not show).
  const seatsLeft = o.seatsLeft === null || o.seatsLeft === undefined ? null : isInt(o.seatsLeft) ? o.seatsLeft : NaN;
  if (Number.isNaN(seatsLeft) || seatsLeft === 0) return null;
  // The own calendar books in the portal's window and nowhere else (or its preview window on preview hosts).
  const bookUrl = booking === 'external' ? null : portalBookUrl(o.bookUrl);
  if (booking !== 'external' && !bookUrl) return null;
  const prices = Array.isArray(o.prices)
    ? o.prices.filter((p): p is TourPrice => isObj(p) && isStr(p.label) && isInt(p.cents) && isInt(p.normalCents))
    : [];
  const texts: TourOffer['texts'] = {};
  if (isObj(o.texts)) {
    for (const [k, v] of Object.entries(o.texts)) {
      if (!isObj(v)) continue;
      texts[k] = { title: isStr(v.title) ? v.title : undefined, summary: isStr(v.summary) ? v.summary : undefined };
    }
  }
  return {
    ...base,
    kind: 'tour',
    productId: o.productId,
    booking,
    lang: o.lang === 'fi' ? 'fi' : 'en',
    title: o.title.trim(),
    summary: isStr(o.summary) ? o.summary : null,
    texts,
    category: isStr(o.category) ? o.category : 'other',
    durationMinutes: isInt(o.durationMinutes, 1) ? o.durationMinutes : null,
    startsAt: o.startsAt,
    seatsLeft,
    pricing: o.pricing === 'group' ? 'group' : 'person',
    prices: booking === 'external' ? [] : prices,
    bookUrl,
  };
}

function readRoom(o: Record<string, unknown>): RoomOffer | null {
  const base = readBase(o, 'room');
  if (!base) return null;
  const roomType = ROOM_TYPES.find((t) => t === o.roomType);
  if (!roomType) return null;
  if (!isInt(o.guests, 1) || !isInt(o.nights, 1) || (o.nights as number) > 14) return null;
  if (typeof o.checkIn !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.checkIn)) return null;
  if (!isInt(o.cents) || !isInt(o.normalCents)) return null;
  const contactUrl = httpsUrl(o.contactUrl);
  const contactPhone = telHref(o.contactPhone) ? (o.contactPhone as string).trim() : null;
  // No way to book = no offer.
  if (!contactUrl && !contactPhone) return null;
  return {
    ...base,
    kind: 'room',
    roomType,
    roomName: isStr(o.roomName) ? o.roomName.trim() : null,
    guests: o.guests as number,
    checkIn: o.checkIn,
    nights: o.nights as number,
    cents: o.cents,
    normalCents: o.normalCents,
    per: o.per === 'stay' ? 'stay' : 'night',
    contactUrl,
    contactPhone,
  };
}

/** The rows of one kind from the API's answer. Anything malformed is left out, never guessed at. */
export function parseList(json: unknown, kind: 'tour'): TourOffer[];
export function parseList(json: unknown, kind: 'room'): RoomOffer[];
export function parseList(json: unknown, kind: OfferKind): LastMinuteOffer[];
export function parseList(json: unknown, kind: OfferKind): LastMinuteOffer[] {
  if (!isObj(json) || !Array.isArray(json.offers)) return [];
  const out: LastMinuteOffer[] = [];
  const seen = new Set<string>();
  for (const row of json.offers) {
    if (!isObj(row)) continue;
    const offer = kind === 'tour' ? readTour(row) : readRoom(row);
    if (offer && !seen.has(offer.id)) {
      seen.add(offer.id);
      out.push(offer);
    }
  }
  return out;
}

/** Today's date in Finland, YYYY-MM-DD (a room's check-in is a Helsinki date). */
export function helsinkiToday(now: number): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return parts.slice(0, 10);
}

/**
 * The offers that may be shown at `now`: not expired, a tour not yet started, a room not yet past its check-in day.
 * Tours soonest first; rooms by check-in, then price.
 */
export function visibleOffers<T extends LastMinuteOffer>(list: readonly T[], now: number): T[] {
  const today = helsinkiToday(now);
  const keep = list.filter((o) => {
    if (Date.parse(o.until) <= now) return false;
    if (o.kind === 'tour') return Date.parse(o.startsAt) > now;
    return o.checkIn >= today;
  });
  return keep.sort((a, b) => {
    if (a.kind === 'tour' && b.kind === 'tour') return Date.parse(a.startsAt) - Date.parse(b.startsAt);
    if (a.kind === 'room' && b.kind === 'room') return a.checkIn.localeCompare(b.checkIn) || a.cents - b.cents;
    return 0;
  });
}

/** Milliseconds until the first shown offer expires (or a tour starts); null when nothing will change. */
export function nextChange(list: readonly LastMinuteOffer[], now: number): number | null {
  let next = Infinity;
  for (const o of list) {
    const times = o.kind === 'tour' ? [Date.parse(o.until), Date.parse(o.startsAt)] : [Date.parse(o.until)];
    for (const t of times) if (t > now && t < next) next = t;
  }
  return Number.isFinite(next) ? next - now : null;
}

// ─── Fetching ────────────────────────────────────────────────────────────────

/** On preview hosts the list comes from the entrepreneur portal's preview API; production uses the live portal. */
export function lastMinuteApiBase(): string {
  return isPreviewHost() ? `${PREVIEW_PORTAL_ORIGIN}/api/public/lastminute` : LASTMINUTE_API;
}

/** The list's address. `dest` is a place name from the portal's list (Levi, Ylläs, …). */
export function lastMinuteUrl(kind: OfferKind, dest?: string): string {
  const q = [`kind=${kind}`];
  if (dest) q.push(`dest=${encodeURIComponent(dest)}`);
  return `${lastMinuteApiBase()}?${q.join('&')}`;
}

/** The server caches for 30 s; the page keeps an answer as long, so moving between pages does not refetch. */
const CACHE_MS = 30_000;
const cache = new Map<string, { at: number; json: unknown }>();

/**
 * The raw answer, or a thrown error (network, CORS, non-2xx, not JSON). The portal's SPA answers an unknown path
 * with its HTML shell and status 200 (measured 7.12.2026, before the endpoint went live), so the type is checked.
 */
export async function fetchLastMinute(kind: OfferKind, opts: { dest?: string; signal?: AbortSignal } = {}): Promise<unknown> {
  const url = lastMinuteUrl(kind, opts.dest);
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.json;
  const res = await fetch(url, { signal: opts.signal, credentials: 'omit', headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`lastminute: HTTP ${res.status}`);
  if (!(res.headers.get('content-type') ?? '').includes('json')) throw new Error('lastminute: not JSON');
  const json: unknown = await res.json();
  cache.set(url, { at: Date.now(), json });
  return json;
}

// ─── What a card shows ───────────────────────────────────────────────────────

/** The title in the reader's language: their own text, else English for a non-Finnish reader, else the original. */
export function tourTitle(o: TourOffer, lang: SiteLang): { text: string; lang: string } {
  const key = PORTAL_LANG[lang];
  const own = o.texts[key]?.title;
  if (own) return { text: own, lang: key };
  if (key !== 'fi' && o.lang !== 'en' && o.texts.en?.title) return { text: o.texts.en.title, lang: 'en' };
  return { text: o.title, lang: o.lang };
}

const ADULT = /adult|aikuin|erwachsen|vuxen|volwassen|adulte|adulto|大人|成人|성인/i;

/**
 * The price a card leads with: the first adult row, else the lowest row marked "from". Null when there is none
 * (Bókun: the price is shown only in its own window).
 */
export function tourPrice(o: TourOffer): (TourPrice & { from: boolean }) | null {
  if (o.prices.length === 0) return null;
  const adult = o.prices.find((p) => ADULT.test(p.label));
  if (adult) return { ...adult, from: false };
  if (o.prices.length === 1) return { ...o.prices[0], from: false };
  const lowest = o.prices.reduce((a, b) => (b.cents < a.cents ? b : a));
  return { ...lowest, from: true };
}

/** The normal price to strike through: only the company's own, only when it is above the offer price. */
export function struckPrice(cents: number, normalCents: number): number | null {
  return normalCents > cents ? normalCents : null;
}

/** Percentage off the company's own normal price, only when that price is above the offer price. */
export function discountPercent(cents: number, normalCents: number): number | null {
  if (!(normalCents > cents) || normalCents <= 0) return null;
  const pct = Math.round(((normalCents - cents) / normalCents) * 100);
  return pct >= 1 ? pct : null;
}

export function formatEur(cents: number, lang: SiteLang): string {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat(INTL_LOCALE[lang], {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(cents / 100);
}

/** A tour's start in Finnish time: weekday, day, month, 24-hour clock ("ke 9.12. klo 18.00", "Wed 9 Dec, 18:00"). */
export function formatStart(iso: string, lang: SiteLang): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'Europe/Helsinki',
  }).format(Date.parse(iso));
}

/** A check-in day (a Helsinki date, no time): weekday, day, month. Read at noon UTC so no zone moves it. */
export function formatDay(ymd: string, lang: SiteLang): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    Date.UTC(y, m - 1, d, 12),
  );
}

/** A duration: whole hours as hours, under an hour as minutes, otherwise hours with one decimal. */
export function formatDuration(minutes: number, lang: SiteLang): string {
  const loc = INTL_LOCALE[lang];
  if (minutes < 60) return new Intl.NumberFormat(loc, { style: 'unit', unit: 'minute', unitDisplay: 'short' }).format(minutes);
  return new Intl.NumberFormat(loc, { style: 'unit', unit: 'hour', unitDisplay: 'short', maximumFractionDigits: 1 }).format(
    Math.round((minutes / 60) * 10) / 10,
  );
}

// ─── Card grid ───────────────────────────────────────────────────────────────

/**
 * The list's cards: a swipe row under 1024 px (a phone shows 82 % of a card, a tablet 46 %, the next card's edge in
 * view), a grid from 1024 px whose columns follow the number of offers, so no card is left alone on a row for the
 * common counts (2 ⇒ 2, 4 ⇒ 2 + 2 or one row of 4 from 1280 px, else 3). The right-edge fade only where the row
 * really scrolls. Literal class names, so Tailwind finds them here.
 */
export function cardGridClass(n: number): string {
  const row = '-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto px-3 pb-3 lg:mx-0 lg:grid lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 lg:[mask-image:none]';
  const fade = n >= 2 ? ' [mask-image:linear-gradient(to_right,#000_calc(100%_-_44px),transparent_100%)]' : '';
  const tabletNoFade = n <= 2 ? ' sm:[mask-image:none]' : '';
  const cols = n === 2 ? ' lg:grid-cols-2' : n === 4 ? ' lg:grid-cols-2 xl:grid-cols-4' : ' lg:grid-cols-3';
  return row + fade + tabletNoFade + cols;
}

/** One card in that grid. */
export const CARD_ITEM_CLASS = 'w-[82%] max-w-[22rem] shrink-0 snap-start sm:w-[46%] sm:max-w-none lg:w-auto lg:shrink';

/** The booking window of a tour offer, with the parameters the booking page reads. */
export function tourBookHref(o: TourOffer, lang: SiteLang, site: string, sid: string): string {
  if (o.booking === 'external' || !o.bookUrl) {
    const prefix = ACTIVITIES_PREFIX[lang];
    const q = `src=link&site=${encodeURIComponent(site)}&sid=${encodeURIComponent(sid)}`;
    return `${ACTIVITIES_ORIGIN}${prefix ? `/${prefix}` : ''}/varaa/${encodeURIComponent(o.productId)}?${q}`;
  }
  const u = new URL(o.bookUrl);
  u.searchParams.set('lang', PORTAL_LANG[lang]);
  u.searchParams.set('src', 'link');
  u.searchParams.set('site', site);
  u.searchParams.set('sid', sid);
  return u.href;
}


// ─── Unified filter & preview helpers (laplanddeals.com 25.12.2026) ──────────

export type WhenFilter = 'all' | 'today' | 'tomorrow' | 'week';
export type KindFilter = 'all' | 'room' | 'tour';

export interface OfferFilter {
  when: WhenFilter;
  dest: string;
  kind: KindFilter;
}

/** Add `days` calendar days to a YYYY-MM-DD string in UTC (no DST drift). */
export function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days, 12));
  return dt.toISOString().slice(0, 10);
}

/** The offer's Helsinki calendar day YYYY-MM-DD (tour start day or room check-in day). */
export function offerDateYmd(o: LastMinuteOffer): string {
  if (o.kind === 'room') return o.checkIn;
  return helsinkiToday(Date.parse(o.startsAt));
}

/** Whether an offer falls inside the selected day window relative to `now` in Helsinki time. */
export function matchesWhen(o: LastMinuteOffer, when: WhenFilter, now: number): boolean {
  if (when === 'all') return true;
  const today = helsinkiToday(now);
  const day = offerDateYmd(o);
  if (when === 'today') return day === today;
  if (when === 'tomorrow') return day === addDaysYmd(today, 1);
  return day >= today && day <= addDaysYmd(today, 7);
}

/** Filter a combined list of visible rooms and tours by day, place and kind. */
export function filterOffers<T extends LastMinuteOffer>(
  list: readonly T[],
  filter: OfferFilter,
  now: number,
): T[] {
  const destNorm = filter.dest.trim().toLowerCase();
  return list.filter((o) => {
    if (filter.kind !== 'all' && o.kind !== filter.kind) return false;
    if (destNorm && o.dest.trim().toLowerCase() !== destNorm) return false;
    return matchesWhen(o, filter.when, now);
  });
}

/** Sort a combined room + tour list soonest first, then by price. */
export function sortMixedOffers(list: readonly LastMinuteOffer[]): LastMinuteOffer[] {
  const key = (o: LastMinuteOffer): number => {
    if (o.kind === 'tour') return Date.parse(o.startsAt);
    const [y, m, d] = o.checkIn.split('-').map(Number);
    return Date.UTC(y, m - 1, d, 13, 0, 0);
  };
  const price = (o: LastMinuteOffer): number => {
    if (o.kind === 'room') return o.cents;
    const p = tourPrice(o);
    return p ? p.cents : Number.MAX_SAFE_INTEGER;
  };
  return [...list].sort((a, b) => key(a) - key(b) || price(a) - price(b));
}

/**
 * Preview-host guard: demo offers may ONLY appear on preview domains (*.pages.dev, localhost),
 * NEVER on the live laplanddeals.com domain.
 */
export function isPreviewHost(hostname?: string): boolean {
  const host = (hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '')).toLowerCase();
  if (!host) return false;
  if (host === 'laplanddeals.com' || host === 'www.laplanddeals.com') return false;
  return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.pages.dev') || host.endsWith('.local');
}
