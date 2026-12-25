import { ArrowDown } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import { SEO_META } from '../locales/seoMeta';
import { DEALS_UI } from '../locales/dealsUi';
import { departuresCopy } from '../locales/departures';
import { isSummerSeason } from '../data/offerPhotos';
import type { KindFilter, OfferFilter, WhenFilter } from '../lib/lastMinute';

interface DealsHeroProps {
  filter: OfferFilter;
  onChange: (patch: Partial<OfferFilter>) => void;
  places: string[];
  matchCount: number;
  loading: boolean;
}

export default function DealsHero({ filter, onChange, places, matchCount, loading }: DealsHeroProps) {
  const lang = useLang();
  const seo = SEO_META['/'][lang];
  const ui = DEALS_UI[lang];
  const summer = isSummerSeason();
  // Talvikuva on koko kehys ilman rajausta (CC BY-SA). Suurin koko on 1600 px, jotta kuvan rakeisuus ei korostu leveällä näytöllä.
  const srcSet = (ext: string) => summer
    ? `/images/home-hero-summer-1280.${ext} 1280w, /images/home-hero-summer.${ext} 1920w, /images/home-hero-summer-2560.${ext} 2560w`
    : `/images/home-hero-kehys-960.${ext} 960w, /images/home-hero-kehys-1600.${ext} 1600w`;

  return (
    <section className="ld-hero">
      <div className="ld-hero-kuva">
        <picture>
          <source type="image/avif" srcSet={srcSet('avif')} sizes="100vw" />
          <source type="image/webp" srcSet={srcSet('webp')} sizes="100vw" />
          <img
            src={summer ? '/images/home-hero-summer.webp' : '/images/home-hero-kehys-1600.webp'}
            className={summer ? undefined : 'ld-hero-kehys'}
            alt=""
            width={summer ? 1920 : 1600}
            height={summer ? 1280 : 1600}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div className="ev-sisus ld-hero-sisus">
        <div className="ld-levy">
          <h1>{seo.h1}</h1>

          <div className="ld-haku" role="search" aria-label={ui.filter.heroCta}>
            <label className="ld-kentta">
              {ui.filter.dayLabel}
              <select
                value={filter.when}
                onChange={(e) => onChange({ when: e.target.value as WhenFilter })}
                data-filter="when"
              >
                <option value="all">{ui.filter.whenAll}</option>
                <option value="today">{ui.filter.whenToday}</option>
                <option value="tomorrow">{ui.filter.whenTomorrow}</option>
                <option value="week">{ui.filter.whenWeek}</option>
              </select>
            </label>

            <label className="ld-kentta">
              {ui.filter.placeLabel}
              <select
                value={filter.dest}
                onChange={(e) => onChange({ dest: e.target.value })}
                data-filter="dest"
              >
                <option value="">{ui.filter.placeAll}</option>
                {places.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </label>

            <label className="ld-kentta ld-kentta--koko">
              {ui.filter.kindLabel}
              <select
                value={filter.kind}
                onChange={(e) => onChange({ kind: e.target.value as KindFilter })}
                data-filter="kind"
              >
                <option value="all">{ui.filter.kindAll}</option>
                <option value="room">{ui.filter.kindRoom}</option>
                <option value="tour">{ui.filter.kindTour}</option>
              </select>
            </label>
          </div>

          <a href="#vapaat-paikat" className="ev-nappi ev-nappi--teko ld-hakunappi">
            {loading || matchCount === 0 ? ui.filter.heroCta : ui.filter.heroCtaCount(matchCount)}
            <ArrowDown className="ev-nuoli" aria-hidden="true" />
          </a>

          <p className="ld-levy-johdanto">{departuresCopy(lang).heroLead}</p>
        </div>
      </div>
    </section>
  );
}
