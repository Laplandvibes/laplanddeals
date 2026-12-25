import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Phone } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import { DEALS_UI } from '../locales/dealsUi';
import { DEALS_ALT } from '../locales/dealsAlt';
import { alternativeLinks } from '../lib/alternatives';
import { LASTMINUTE_TOURS } from '../locales/lastMinuteTours';
import { LASTMINUTE_ROOMS } from '../locales/lastMinuteRooms';
import { OsionOtsikko, taustat } from './evOsat';
import {
  discountPercent,
  filterOffers,
  formatDay,
  formatDuration,
  formatEur,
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
}

export default function LastMinuteBoard({
  mode,
  offers,
  loading,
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
}: BoardProps) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewed = useRef(false);

  const filtered = filterOffers(offers, filter, now);
  const shown = expanded ? filtered : filtered.slice(0, LIMIT);
  const hasActiveFilter = filter.when !== 'all' || (filter.dest !== '' && filter.dest !== fixedDestination) || (mode === 'all' && filter.kind !== 'all');

  const heading = boardCopy?.title ?? (mode === 'room' ? ui.board.hotelsTitle : mode === 'tour' ? ui.board.activitiesTitle : ui.board.title);
  const lead = boardCopy?.lead ?? (mode === 'room' ? ui.board.hotelsLead : mode === 'tour' ? ui.board.activitiesLead : ui.board.lead);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || filtered.length === 0 || isDemoMode || viewed.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!viewed.current && entries.some((e) => e.isIntersecting)) {
          viewed.current = true;
          track('lastminute_view', { surface: SURFACE, kind: mode, count: filtered.length });
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [filtered.length, isDemoMode, mode]);

  return (
    <section
      ref={sectionRef}
      id="vapaat-paikat"
      className="ev-osio"
      style={taustat(mode === 'all' ? 'jaa' : 'lumi', 'lumi')}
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

          {loading ? null : (
            <>
              {filtered.length > 0 && (
                <>
                  <div className="ld-lista-meta">
                    <span className="ld-lista-maara">{ui.board.countLabel(filtered.length)}</span>
                    {hasActiveFilter && (
                      <button type="button" onClick={onResetFilter} className="ld-nollaa">
                        {ui.filter.reset}
                      </button>
                    )}
                  </div>

                  <ul className="ld-korttirivi" data-count={shown.length}>
                    {shown.map((offer, i) =>
                      offer.kind === 'room' ? (
                        <RoomDealCard key={offer.id} offer={offer} index={i} demo={!!offer.demo} onImageError={onImageError} />
                      ) : (
                        <TourDealCard key={offer.id} offer={offer} index={i} demo={!!offer.demo} onImageError={onImageError} />
                      ),
                    )}
                  </ul>

                  {!expanded && filtered.length > LIMIT && (
                    <div className="mt-6 text-center">
                      <button type="button" onClick={() => setExpanded(true)} className="ev-nappi ev-nappi--toinen">
                        {ui.board.showAll(filtered.length)}
                      </button>
                    </div>
                  )}

                  <p className="ld-lista-huomautus">{ui.board.note}</p>
                </>
              )}

              {filtered.length < 3 && (
                <>
                  {filtered.length === 0 && (
                    <div className="ld-tyhja-kortti ld-tyhja-kortti--yksin" data-empty-state>
                      <h3>{boardCopy?.emptyTitle ?? (offers.length > 0 && hasActiveFilter ? ui.empty.filteredTitle : ui.empty.title)}</h3>
                      <p>{boardCopy?.emptyLead ?? (offers.length > 0 && hasActiveFilter ? ui.empty.filteredLead : ui.empty.lead)}</p>
                      {offers.length > 0 && hasActiveFilter && (
                        <div className="ld-tyhja-toiminnot">
                          <button type="button" onClick={onResetFilter} className="ev-nappi ev-nappi--teko">
                            {ui.empty.filteredCta}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <Alternatives filter={filter} now={now} />

                  <div className="ld-tyhja-kortti ld-tyhja-kortti--appi ld-tyhja-kortti--yksin" data-app-notice>
                    <h3>{ui.empty.appTitle}</h3>
                    <p>{ui.empty.appLead}</p>
                    <div className="ld-tyhja-toiminnot">
                      <a
                        href="https://app.laplandvibes.com/"
                        target="_blank"
                        rel="noopener"
                        className="ev-nappi ev-nappi--yolla no-underline"
                      >
                        {ui.empty.appCta}
                      </a>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Alternatives({ filter, now }: { filter: OfferFilter; now: number }) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const alt = DEALS_ALT[lang];
  const place = filter.dest || ui.filter.placeAll;
  const when =
    filter.when === 'today' ? ui.filter.whenToday :
    filter.when === 'tomorrow' ? ui.filter.whenTomorrow :
    filter.when === 'week' ? ui.filter.whenWeek : ui.filter.whenAll;
  const links = alternativeLinks(lang, filter.dest, filter.when, now);
  const cards = [
    { kind: 'hotels', title: alt.hotelsTitle, body: alt.hotelsBody, href: links.hotels, img: '/images/offer-rovaniemi-hotels.webp' },
    { kind: 'tours', title: alt.toursTitle, body: alt.toursBody, href: links.tours, img: '/images/offer-package-family-rovaniemi.webp' },
  ];
  return (
    <div className="ld-muut-paikat" data-alternatives>
      <h3 className="ld-muut-paikat-otsikko">{alt.title}</h3>
      <ul className="ld-korttirivi ld-korttirivi--vaihtoehdot" data-count={2}>
        {cards.map((c) => (
          <li key={c.kind} className="ld-kortti" data-alternative-card={c.kind}>
            <div className="ld-kortti-kuva">
              <img src={c.img} alt="" width={800} height={500} loading="eager" decoding="async" />
            </div>
            <div className="ld-kortti-runko">
              <h4 className="ld-kortti-otsikko">{c.title}</h4>
              <div className="ld-kortti-meta">
                <span className="ld-kortti-laji">{place}</span>
                <span>{when}</span>
              </div>
              <p className="ld-kortti-ala">{c.body}</p>
              <div className="ld-kortti-pohja">
                <p className="ld-muut-hintahuomio">{alt.priceNote}</p>
                <a
                  className="ld-varaa-nappi no-underline"
                  href={c.href}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  data-umami-event="lastminute_alt_click"
                  data-umami-event-kind={c.kind}
                >
                  {alt.cta}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RoomDealCard({
  offer: o,
  index,
  demo,
  onImageError,
}: {
  offer: RoomOffer;
  index: number;
  demo: boolean;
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
        {demo && <span className="ld-kortti-koe">{ui.demo.badge}</span>}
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
  onImageError,
}: {
  offer: TourOffer;
  index: number;
  demo: boolean;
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
        {demo && <span className="ld-kortti-koe">{ui.demo.badge}</span>}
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
