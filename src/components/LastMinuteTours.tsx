import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { CalendarClock, Hourglass, Users } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import { LASTMINUTE_TOURS } from '../locales/lastMinute';
import FitHeading from './live/FitHeading';
import {
  CARD_ITEM_CLASS,
  cardGridClass,
  discountPercent,
  fetchLastMinute,
  formatDuration,
  formatEur,
  formatStart,
  nextChange,
  parseList,
  struckPrice,
  tourBookHref,
  tourPrice,
  tourTitle,
  visibleOffers,
  type TourOffer,
} from '../lib/lastMinute';

/**
 * "Viime tingan retkipaikat": tour spots the operators post themselves in the entrepreneur portal (7.12.2026,
 * Vesa: "yrittäjä … voisi heittää nämä noille sivuille last hour juttuina"). Read in the browser from the portal's
 * public list; the section renders nothing while loading, when the list is empty and on any error, so an empty
 * box never shows. Nothing of it is in the prerendered HTML (the prerender does not run React).
 *
 * Rules from the contract (lib/lastMinute.ts): the struck price is the operator's own normal price and only when it
 * is higher; "only N left" only from the calendar; an offer drops off at `until` or its start, on a timer while the
 * page is open; a card whose photo does not load is dropped, never given another picture.
 *
 * Booking: the own calendar opens the portal's booking window, a company selling in its own system (Bókun) opens
 * its booking page on laplandactivities.fi. Both are LaplandVibes' own booking, not an affiliate link, so the click
 * is counted in Umami (lastminute_click), not in the Worker's D1 log.
 */

const SITE = 'laplanddeals.com';
const SID = 'lastminute_list';
const SURFACE = 'deals';
/** Cards before "show all": two rows of three on a desktop, a swipe row of six on a phone. */
const LIMIT = 6;


/**
 * [LV-FUNNEL] Umami event, local helper as in memory _jobs/06-mittaus.md (no shared import: the vendored sync is
 * refresh-only). Never breaks the page.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch {
    /* ignore */
  }
}

/** The offers to show now: fetched once, filtered again when the first one expires or the tab comes back. */
function useTourOffers(): { offers: TourOffer[]; drop: (id: string) => void } {
  const [all, setAll] = useState<TourOffer[] | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [broken, setBroken] = useState<ReadonlySet<string>>(() => new Set());

  useEffect(() => {
    const ctrl = new AbortController();
    fetchLastMinute('tour', { signal: ctrl.signal })
      .then((json) => {
        setNow(Date.now());
        setAll(parseList(json, 'tour'));
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setAll([]);
      });
    return () => ctrl.abort();
  }, []);

  const offers = useMemo(() => (all ? visibleOffers(all, now).filter((o) => !broken.has(o.id)) : []), [all, now, broken]);

  // Hide an offer the moment it expires, while the page stays open.
  useEffect(() => {
    const ms = nextChange(offers, now);
    if (ms === null) return;
    const t = window.setTimeout(() => setNow(Date.now()), Math.min(ms + 250, 2_147_000_000));
    return () => window.clearTimeout(t);
  }, [offers, now]);

  // A background tab's timers run late: check again when the reader comes back.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') setNow(Date.now());
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  const drop = (id: string) => setBroken((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  return { offers, drop };
}

/**
 * `sheet`: on a page without the live sheet (Activities), the section brings its own paper sheet, and only when it
 * has offers, so an empty list leaves no empty panel behind.
 */
export default function LastMinuteTours({ id = 'lastminute-tours', className, sheet = false }: { id?: string; className?: string; sheet?: boolean }) {
  const lang = useLang();
  const c = LASTMINUTE_TOURS[lang];
  const { offers, drop } = useTourOffers();
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewed = useRef(false);
  const count = offers.length;

  // lastminute_view: once, when 40 % of the section is on screen (06-mittaus: a section's view).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || count === 0 || viewed.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!viewed.current && entries.some((e) => e.isIntersecting)) {
          viewed.current = true;
          track('lastminute_view', { surface: SURFACE, kind: 'tour', count });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [count]);

  if (count === 0) return null;
  const shown = expanded ? offers : offers.slice(0, LIMIT);

  const body = (
    <section ref={sectionRef} id={id} className={`relative ${className ?? ''}`} aria-labelledby={`${id}-title`} data-lastminute="tour">
      <div className="@container mb-5 text-center sm:mb-6 lg:text-left">
        <FitHeading id={`${id}-title`} text={c.title} className="font-heading text-3xl leading-[1.02] text-deep-night sm:text-5xl" />
        <p className="mx-auto mt-3 w-fit max-w-2xl text-left text-base leading-relaxed text-deep-night/70 sm:text-lg lg:mx-0 lg:w-auto">{c.lead}</p>
      </div>

      <div className="tile-ice p-3 sm:p-5">
        <ul className={cardGridClass(shown.length)}>
          {shown.map((o, i) => (
            <TourCard key={o.id} offer={o} index={i} onImageError={drop} />
          ))}
        </ul>
        {!expanded && offers.length > LIMIT && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="seg-btn min-h-11 rounded-full border border-deep-night/25 bg-white px-6 py-2.5 text-sm font-semibold text-deep-night hover:border-deep-night"
            >
              {c.showAll(offers.length)}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-deep-night/60">{c.note}</p>
    </section>
  );

  if (!sheet) return body;
  return (
    <div className="sheet relative z-10 px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
      <div className="mx-auto max-w-6xl">{body}</div>
    </div>
  );
}

function TourCard({ offer: o, index, onImageError }: { offer: TourOffer; index: number; onImageError: (id: string) => void }) {
  const lang = useLang();
  const c = LASTMINUTE_TOURS[lang];
  const title = tourTitle(o, lang);
  const price = tourPrice(o);
  const struck = price ? struckPrice(price.cents, price.normalCents) : null;
  const pct = price ? discountPercent(price.cents, price.normalCents) : null;
  const href = tourBookHref(o, lang, SITE, SID);
  const unit = o.pricing === 'group' ? c.perGroup : c.perPerson;
  const [fromBefore, fromAfter] = c.from.split('{p}');

  return (
    <li
      className={`card-frost card-lift row-in ${CARD_ITEM_CLASS} overflow-hidden`}
      style={{ '--i': `${index * 40}ms` } as CSSProperties}
      data-live-card
    >
      <a
        href={href}
        target="_blank"
        rel="noopener"
        data-umami-event="lastminute_click"
        data-umami-event-surface={SURFACE}
        data-umami-event-kind="tour"
        data-umami-event-offer={o.id}
        className="group flex h-full flex-col text-deep-night no-underline"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#E6ECF3]" data-card-photo>
          {/* The operator's own photo from the portal. If it does not load, the card goes (rule 4). */}
          <img
            src={o.image}
            alt=""
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => onImageError(o.id)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          {pct !== null && (
            // Small text on a photo gets its own dark plate (calm colour line, 16.11.2026).
            <span className="absolute left-3 top-3 rounded-full bg-[rgba(15,23,42,0.82)] px-2.5 py-1 text-xs font-bold text-white">
              {c.off.replace('{n}', String(pct))}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1 px-4 pt-3.5 pb-3">
          <div className="text-[13px] font-semibold leading-snug text-finland-blue">{o.dest}</div>
          <h3 lang={title.lang} className="font-body text-lg font-bold leading-snug text-deep-night">
            {title.text}
          </h3>
          <p className="text-sm leading-snug text-deep-night/70">{o.company.name}</p>
          {/* Start and duration on their own lines: a " · " chain could leave the dot alone at a line edge. */}
          <div className="mt-1.5 flex items-start gap-2 text-sm leading-snug text-deep-night/80">
            <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-deep-night/55" aria-hidden="true" />
            <span>
              {c.departs} <span className="whitespace-nowrap">{formatStart(o.startsAt, lang)}</span>
            </span>
          </div>
          {o.durationMinutes && (
            <div className="flex items-start gap-2 text-sm leading-snug text-deep-night/80">
              <Hourglass className="mt-0.5 h-4 w-4 shrink-0 text-deep-night/55" aria-hidden="true" />
              <span>
                {c.duration} <span className="whitespace-nowrap">{formatDuration(o.durationMinutes, lang)}</span>
              </span>
            </div>
          )}
          {o.seatsLeft !== null && (
            <div className="flex items-center gap-2 text-sm font-semibold leading-snug text-deep-night">
              <Users className="h-4 w-4 shrink-0 text-deep-night/55" aria-hidden="true" />
              {c.seatsLeft(o.seatsLeft)}
            </div>
          )}
        </div>

        <div className="mt-auto border-t border-deep-night/10 px-4 pt-3 pb-3">
          {price ? (
            // Same minimum height as the Bókun note below, so the rules above the buttons stay level across cards.
            <div className="mb-2.5 flex min-h-[2.6rem] flex-wrap content-end items-baseline gap-x-2 gap-y-0.5">
              <span className="whitespace-nowrap">
                {price.from && fromBefore && <span className="text-sm font-medium text-deep-night/60">{fromBefore}</span>}
                <span className="font-heading text-[1.9rem] leading-none text-deep-night">{formatEur(price.cents, lang)}</span>
                {price.from && fromAfter && <span className="text-sm font-medium text-deep-night/60">{fromAfter}</span>}
                <span className="text-sm font-medium text-deep-night/60"> {unit}</span>
              </span>
              {struck !== null && (
                <del className="whitespace-nowrap text-sm text-deep-night/55">
                  <span className="sr-only">{c.normally} </span>
                  {formatEur(struck, lang)}
                </del>
              )}
            </div>
          ) : o.booking === 'external' ? (
            <p className="mb-2.5 flex min-h-[2.6rem] items-end text-sm leading-snug text-deep-night/70">{c.priceInWindow}</p>
          ) : null}
          {/* Pink fill only, no coloured glow (calm colour line 16.11.2026): not the site's .btn-pink, whose shadow is pink. */}
          <span className="flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-[#DB2777] px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-[#BE185D]">
            {c.book}
          </span>
        </div>
      </a>
    </li>
  );
}
