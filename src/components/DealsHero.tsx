import { ArrowDown } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import { SEO_META } from '../locales/seoMeta';
import { DEALS_UI } from '../locales/dealsUi';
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
  const base = summer ? '/images/home-hero-summer' : '/images/home-hero';

  return (
    <section className="ld-hero">
      <div className="ld-hero-kuva">
        <picture>
          <source type="image/avif" srcSet={`${base}-1280.avif 1280w, ${base}.avif 1920w, ${base}-2560.avif 2560w`} sizes="100vw" />
          <source type="image/webp" srcSet={`${base}-1280.webp 1280w, ${base}.webp 1920w, ${base}-2560.webp 2560w`} sizes="100vw" />
          <img
            src={`${base}-2560.webp`}
            alt=""
            width={2560}
            height={1440}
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

          <p className="ld-levy-johdanto">{seo.description}</p>
        </div>
      </div>
    </section>
  );
}
