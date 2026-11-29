import { Users } from 'lucide-react';
import { useState } from 'react';
import LiveList, { type SortMode } from './live/LiveList';
import SegGroup from './live/SegGroup';
import LiveCard from './live/LiveCard';
import Units from './live/Units';
import CarSilhouette from './live/CarSilhouette';
import { carPhotoFor, type CarPhoto } from '../data/carPhotos';
import { licenseLabel } from '../lib/licenseLabel';
import { buildAffiliateHref } from './AffiliateCTA';
import { useLang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { CAR_AIRPORTS, CAR_CLASS_EXAMPLES, CAR_CLASS_KEYS, type CarAirport, type CarClassExample } from '../data/carClasses';

/**
 * Car hire on the sheet: a class guide. The airport chips choose where the car is picked up,
 * each card names the class, what it suits and a typical model, and the button opens the
 * DiscoverCars page of that airport through go.laplandvibes.com/go/discovercars (Vesa
 * 29.11.2026: every car-rental button to DiscoverCars). There the reader picks the dates and
 * sees which cars are free and what they cost.
 *
 * No figure and no date window (29.11.2026). Until then this list could show EconomyBookings
 * totals captured on 26.9.2026 for two fixed 4-day windows, and fell back to this guide after
 * seven days. Those totals belong to a partner the buttons no longer reach, and DiscoverCars
 * takes no dates in the address, so neither the prices nor the windows have anything left to
 * describe. data/ebOffers.ts and data/ebFreshness.ts are no longer imported.
 *
 * Since 4.10.2026 each class is a photo card of the model it names (data/carPhotos.ts:
 * Wikimedia Commons, credited under the grid), as on laplandcarrental. Vesa on the class rows:
 * "ei herätä visuaalista ostonautintoa" — six identical grey plates with a drawn side-view.
 * A model without a photo keeps the drawn silhouette (CarSilhouette): an icon, never a
 * generated car, which invents plates and badges.
 */

const AIRPORT_NAME: Record<CarAirport, string> = { RVN: 'Rovaniemi', KTT: 'Kittilä', IVL: 'Ivalo' };

/** Commons credits for the card photos, one line under the grid, in card order and grouped by
 *  author and licence ("Kia Picanto, Volkswagen Polo: Alexander Migl, CC BY-SA 4.0"): each model
 *  name links to its file page, the licence to its deed (CC BY-SA §3(a)). Grouping keeps the line
 *  to a few phone lines instead of eight. */
function PhotoCredits({ photos, label }: { photos: CarPhoto[]; label: string }) {
  const lang = useLang();
  if (!photos.length) return null;
  const groups: { author: string; license: string; licenseUrl: string; photos: CarPhoto[] }[] = [];
  for (const ph of photos) {
    const g = groups.find((x) => x.author === ph.author && x.license === ph.license);
    if (g) g.photos.push(ph);
    else groups.push({ author: ph.author, license: ph.license, licenseUrl: ph.licenseUrl, photos: [ph] });
  }
  const [before, after] = label.split('{source}');
  const link = 'lv-tap underline decoration-deep-night/30 hover:text-deep-night';
  // Units, not " · " text: the dot never lands at a line edge (gate:ui, 572 findings 4.10.2026).
  return (
    <div className="mt-3 max-w-4xl text-base leading-relaxed text-deep-night/75" data-photo-credits>
      <Units
        wrap
        items={groups.map((g, i) => (
          <span key={g.author + g.license}>
            {i === 0 && before}
            {g.photos.map((ph, k) => (
              <span key={ph.src}>{k > 0 && ', '}<a href={ph.fileUrl} target="_blank" rel="noopener" className={link}>{ph.model}</a></span>
            ))}
            : {g.author},{' '}
            <a href={g.licenseUrl} target="_blank" rel="license noopener" className={`${link} whitespace-nowrap`}>{licenseLabel(g.license, lang)}</a>
            {i === groups.length - 1 && after}
          </span>
        ))}
      />
    </div>
  );
}

export default function LiveCars({ limit = 6, phoneLimit }: { limit?: number; phoneLimit?: number }) {
  const lang = useLang();
  const c = COPY[lang].live.cars;
  const cl = COPY[lang].live.list;
  const [airport, setAirport] = useState<CarAirport>('RVN');

  const chips = (
    <SegGroup
      label={c.airport}
      options={CAR_AIRPORTS.map((a) => ({ key: a, label: AIRPORT_NAME[a] }))}
      value={airport}
      onChange={(k) => setAirport(k as CarAirport)}
    />
  );

  const byClass: SortMode<CarClassExample>[] = [{ key: 'class', label: '', column: '', sort: (a, b) => a.classIdx - b.classIdx }];
  const shown = CAR_CLASS_EXAMPLES.slice(0, limit ?? CAR_CLASS_EXAMPLES.length);
  const credits = shown.map((r) => carPhotoFor(r.model)).filter((x): x is CarPhoto => !!x);

  return (
    <LiveList<CarClassExample>
      id="live-cars"
      title={c.titleGuide}
      lead={c.lead}
      rows={CAR_CLASS_EXAMPLES}
      modes={byClass}
      chips={chips}
      layout="cards"
      limit={limit}
      phoneLimit={phoneLimit}
      rowKey={(r) => CAR_CLASS_KEYS[r.classIdx]}
      credits={<PhotoCredits photos={credits} label={cl.photoCredit} />}
      renderRow={(r, i) => {
        // The sid keeps the shape it had before the switch ("open" = no date window), so the
        // click log stays comparable.
        const sid = `live_car_class_${airport.toLowerCase()}_open_${CAR_CLASS_KEYS[r.classIdx]}`;
        const href = buildAffiliateHref({ partner: 'discovercars', sid, destination: airport, lang });
        const ph = carPhotoFor(r.model);
        return (
          <LiveCard
            index={i}
            photo={ph ? { src: ph.src, alt: ph.alt[lang], width: ph.width, height: ph.height, eager: i < 2 } : null}
            fallback={<CarSilhouette kind={CAR_CLASS_KEYS[r.classIdx]} className="h-auto w-3/5 max-w-[10rem]" />}
            eyebrow={[
              c.classNames[r.classIdx],
              <span key="s" className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" aria-hidden="true" />{r.seats} {c.seats}</span>,
            ]}
            name={c.uses[r.classIdx]}
            facts={[`${r.model}${lang === 'ja' || lang === 'zh-CN' ? '' : ' '}${c.orSimilar}`]}
            note={c.priceAt}
            href={href}
            sid={sid}
            partner="discovercars"
            cta={cl.openSearch}
          />
        );
      }}
    />
  );
}
