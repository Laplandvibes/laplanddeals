import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, CalendarDays, CarFront, House, MapPin, Maximize2, Moon, Plane, Star, Users } from 'lucide-react';
import AffiliateDisclosure from '../AffiliateDisclosure';
import { buildAffiliateHref } from '../AffiliateCTA';
import { useLang, useLocalePath, type Lang } from '../../i18n/useLang';
import { COPY } from '../../locales/copy';
import { trackAffiliateClick } from '../../lib/analytics';
import { fareHref, loadFares, type Fare, type FlightsApi } from '../../lib/liveFlights';
import {
  CABIN_STAMP_SHARE, cabinHref, cabinName, cabinTotal, fmtArea, lastMinuteHref, loadCabins, roundRobin,
  type ApiCabin, type CabinsApi,
} from '../../lib/liveCabins';
import { TONIGHT_PLACES, tonightStay } from '../../lib/tonight';
import { licenseLabel } from '../../lib/licenseLabel';
import { CAR_AIRPORTS, CAR_AIRPORT_NAME } from '../../data/carClasses';
import { OFFER_PHOTOS, isSummerSeason, type OfferPhoto } from '../../data/offerPhotos';
import { TONIGHT_PHOTOS } from '../../data/tonightPhotos';
import { HOME_HERO_ALT } from '../../data/heroAlt';
import { offers } from '../../data/offers';
import './heroToday.css';

/**
 * Front-page hero: "what does a Lapland trip cost today?", answered with the site's own live data.
 *
 * Same structure as the network hub's approved hero (laplandvibes HeroKohteet) and the 6.12.2026
 * heroes of laplandhoteldeals (HeroDeals) and laplandweddings (HeroWeddingTypes): the photograph, the
 * reader's question as the headline, a list to pick from, and one cream card that answers for the
 * picked item with one booking button. Here the list is the parts of a trip, each with today's datum:
 *
 *  1. Flight Helsinki → Rovaniemi: the lowest fare /api/live-flights has for RVN (price and date).
 *  2. Cabin: the Lomarengas feed's cabin count. The feed has no verified price (lib/liveCabins.ts), so
 *     the card names one cabin and says the price is on Lomarengas, exactly as the list below does.
 *  3. Hotel tonight: no price, the datum is tonight's date; the button opens tonight's search.
 *  4. Rental car: no price, the datum is the pick-up airports; the button opens DiscoverCars.
 *
 * No figure is written here: a fare comes from /api/live-flights, a count from /_cabins. A category
 * whose source fails or is stale leaves the list; with nothing left the hero says so and offers the
 * partner's own list.
 *
 *  - Desktop (1024 px+): photo behind everything with one gradient on the text side, headline and the
 *    list left, the card right.
 *  - Narrower: the photo is its own clean band on top (no text on it), then the headline, the list as a
 *    swipeable row with arrows, then the card with the button first.
 */

type Kind = 'flight' | 'cabin' | 'tonight' | 'car';
type HeroCopy = NonNullable<(typeof COPY)['en']['heroToday']>;

const CJK = /[぀-ヿ㐀-鿿가-힯＀-￯]/;
/** No-break space as a code point: a pasted U+00A0 literal had turned into a plain space here, so units and arrows broke onto their own line. */
const NBSP = String.fromCharCode(0xa0);
const SHY = '­';
const DAY = 86_400_000;
/** The fare list is regenerated every 15 minutes; an answer older than this is not "today". */
const FARES_MAX_AGE = 36 * 3_600_000;
/** The feed is parsed once a day; a week without a new parse is a broken feed. */
const CABINS_MAX_AGE = 7 * DAY;
/** The hero's own airport: the card names this route, other airports are text links. */
const HERO_AIRPORT = 'RVN';
/** The hero's resort for tonight (the same town as the flight); the other five are text links. */
const HERO_RESORT = 'rovaniemi';
/** Lodging partner by page language (Worker SEMBO_MARKETS; CLAUDE.md: name the partner the button reaches). */
const SEMBO_LANGS: Lang[] = ['fi', 'sv', 'de', 'en'];

/** Line width in em: a Bebas Neue capital is about 0.4 em, a CJK glyph about 1.05 em. */
const emWidth = (s: string): number =>
  [...s].reduce((w, ch) => w + (ch === SHY ? 0 : CJK.test(ch) ? 1.05 : ch === ' ' || ch === NBSP ? 0.25 : 0.4), 0);

/** One line when it fits the desktop column, otherwise two lines split at the most even space. */
const ONE_LINE_EM = 5.8;
function titleLines(s: string, cjk: boolean): string[] {
  if (cjk) {
    const i = s.search(/[、，,]\s*/);
    return i > 0 ? [s.slice(0, i + 1), s.slice(i + 1).trim()] : [s];
  }
  if (emWidth(s) <= ONE_LINE_EM) return [s];
  let best: string[] = [s];
  let least = Infinity;
  for (let i = s.indexOf(' '); i > 0; i = s.indexOf(' ', i + 1)) {
    const r = [s.slice(0, i), s.slice(i + 1)];
    const m = Math.max(...r.map(emWidth));
    if (m < least) { least = m; best = r; }
  }
  return best;
}

function fmt(lang: Lang, opts: Intl.DateTimeFormatOptions, d: Date): string {
  try { return new Intl.DateTimeFormat(lang, opts).format(d); } catch { return d.toISOString().slice(0, 10); }
}

/** A date kept on one line: its spaces become no-break spaces (9.12.2026: "seg., 14 de / dez." and "Mon, Dec / 14" broke inside the date). */
const oneLine = (s: string): string => s.replace(/ /g, NBSP);

/**
 * A date range that breaks only after its dash ("qua., 9 de dez. – / qui., 10 de dez."), never inside either date. The
 * language's own spacing stays: the thin space before the dash becomes a narrow no-break space, the one after it stays a
 * break, and an unspaced dash ("ke 9.12.–to 10.12.") is left as it is (a line may break after a dash).
 */
const rangeLine = (s: string): string =>
  oneLine(s).replace(/ (?=[–—])/g, String.fromCharCode(0x202f)).replace(/([–—]) /g, '$1 ');

/** A fare's departure day ("su 10. tammik."), with the year when it is not this year, on one line. */
function fareDay(iso: string, lang: Lang): string {
  const d = new Date(`${iso}T12:00:00Z`);
  const year = d.getUTCFullYear() !== new Date().getFullYear();
  return oneLine(fmt(lang, { weekday: 'short', day: 'numeric', month: 'short', ...(year ? { year: 'numeric' } : {}), timeZone: 'UTC' }, d));
}

/** When a price was read: the time if it was today, otherwise the day and the time. */
function readAt(ms: number, lang: Lang): string {
  const d = new Date(ms);
  const today = new Date().toDateString() === d.toDateString();
  return fmt(lang, today ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }, d);
}

function eur(n: number, lang: Lang): string {
  try { return new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n); } catch { return `${n} €`; }
}

const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

interface CardPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Share of the photo kept out of view at the bottom (the partner's stamp in Lomarengas feed images). */
  hideBottom?: number;
  pos?: string;
  credit: { author: string; fileUrl?: string };
}

interface OtherLink { key: string; href: string; sid: string; partner: string; label: ReactNode; value?: string }

interface Card {
  kind: Kind;
  photo: CardPhoto;
  name: string;
  meta: ReactNode[];
  facts: { icon: ReactNode; main: ReactNode; sub?: ReactNode }[];
  /** The figure (a fare), or null when the category has none and `priceAt` says where it is. */
  price: string | null;
  priceSub?: string;
  priceAt?: string;
  cta: { href: string; label: string; sid: string; partner: string } | null;
  read?: string;
  others: OtherLink[];
}

interface Row { kind: Kind; name: string; datum: ReactNode; loading?: boolean; card: Card | null }

/** A credited photograph from the site's own register (data/offerPhotos.ts), as a card photo. */
function offerPhoto(key: string, alt: string): CardPhoto {
  const p = OFFER_PHOTOS[key] as OfferPhoto;
  return {
    src: `/images/offer-${key}.webp`,
    width: 1600,
    height: 1067,
    alt,
    pos: p.pos,
    credit: { author: p.author, fileUrl: p.fileUrl },
  };
}

export default function HeroToday() {
  const lang = useLang();
  const to = useLocalePath();
  const all = COPY[lang];
  const t = useMemo<Partial<HeroCopy>>(() => all.heroToday ?? {}, [all]);
  const c = all.hero;
  const live = all.live;
  const cl = live.list;
  // The sheet kicker names the four parts of a trip in every language: flights, hotels, cabins, car hire.
  const parts = useMemo(() => live.sheet.kicker.split(/\s+·\s+/), [live]);

  const [fares, setFares] = useState<FlightsApi | null>(null);
  const [faresFailed, setFaresFailed] = useState(false);
  const [cabins, setCabins] = useState<CabinsApi | null>(null);
  const [cabinsFailed, setCabinsFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    // A stale answer counts as a failed one: the hero speaks of today.
    loadFares().then((d) => {
      if (!alive) return;
      if (d && Date.now() - d.ts < FARES_MAX_AGE) setFares(d); else setFaresFailed(true);
    });
    loadCabins().then((d) => {
      if (!alive) return;
      const at = d ? Date.parse(d.updatedAt) : NaN;
      if (d && Number.isFinite(at) && Date.now() - at < CABINS_MAX_AGE) setCabins(d); else setCabinsFailed(true);
    });
    return () => { alive = false; };
  }, []);

  const [picked, setPicked] = useState<Kind | null>(null);
  const [wide, setWide] = useState(false);
  const intent = useRef(0);
  const listRef = useRef<HTMLUListElement | null>(null);
  const scrolled = useRef<Kind | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => { mq.removeEventListener('change', on); window.clearTimeout(intent.current); };
  }, []);

  const pick = useCallback((k: Kind) => {
    window.clearTimeout(intent.current);
    setPicked(k);
  }, []);
  /** The pointer picks after a short pause, so crossing the list does not flicker the card. */
  const hover = (k: Kind) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => pick(k), 90);
  };

  const photoWord = t.photo ?? cl.photoCredit.split('{source}')[0].replace(/[:：\s]+$/, '');

  // ── The rows, each with its card ─────────────────────────────────────
  const rows = useMemo<Row[]>(() => {
    const out: Row[] = [];
    const today = todayIso();

    // 1. Flight Helsinki → Rovaniemi
    const flightName = t.flight ?? parts[0] ?? 'Flights';
    const rvnPhoto = offerPhoto('flight-hel-rvn', offers(lang).find((o) => o.id === 'flight-hel-rvn')?.title ?? 'Helsinki → Rovaniemi');
    const fresh = fares;
    const valid = (f: Fare | null | undefined): f is Fare => !!f && f.price > 0 && !!f.book && f.date >= today;
    if (!fares && !faresFailed) {
      out.push({ kind: 'flight', name: flightName, datum: '…', loading: true, card: null });
    } else if (fresh) {
      const rvn = fresh.rows.find((r) => r.code === HERO_AIRPORT);
      const cands = [rvn?.cheapest, rvn?.soon].filter(valid).sort((a, b) => a.price - b.price || a.date.localeCompare(b.date));
      const best = cands[0];
      if (rvn && best) {
        const others: OtherLink[] = [];
        const soon = valid(rvn.soon) && rvn.soon.book !== best.book ? rvn.soon : null;
        if (soon) {
          others.push({
            key: 'soon', href: fareHref(soon.book, `heron_flight_${HERO_AIRPORT.toLowerCase()}_soon`), sid: `heron_flight_${HERO_AIRPORT.toLowerCase()}_soon`, partner: 'aviasales',
            label: <><span className="ddh-muu-p">{t.soonFare ?? live.flights.soon}</span> <span className="ddh-pvm">{fareDay(soon.date, lang)}</span></>, value: eur(soon.price, lang),
          });
        }
        for (const r of fresh.rows) {
          if (r.code === HERO_AIRPORT || others.length >= 3) continue;
          const f = [r.cheapest, r.soon].filter(valid).sort((a, b) => a.price - b.price)[0];
          if (!f) continue;
          const sid = `heron_flight_${r.code.toLowerCase()}`;
          others.push({ key: r.code, href: fareHref(f.book, sid), sid, partner: 'aviasales', label: <><span className="ddh-muu-p">{r.city} ({r.code})</span> <span className="ddh-pvm">{fareDay(f.date, lang)}</span></>, value: eur(f.price, lang) });
        }
        const sid = `hero_flight_${HERO_AIRPORT.toLowerCase()}`;
        out.push({
          kind: 'flight', name: flightName, datum: eur(best.price, lang),
          card: {
            kind: 'flight',
            photo: rvnPhoto,
            name: `Helsinki → ${rvn.city}`,
            meta: [<span key="a" className="ddh-paikka"><Plane aria-hidden="true" />HEL → {rvn.code}</span>, best.airline ? <span key="b">{best.airline}</span> : null].filter(Boolean),
            facts: [
              { icon: <CalendarDays aria-hidden="true" />, main: fareDay(best.date, lang), sub: best === rvn.soon ? live.flights.soon : live.flights.anyDate },
            ],
            price: eur(best.price, lang),
            priceSub: best.oneWay ? live.flights.oneWay : live.flights.roundTrip,
            cta: { href: fareHref(best.book, sid), label: cl.openFare, sid, partner: 'aviasales' },
            read: cl.seenAt.replace('{source}', 'Aviasales').replace('{d}', readAt(fresh.ts, lang)),
            others,
          },
        });
      }
    }

    // 2. Cabin (Lomarengas feed: no verified price, see lib/liveCabins.ts)
    const cabinTitle = t.cabin ?? parts[2] ?? 'Cabins';
    const feedOk = cabins;
    if (!cabins && !cabinsFailed) {
      out.push({ kind: 'cabin', name: cabinTitle, datum: '…', loading: true, card: null });
    } else if (feedOk) {
      const list = roundRobin(feedOk.groups, 3);
      const cab: ApiCabin | undefined = list[0];
      const total = cabinTotal(feedOk);
      if (cab && total > 0) {
        const n = new Intl.NumberFormat(lang).format(total);
        const updated = fmt(lang, { day: 'numeric', month: 'short' }, new Date(feedOk.updatedAt));
        const stars = cab.stars && cab.stars >= 1 && cab.stars <= 5 ? cab.stars : null;
        const sid = `hero_cabin_${cab.id}`;
        const lmSid = 'heron_cabin_lastminute';
        out.push({
          kind: 'cabin', name: cabinTitle,
          datum: <><House aria-hidden="true" /><span>{t.cabinCount ? t.cabinCount.replace('{n}', n) : n}</span></>,
          card: {
            kind: 'cabin',
            photo: { src: cab.img, width: 600, height: 400, alt: `${cabinName(cab.name)}, ${cab.place}`, hideBottom: CABIN_STAMP_SHARE, credit: { author: 'Lomarengas' } },
            name: cabinName(cab.name),
            meta: [
              <span key="p" className="ddh-paikka"><MapPin aria-hidden="true" />{[cab.place, cab.muni && cab.muni !== cab.place ? cab.muni : null].filter(Boolean).join(', ')}</span>,
            ],
            facts: [
              {
                icon: <Users aria-hidden="true" />,
                main: <>{cab.p} {live.cabins.guests}</>,
                sub: (
                  <>
                    {cab.br ? <span className="ddh-ikoni"><BedDouble aria-hidden="true" />{cab.br} {live.cabins.bedrooms}</span> : null}
                    {cab.sqm ? <span className="ddh-ikoni"><Maximize2 aria-hidden="true" />{fmtArea(cab.sqm, lang)} m²</span> : null}
                  </>
                ),
              },
              ...(stars ? [{ icon: <Star aria-hidden="true" />, main: <>{stars}/5</>, sub: live.cabins.starsLabel }] : []),
            ],
            price: null,
            priceAt: live.cabins.priceAt,
            cta: { href: cabinHref(cab.slug, sid, lang), label: live.cabins.view, sid, partner: 'lomarengas' },
            read: live.cabins.updated.replace('{date}', updated),
            others: [
              { key: 'lm', href: lastMinuteHref(lang, lmSid), sid: lmSid, partner: 'lomarengas', label: <span className="ddh-muu-p">{live.cabins.lastMinute}</span> },
              ...list.slice(1, 3).map((o) => {
                const s = `heron_cabin_${o.id}`;
                return { key: o.id, href: cabinHref(o.slug, s, lang), sid: s, partner: 'lomarengas', label: <><span className="ddh-muu-p">{cabinName(o.name)}</span> <span>{o.place}</span></>, value: `${o.p} ${live.cabins.guests}` };
              }),
            ],
          },
        });
      }
    }

    // 3. Hotel tonight (no price: the search opens tonight's dates on the partner's page)
    const stay = tonightStay();
    const placeIdx = Math.max(0, TONIGHT_PLACES.findIndex((p) => p.key === HERO_RESORT));
    const place = TONIGHT_PLACES[placeIdx];
    const tph = TONIGHT_PHOTOS[place.key];
    const partnerName = lang === 'en' ? 'Sembo or Trip.com' : SEMBO_LANGS.includes(lang) ? 'Sembo' : 'Trip.com';
    const tonightLabel = oneLine(fmt(lang, { weekday: 'short', day: 'numeric', month: 'short' }, stay.tonight));
    const tonightSid = `hero_tonight_${place.key}`;
    const range = (() => {
      const f = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short' }) as Intl.DateTimeFormat & { formatRange?: (a: Date, b: Date) => string };
      try { return rangeLine(typeof f.formatRange === 'function' ? f.formatRange(stay.tonight, stay.tomorrow) : `${f.format(stay.tonight)} – ${f.format(stay.tomorrow)}`); } catch { return rangeLine(`${stay.checkin} – ${stay.checkout}`); }
    })();
    out.push({
      kind: 'tonight', name: t.tonight ?? parts[1] ?? 'Hotels',
      datum: <><Moon aria-hidden="true" /><span>{tonightLabel}</span></>,
      card: {
        kind: 'tonight',
        photo: {
          src: tph.src, width: tph.width, height: tph.height, alt: live.tonight.places[placeIdx] ?? 'Rovaniemi', pos: '50% 40%',
          credit: { author: tph.author, fileUrl: tph.fileUrl },
        },
        name: live.tonight.places[placeIdx] ?? 'Rovaniemi',
        meta: [<span key="m" className="ddh-paikka"><Moon aria-hidden="true" />{live.tonight.eyebrow}</span>],
        facts: [{ icon: <CalendarDays aria-hidden="true" />, main: range, sub: t.tonightStay }],
        price: null,
        priceAt: t.tonightPrice ? t.tonightPrice.replace('{partner}', partnerName) : partnerName,
        cta: {
          href: buildAffiliateHref({ partner: 'hotels', sid: tonightSid, destination: place.q, query: { checkin: stay.checkin, checkout: stay.checkout }, lang }),
          label: t.tonightCta ?? cl.openSearch, sid: tonightSid, partner: 'lodging',
        },
        others: TONIGHT_PLACES.map((p, i) => ({ p, i })).filter(({ p }) => p.key !== place.key).map(({ p, i }) => {
          const s = `heron_tonight_${p.key}`;
          return { key: p.key, sid: s, partner: 'lodging', href: buildAffiliateHref({ partner: 'hotels', sid: s, destination: p.q, query: { checkin: stay.checkin, checkout: stay.checkout }, lang }), label: <span className="ddh-muu-p">{live.tonight.places[i]}</span> };
        }),
      },
    });

    // 4. Rental car (no price: DiscoverCars takes no dates in the address)
    const carSid = `hero_car_${CAR_AIRPORTS[0].toLowerCase()}`;
    out.push({
      kind: 'car', name: t.car ?? parts[3] ?? 'Car hire',
      datum: <span className="ddh-koodit">{CAR_AIRPORTS.map((a) => <span key={a}>{a}</span>)}</span>,
      card: {
        kind: 'car',
        photo: offerPhoto('car-rvn', offers(lang).find((o) => o.id === 'car-rvn')?.title ?? 'Rovaniemi'),
        name: `${CAR_AIRPORT_NAME[CAR_AIRPORTS[0]]} (${CAR_AIRPORTS[0]})`,
        meta: [<span key="a" className="ddh-paikka"><Plane aria-hidden="true" />{live.cars.airport}</span>],
        facts: t.carPickup ? [{ icon: <CarFront aria-hidden="true" />, main: t.carPickup }] : [],
        price: null,
        priceAt: live.cars.priceAt,
        cta: { href: buildAffiliateHref({ partner: 'discovercars', sid: carSid, destination: CAR_AIRPORTS[0], lang }), label: cl.openSearch, sid: carSid, partner: 'discovercars' },
        others: CAR_AIRPORTS.slice(1).map((a) => {
          const s = `heron_car_${a.toLowerCase()}`;
          return { key: a, sid: s, partner: 'discovercars', href: buildAffiliateHref({ partner: 'discovercars', sid: s, destination: a, lang }), label: <span className="ddh-muu-p">{CAR_AIRPORT_NAME[a]} ({a})</span> };
        }),
      },
    });
    return out;
  }, [fares, faresFailed, cabins, cabinsFailed, lang, t, live, cl, parts]);

  const idx = Math.max(0, rows.findIndex((r) => r.kind === picked));
  const row = rows[idx] as Row | undefined;
  const prev = idx > 0 ? rows[idx - 1] : null;
  const next = idx < rows.length - 1 ? rows[idx + 1] : null;

  // Narrow screens: bring the picked item into the middle of the row (the row moves, the page does not).
  useEffect(() => {
    // Not on first paint: the row starts at its beginning so the first item shows whole.
    if (picked === null || scrolled.current === picked || wide) return;
    scrolled.current = picked;
    const ul = listRef.current;
    const li = ul?.querySelector<HTMLElement>('button.ddh-on')?.parentElement;
    if (!ul || !li) return;
    // A pill wider than the row is shown from its beginning, not centred with both ends cut.
    const left = li.offsetWidth > ul.clientWidth - 28 ? li.offsetLeft - 8 : li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2;
    ul.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [wide, picked]);

  // The row fades only on the side that has more items (heroToday.css: data-alku-ohi, data-lopussa).
  useEffect(() => {
    const ul = listRef.current;
    if (!ul || wide) return;
    const update = () => {
      const max = ul.scrollWidth - ul.clientWidth;
      ul.toggleAttribute('data-alku-ohi', ul.scrollLeft > 1);
      ul.toggleAttribute('data-lopussa', ul.scrollLeft >= max - 1);
    };
    update();
    ul.addEventListener('scroll', update, { passive: true });
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    if (ro) { ro.observe(ul); ul.querySelectorAll('li').forEach((li) => ro.observe(li)); }
    return () => { ul.removeEventListener('scroll', update); ro?.disconnect(); };
  }, [wide, rows.length]);

  // ── Headline: the site's own h1 words stay as the small line, the question is the large one ──
  // A language without the new copy keeps its h1 as the large line and its old lead.
  // The old h1 was two lines; a first line ending in a hyphen (de "Last-Minute-", sv "sista minuten-") is the
  // first half of a compound and joins the second line without a space.
  const line1 = `${c.h1Line1Italic}${c.h1Line1Bold}`.trimEnd();
  const oldH1 = `${line1}${lang === 'ja' || lang === 'zh-CN' || line1.endsWith('-') ? '' : ' '}${c.h1Line2}`.replace(/\s+/g, ' ').trim();
  const title = t.title ?? oldH1;
  const small = t.title ? oldH1 : null;
  const summer = isSummerSeason();
  const lead = t.title && t.lead ? t.lead : summer ? c.leadSummer ?? c.lead : c.lead;
  const cjk = CJK.test(title);
  const lines = titleLines(title, cjk);
  const em = Math.max(...lines.map(emWidth), 1);
  // The desktop list is set as large as its longest name allows (name in em plus the datum beside it).
  const listEm = Math.max(1, ...rows.map((r) => emWidth(r.name) + 2.4)) * 1.05;

  // ── Photograph: bright winter daylight (Myllykoski, Kuusamo), the summer photo June–August ──
  const heroKey = summer ? 'home-hero-summer' : 'flight-hel-kao';
  const heroPhoto = OFFER_PHOTOS[heroKey];
  const set = (ext: string) => (summer
    ? `/images/home-hero-summer-1280.${ext} 1280w, /images/home-hero-summer.${ext} 1920w, /images/home-hero-summer-2560.${ext} 2560w`
    : `/images/hero-flights-1280.${ext} 1280w, /images/hero-flights-1920.${ext} 1920w, /images/hero-flights-2560.${ext} 2560w`);
  const heroSrc = summer ? '/images/home-hero-summer.webp' : '/images/hero-flights-1920.webp';
  const heroAlt = summer
    ? HOME_HERO_ALT['home-hero-summer'][lang]
    : t.photoAlt ?? offers(lang).find((o) => o.id === 'flight-hel-kao')?.title ?? heroPhoto.alt;

  const card = row?.card ?? null;
  const loadingCard = !!row?.loading;
  const ph = card?.photo;
  const hide = ph?.hideBottom ?? 0;
  const secondaryTo = summer ? c.secondaryToSummer ?? c.secondaryTo ?? '/summer' : c.secondaryTo ?? '/summer';
  const secondary = summer ? c.secondarySummer ?? c.secondary : c.secondary;

  return (
    <section className={`ddh${rows.length === 0 ? ' ddh-tyhja' : ''}`} aria-labelledby="ddh-h1">
      <div className="ddh-kehys">
        <div className="ddh-media">
          <picture>
            <source srcSet={set('avif')} sizes="100vw" type="image/avif" />
            <source srcSet={set('webp')} sizes="100vw" type="image/webp" />
            <img src={heroSrc} alt={heroAlt} className="ddh-kuva" fetchPriority="high" decoding="async" loading="eager"
              width={1920} height={1280} />
          </picture>
          <div className="ddh-liuku" aria-hidden="true" />
        </div>
      </div>

      <div className="ddh-in">
        <div className="ddh-vasen">
          <h1 id="ddh-h1" className="ddh-h1">
            {small && <><span className="ddh-yla">{small}</span>{' '}</>}
            <span className="ddh-iso" data-rivit={lines.length} style={{ ['--h1-em' as string]: em.toFixed(2) } as CSSProperties}>
              {lines.map((r, i) => <span key={i} className="ddh-rivi-o">{r}{i < lines.length - 1 ? ' ' : ''}</span>)}
            </span>
          </h1>
          {/* A lead longer than two centred tablet lines (the old lead of a language without the new copy) is set
              left-aligned in a centred column under 1024 px, the network's rule for running text. */}
          {rows.length > 0 && <p className={`ddh-lead${(CJK.test(lead) ? lead.length > 48 : lead.length > 105) ? ' ddh-lead-pitka' : ''}`}>{lead}</p>}

          {rows.length > 0 ? (
            <div className="ddh-karuselli" style={{ ['--lista-em' as string]: listEm.toFixed(2) } as CSSProperties}>
              <button type="button" className="ddh-nuoli ddh-nuoli-e" disabled={!prev} aria-label={prev ? prev.name : undefined}
                onClick={() => prev && pick(prev.kind)} data-umami-event="hero_today_nuoli" data-umami-event-suunta="edellinen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <ul className="ddh-lista" ref={listRef} aria-label={t.listLabel ?? live.sheet.h2}>
                {rows.map((r, i) => {
                  const on = i === idx;
                  return (
                    <li key={r.kind}>
                      <button
                        type="button"
                        className={on ? 'ddh-on' : undefined}
                        aria-pressed={on}
                        onMouseEnter={() => hover(r.kind)}
                        onMouseLeave={() => window.clearTimeout(intent.current)}
                        onFocus={() => pick(r.kind)}
                        onClick={() => pick(r.kind)}
                        data-umami-event="hero_today_valinta"
                        data-umami-event-laji={r.kind}
                      >
                        <span className="ddh-nimi">{r.name}</span>
                        <span className="ddh-arvo" aria-busy={r.loading || undefined}>{r.datum}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button type="button" className="ddh-nuoli ddh-nuoli-s" disabled={!next} aria-label={next ? next.name : undefined}
                onClick={() => next && pick(next.kind)} data-umami-event="hero_today_nuoli" data-umami-event-suunta="seuraava">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          ) : (
            <div className="ddh-ei">
              <p>{t.empty ?? cl.empty}</p>
              <a
                href={buildAffiliateHref({ partner: 'hotels', sid: 'hero_browse_empty', destination: 'Lapland, Finland', lang })}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="ddh-nappi ddh-varaa"
                onClick={(e) => trackAffiliateClick('lodging', 'hero_browse_empty', e.currentTarget.href)}
              >
                {t.emptyCta ?? c.primary}
              </a>
            </div>
          )}
          {rows.length > 0 && (
            <Link to={to(secondaryTo)} className="ddh-linkki ddh-kaikki ddh-kaikki-tk" data-umami-event="hero_today_retket">
              {secondary}{NBSP}&rarr;
            </Link>
          )}
        </div>

        {row && (
          <div className={`ddh-tieto${loadingCard ? ' ddh-lataa' : ''}`} aria-live="polite" aria-busy={loadingCard || undefined} data-laji={row.kind}>
            {loadingCard || !card ? (
              <div className="ddh-paa">
                <div className="ddh-foto-k" />
                <div className="ddh-paa-t">
                  <p className="ddh-tieto-nimi">{row.name}</p>
                  <p className="ddh-meta"><span className="ddh-viiva" /></p>
                </div>
              </div>
            ) : (
              <>
                <div className="ddh-paa">
                  <div className="ddh-foto-k">
                    {ph && (
                      <img key={ph.src} className="ddh-foto" src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} decoding="async"
                        style={{ height: hide ? `${100 / (1 - hide)}%` : '100%', objectPosition: ph.pos ?? (hide ? '50% 0%' : '50% 50%') }} />
                    )}
                    {/* The photographer in the corner; the licence with its deed is in the page's credit line
                        (PhotoCredits for the flight and car photos, TonightStrip for tonight's town). */}
                    {ph && (
                      <p className="ddh-kuvaaja">
                        {photoWord}:{' '}
                        {ph.credit.fileUrl ? <a href={ph.credit.fileUrl} target="_blank" rel="noopener">{ph.credit.author}</a> : ph.credit.author}
                      </p>
                    )}
                  </div>
                  <div className="ddh-paa-t">
                    <p className="ddh-tieto-nimi">{card.name}</p>
                    {card.meta.length > 0 && <p className="ddh-meta">{card.meta}</p>}
                  </div>
                </div>

                {card.facts.length > 0 && (
                  <ul className="ddh-faktat">
                    {card.facts.map((f, i) => (
                      <li key={i}>
                        {f.icon}
                        <span><b>{f.main}</b>{f.sub && <span className="ddh-ala">{f.sub}</span>}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="ddh-tieto-ala">
                  <div className="ddh-rivi">
                    {card.price ? (
                      <p className="ddh-summa">{card.price}{card.priceSub && <span> {card.priceSub}</span>}</p>
                    ) : (
                      card.priceAt && <p className="ddh-missa">{card.priceAt}</p>
                    )}
                    {card.cta && (
                      <a
                        href={card.cta.href}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        className="ddh-nappi ddh-varaa"
                        onClick={() => trackAffiliateClick(card.cta!.partner, card.cta!.sid, card.cta!.href)}
                      >
                        {card.cta.label}
                      </a>
                    )}
                  </div>
                  {card.read && (
                    <p className="ddh-nahty"><span className="ddh-piste" aria-hidden="true" />{card.read}</p>
                  )}
                  <AffiliateDisclosure className="ddh-ilmoitus" />
                </div>

                {card.others.length > 0 && (
                  <div className={`ddh-muut${card.others.every((o) => !o.value) ? ' ddh-muut-rivi' : ''}`}>
                    {t.others && <p className="ddh-muut-o">{t.others}</p>}
                    <ul>
                      {card.others.map((o) => (
                        <li key={o.key}>
                          <a href={o.href} target="_blank" rel="sponsored nofollow noopener" className="ddh-muu"
                            onClick={() => trackAffiliateClick(o.partner, o.sid, o.href)}>
                            <span>{o.label}</span>
                            {o.value ? <b>{o.value}</b> : null}
                            <span aria-hidden="true">&rarr;</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {rows.length > 0 && (
          <Link to={to(secondaryTo)} className="ddh-linkki ddh-kaikki ddh-kaikki-kapea" data-umami-event="hero_today_retket">
            {secondary}{NBSP}&rarr;
          </Link>
        )}

        {heroPhoto && (
          <p className="ddh-krediitti">
            {photoWord}:{' '}
            <a href={heroPhoto.fileUrl} target="_blank" rel="noopener">{heroPhoto.author}</a>,{' '}
            <a href={heroPhoto.licenseUrl} target="_blank" rel="license noopener">{licenseLabel(heroPhoto.license, lang)}</a>
            {heroPhoto.cropped ? ` (${live.tonight.cropped})` : ''}
          </p>
        )}
      </div>
    </section>
  );
}
