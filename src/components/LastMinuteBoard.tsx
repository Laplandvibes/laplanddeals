import { useEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import { DEALS_UI } from '../locales/dealsUi';
import { departuresCopy } from '../locales/departures';
import { LASTMINUTE_TOURS } from '../locales/lastMinuteTours';
import { LASTMINUTE_ROOMS } from '../locales/lastMinuteRooms';
import { OsionOtsikko, taustat } from './evOsat';
import DepartureCard from './DepartureCard';
import StayCards from './StayCards';
import type { DeparturesState } from '../lib/useDepartures';
import { GYG_TARKISTETTU, naytettavaHinta } from '../shared/tanaan/gygHinnat';
import { alternativeLinks } from '../lib/alternatives';
import {
  discountPercent,
  filterOffers,
  formatDay,
  formatDuration,
  formatEur,
  INTL_LOCALE,
  formatStart,
  struckPrice,
  telHref,
  tourBookHref,
  tourPrice,
  tourTitle,
  type OfferFilter,
  type RoomOffer,
  type TourOffer,
  type WhenFilter,
} from '../lib/lastMinute';
import type { PreviewOffer } from '../lib/lastMinuteDemo';

const SITE = 'laplanddeals.com';
const SID = 'lastminute_list';
const SURFACE = 'deals';
const LIMIT = 9;
/** Puhelimella kortit ovat allekkain, joten alussa niitä on vähemmän. */
const firstLimit = () => (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches ? 5 : LIMIT);

function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch {
    /* ignore */
  }
}

interface BoardProps {
  mode: 'all' | 'room' | 'tour';
  offers: PreviewOffer[];
  /** Retkien vapaat lähdöt järjestäjien kalentereista. Puuttuu sivulta, jolla on vain majoitusta. */
  departures?: DeparturesState;
  loading: boolean;
  now: number;
  filter: OfferFilter;
  places: string[];
  onChangeFilter: (patch: Partial<OfferFilter>) => void;
  onResetFilter: () => void;
  onImageError: (id: string) => void;
  showInlineFilter?: boolean;
  previewAllowed: boolean;
  fixedDestination?: string;
  boardCopy?: { title: string; lead: string; emptyTitle: string; emptyLead: string };
  isDemoMode: boolean;
  forceEmptyPreview: boolean;
  onToggleEmptyPreview: (empty: boolean) => void;
  /** Section background start tone; default follows mode (all: jaa, room/tour: lumi). */
  startTone?: 'lumi' | 'jaa';
}

export default function LastMinuteBoard({
  mode,
  offers,
  departures,
  loading: offersLoading,
  now,
  filter,
  places,
  onChangeFilter,
  onResetFilter,
  onImageError,
  showInlineFilter = false,
  previewAllowed,
  fixedDestination,
  boardCopy,
  isDemoMode,
  forceEmptyPreview,
  onToggleEmptyPreview,
  startTone,
}: BoardProps) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const t = departuresCopy(lang);
  const [limit, setLimit] = useState(firstLimit);
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewed = useRef(false);

  const filtered = filterOffers(offers, filter, now);
  const cards = departures?.cards ?? [];
  const total = filtered.length + cards.length;
  const shown = filtered.slice(0, limit);
  const shownCards = cards.slice(0, Math.max(0, limit - filtered.length));
  const wantsTours = mode !== 'room' && filter.kind !== 'room';
  const wantsStays = mode !== 'tour' && filter.kind !== 'tour';
  const loading = offersLoading || (wantsTours && departures?.status === 'loading');
  const nearest = departures?.nearest ?? null;
  const nearestWhen = nearest ? formatStart(new Date(nearest.start).toISOString(), lang) : '';
  const priceDay = new Intl.DateTimeFormat(INTL_LOCALE[lang], { day: 'numeric', month: 'numeric', timeZone: 'UTC' }).format(new Date(`${GYG_TARKISTETTU}T12:00:00Z`));
  const readAt = departures?.readAt
    ? new Intl.DateTimeFormat(INTL_LOCALE[lang], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Helsinki' }).format(new Date(departures.readAt))
    : null;
  const hasActiveFilter = filter.when !== 'all' || (filter.dest !== '' && filter.dest !== fixedDestination) || (mode === 'all' && filter.kind !== 'all');

  const heading = boardCopy?.title ?? (mode === 'room' ? ui.board.hotelsTitle : mode === 'tour' ? ui.board.activitiesTitle : ui.board.title);
  const lead = boardCopy?.lead ?? (mode === 'room' ? ui.board.hotelsLead : departures ? (filter.kind === 'room' ? (filtered.length > 0 ? ui.board.hotelsLead : t.leadRooms) : filtered.length > 0 ? t.leadWithOffers : t.leadNoOffers) : ui.board.lead);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || total === 0 || isDemoMode || viewed.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!viewed.current && entries.some((e) => e.isIntersecting)) {
          viewed.current = true;
          track('lastminute_view', { surface: SURFACE, kind: mode, count: total });
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [total, isDemoMode, mode]);

  return (
    <section
      ref={sectionRef}
      id="vapaat-paikat"
      className="ev-osio"
      style={taustat(startTone ?? (mode === 'all' ? 'jaa' : 'lumi'), 'lumi')}
      aria-labelledby="vapaat-paikat-otsikko"
      data-lastminute={mode}
    >
      <div className="ev-sisus">
        <OsionOtsikko id="vapaat-paikat-otsikko" otsikko={heading} johdanto={lead} />

        {showInlineFilter && (
          <div className="ld-suodatin-kortti" role="search" aria-label={heading}>
            <label className="ld-kentta">
              {ui.filter.dayLabel}
              <select
                value={filter.when}
                onChange={(e) => onChangeFilter({ when: e.target.value as WhenFilter })}
                data-filter="when"
              >
                <option value="all">{ui.filter.whenAll}</option>
                <option value="today">{ui.filter.whenToday}</option>
                <option value="tomorrow">{ui.filter.whenTomorrow}</option>
                <option value="week">{ui.filter.whenWeek}</option>
              </select>
            </label>
            {fixedDestination ? (
              <label className="ld-kentta">
                {ui.filter.placeLabel}
                <select value={fixedDestination} disabled data-filter="dest">
                  <option value={fixedDestination}>{fixedDestination}</option>
                </select>
              </label>
            ) : (
              <label className="ld-kentta">
                {ui.filter.placeLabel}
                <select
                  value={filter.dest}
                  onChange={(e) => onChangeFilter({ dest: e.target.value })}
                  data-filter="dest"
                >
                  <option value="">{ui.filter.placeAll}</option>
                  {places.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </label>
            )}
            {hasActiveFilter && (
              <button type="button" onClick={onResetFilter} className="ld-nollaa">
                {ui.filter.reset}
              </button>
            )}
          </div>
        )}

        {/* data-nosnippet (SEO-asiantuntija 24.12.2026): päättyvät hinnat ja määrät eivät vuoda Google-otteeseen */}
        <div data-nosnippet="">
          {previewAllowed && (
            <div className="ld-demo-palkki" role="status" data-demo-banner>
              <div>
                <strong>{ui.demo.badge}</strong> {ui.demo.banner}
              </div>
              <button
                type="button"
                className="ld-demo-nappi"
                onClick={() => onToggleEmptyPreview(!forceEmptyPreview)}
              >
                {forceEmptyPreview ? ui.demo.showSamples : ui.demo.showEmpty}
              </button>
            </div>
          )}

          {loading ? (
            <div className="ld-korttirivi" aria-hidden="true" data-loading>
              {[0, 1, 2].map((i) => <div key={i} className="ld-luuranko" />)}
            </div>
          ) : (
            <>
              {total > 0 && (
                <>
                  <div className="ld-lista-meta">
                    <span className="ld-lista-maara">{cards.length > 0 ? t.count(total, filtered.length) : ui.board.countLabel(filtered.length)}</span>
                    {hasActiveFilter && (
                      <button type="button" onClick={onResetFilter} className="ld-nollaa">
                        {ui.filter.reset}
                      </button>
                    )}
                  </div>

                  <ul className="ld-korttirivi" data-count={shown.length + shownCards.length}>
                    {shown.map((offer, i) =>
                      offer.kind === 'room' ? (
                        <RoomDealCard key={offer.id} offer={offer} index={i} demo={!!offer.demo} sample={!!offer.sample} onImageError={onImageError} />
                      ) : (
                        <TourDealCard key={offer.id} offer={offer} index={i} demo={!!offer.demo} sample={!!offer.sample} onImageError={onImageError} />
                      ),
                    )}
                    {shownCards.map((card, i) => <DepartureCard key={card.retki.sama ?? card.retki.id} card={card} index={shown.length + i} now={now} />)}
                  </ul>

                  {total > limit && (
                    <div className="mt-6 text-center">
                      <button type="button" onClick={() => setLimit((n) => n + LIMIT)} className="ev-nappi ev-nappi--toinen" data-show-more>
                        {t.more(Math.min(LIMIT, total - limit))}
                      </button>
                    </div>
                  )}

                  {filtered.length > 0 && <p className="ld-lista-huomautus">{ui.board.note}</p>}
                  {cards.length > 0 && readAt && <p className="ld-lista-huomautus" data-read-at={departures?.readAt}>{cards.some((c) => naytettavaHinta(c.lahto, now) !== null) && `${t.priceNote.replace('{d}', priceDay)} `}{t.readNote.replace('{t}', readAt)}</p>}
                </>
              )}

              {total === 0 && wantsTours && departures && (
                <div className="ld-tyhja-kortti ld-tyhja-kortti--yksin" data-empty-state={departures.status === 'error' ? 'error' : nearest?.scope ?? 'none'}>
                  <h3>{departures.status === 'error' ? t.errorTitle : boardCopy?.emptyTitle ?? ui.empty.title}</h3>
                  <p>
                    {departures.status === 'error' ? t.errorLead
                      : !nearest ? t.noneWeek
                      : (nearest.scope === 'place' && filter.dest ? t.nearestPlace : nearest.scope === 'place' ? t.nearestSoon : t.nearestAny).replace('{when}', nearestWhen).replace('{place}', nearest.dest)}
                  </p>
                  <div className="ld-tyhja-toiminnot">
                    {nearest?.scope === 'place' && (
                      <button type="button" onClick={() => onChangeFilter({ when: nearest.when })} className="ev-nappi ev-nappi--teko" data-show-nearest>{t.showNearest}</button>
                    )}
                    {nearest?.scope === 'any' && !fixedDestination && (
                      <button type="button" onClick={() => onChangeFilter({ dest: '', when: nearest.when })} className="ev-nappi ev-nappi--teko" data-show-nearest>{t.showAllPlaces}</button>
                    )}
                    <a href={alternativeLinks(lang, filter.dest, filter.when, now).tours} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--toinen no-underline" data-search-tours>{t.searchTours}</a>
                  </div>
                </div>
              )}

              {wantsStays && filtered.filter((o) => o.kind === 'room').length < 3 && <StayCards filter={filter} now={now} />}

              {filtered.length < 3 && (
                <div className="ld-tyhja-kortti ld-tyhja-kortti--appi ld-tyhja-kortti--yksin" data-app-notice>
                  <h3>{ui.empty.appTitle}</h3>
                  <p>{ui.empty.appLead}</p>
                  <div className="ld-tyhja-toiminnot">
                    <a href="https://app.laplandvibes.com/" target="_blank" rel="noopener" className="ev-nappi ev-nappi--yolla no-underline">
                      {ui.empty.appCta}
                    </a>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function RoomDealCard({
  offer: o,
  index,
  demo,
  sample,
  onImageError,
}: {
  offer: RoomOffer;
  index: number;
  demo: boolean;
  sample: boolean;
  onImageError: (id: string) => void;
}) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const r = LASTMINUTE_ROOMS[lang];
  const [demoNotice, setDemoNotice] = useState(false);

  const struck = struckPrice(o.cents, o.normalCents);
  const pct = discountPercent(o.cents, o.normalCents);
  const tel = telHref(o.contactPhone);
  const sep = lang === 'ja' || lang === 'zh-CN' ? '、' : ', ';
  const unit = o.per === 'stay' ? r.perStay : r.perNight;
  const clickAttrs = demo
    ? {}
    : {
        'data-umami-event': 'lastminute_click',
        'data-umami-event-surface': SURFACE,
        'data-umami-event-kind': 'room',
        'data-umami-event-offer': o.id,
      };

  return (
    <li className="ld-kortti" data-offer-card="room" data-demo={demo ? 'true' : undefined}>
      <div className="ld-kortti-kuva">
        <img
          src={o.image}
          alt=""
          width={800}
          height={500}
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => onImageError(o.id)}
        />
        {pct !== null && <span className="ld-kortti-ale">{r.off.replace('{n}', String(pct))}</span>}
        {(demo || sample) && <span className="ld-kortti-koe">{ui.demo.badge}</span>}
      </div>

      <div className="ld-kortti-runko">
        <h3 className="ld-kortti-otsikko">{o.company.name}</h3>
        <div className="ld-kortti-meta">
          <span className="ld-kortti-laji">{o.roomType === 'cabin' ? r.roomType.cabin : o.roomType === 'glass' ? r.roomType.glass : ui.board.roomTag}</span>
          <span>{o.dest}</span>
        </div>
        <p className="ld-kortti-ala">
          {r.roomType[o.roomType]}
          {o.roomName ? `${sep}${o.roomName}` : ''}
        </p>

        <dl className="ld-tiedot">
          <div className="ld-tieto-rivi">
            <dt>{ui.board.whenRow}</dt>
            <dd>
              {r.checkIn} {formatDay(o.checkIn, lang)}{sep}{r.nights(o.nights)}
            </dd>
          </div>
          <div className="ld-tieto-rivi">
            <dt>{ui.board.seatsRow}</dt>
            <dd>{r.guests(o.guests)}</dd>
          </div>
        </dl>

        <div className="ld-kortti-pohja">
          <div className="ld-hintarivi">
            <span className="ld-hinta-nyt">{formatEur(o.cents, lang)}</span>
            <span className="ld-hinta-yksikko">{unit}</span>
            {struck !== null && (
              <del className="ld-hinta-normaali">
                <span className="sr-only">{r.normally} </span>
                {formatEur(struck, lang)}
              </del>
            )}
          </div>

          {demo ? (
            <>
              <button type="button" className="ld-varaa-nappi" onClick={() => setDemoNotice((v) => !v)}>
                {r.bookHotel}
              </button>
              {demoNotice && <p className="ld-demo-huomio">{ui.demo.clickNote}</p>}
            </>
          ) : o.contactUrl ? (
            <a href={o.contactUrl} target="_blank" rel="noopener" className="ld-varaa-nappi" {...clickAttrs}>
              {r.bookHotel}
            </a>
          ) : tel ? (
            <a href={tel} className="ld-varaa-nappi" {...clickAttrs}>
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {r.callHotel}
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function TourDealCard({
  offer: o,
  index,
  demo,
  sample,
  onImageError,
}: {
  offer: TourOffer;
  index: number;
  demo: boolean;
  sample: boolean;
  onImageError: (id: string) => void;
}) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const t = LASTMINUTE_TOURS[lang];
  const [demoNotice, setDemoNotice] = useState(false);

  const title = tourTitle(o, lang);
  const price = tourPrice(o);
  const struck = price ? struckPrice(price.cents, price.normalCents) : null;
  const pct = price ? discountPercent(price.cents, price.normalCents) : null;
  const href = tourBookHref(o, lang, SITE, SID);
  const unit = o.pricing === 'group' ? t.perGroup : t.perPerson;
  const [fromBefore, fromAfter] = t.from.split('{p}');
  const sep = lang === 'ja' || lang === 'zh-CN' ? '、' : ', ';

  return (
    <li className="ld-kortti" data-offer-card="tour" data-demo={demo ? 'true' : undefined}>
      <div className="ld-kortti-kuva">
        <img
          src={o.image}
          alt=""
          width={800}
          height={500}
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => onImageError(o.id)}
        />
        {pct !== null && <span className="ld-kortti-ale">{t.off.replace('{n}', String(pct))}</span>}
        {(demo || sample) && <span className="ld-kortti-koe">{ui.demo.badge}</span>}
      </div>

      <div className="ld-kortti-runko">
        <h3 lang={title.lang} className="ld-kortti-otsikko">{title.text}</h3>
        <div className="ld-kortti-meta">
          <span className="ld-kortti-laji">{ui.board.tourTag}</span>
          <span>{o.dest}</span>
        </div>
        <p className="ld-kortti-ala">{o.company.name}</p>

        <dl className="ld-tiedot">
          <div className="ld-tieto-rivi">
            <dt>{ui.board.whenRow}</dt>
            <dd>
              {formatStart(o.startsAt, lang)}
              {o.durationMinutes ? `${sep}${formatDuration(o.durationMinutes, lang)}` : ''}
            </dd>
          </div>
          <div className="ld-tieto-rivi">
            <dt>{ui.board.seatsRow}</dt>
            <dd className={o.seatsLeft !== null ? 'ld-paikat-niukka' : undefined}>
              {o.seatsLeft !== null ? t.seatsLeft(o.seatsLeft) : ui.board.noSeatsText}
            </dd>
          </div>
        </dl>

        <div className="ld-kortti-pohja">
          <div className="ld-hintarivi">
            {price ? (
              <>
                <span className="ld-hinta-nyt">
                  {price.from && fromBefore ? `${fromBefore} ` : ''}
                  {formatEur(price.cents, lang)}
                  {price.from && fromAfter ? ` ${fromAfter}` : ''}
                </span>
                <span className="ld-hinta-yksikko">{unit}</span>
                {struck !== null && (
                  <del className="ld-hinta-normaali">
                    <span className="sr-only">{t.normally} </span>
                    {formatEur(struck, lang)}
                  </del>
                )}
              </>
            ) : (
              <p className="ld-hinta-ikkuna">{t.priceInWindow}</p>
            )}
          </div>

          {demo ? (
            <>
              <button type="button" className="ld-varaa-nappi" onClick={() => setDemoNotice((v) => !v)}>
                {t.book}
              </button>
              {demoNotice && <p className="ld-demo-huomio">{ui.demo.clickNote}</p>}
            </>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener"
              className="ld-varaa-nappi"
              data-umami-event="lastminute_click"
              data-umami-event-surface={SURFACE}
              data-umami-event-kind="tour"
              data-umami-event-offer={o.id}
            >
              {t.book}
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
