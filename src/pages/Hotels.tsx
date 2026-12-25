import { Link } from 'react-router-dom';
import PageSeo, { pillarBreadcrumb } from '../components/PageSeo';
import PageBreadcrumb from '../components/PageBreadcrumb';
import AlasivunAlku from '../components/AlasivunAlku';
import LastMinuteBoard from '../components/LastMinuteBoard';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { AppPromoHero } from '../components/AppPromo';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { useDealsFilter } from '../lib/useDealsFilter';
import { filterOffers } from '../lib/lastMinute';
import { useLastMinuteData } from '../lib/useLastMinuteData';
import { useLang, useLocalePath, LANG_PREFIX } from '../i18n/useLang';
import { SEO_META } from '../locales/seoMeta';
import { DEALS_UI } from '../locales/dealsUi';
import { DEALS_ALT } from '../locales/dealsAlt';
import { OFFER_PHOTOS } from '../data/offerPhotos';

export default function Hotels() {
  const lang = useLang();
  const to = useLocalePath();
  const seo = SEO_META['/hotels/'][lang];
  const ui = DEALS_UI[lang];
  const path = lang === 'en' ? '/hotels' : `/${LANG_PREFIX[lang]}/hotels`;

  const { filter, updateFilter, resetFilter } = useDealsFilter('hotels', 'room');
  const data = useLastMinuteData('room');
  const filtered = filterOffers(data.offers, filter, data.now);

  const credits = [
    { key: 'igloo-saariselka', label: OFFER_PHOTOS['igloo-saariselka'].place },
    ...(filtered.length < 3
      ? [
          { key: 'rovaniemi-hotels', label: DEALS_ALT[lang].hotelsTitle },
          { key: 'package-family-rovaniemi', label: DEALS_ALT[lang].toursTitle },
        ]
      : []),
    ...(data.isDemoMode
      ? [
          { key: 'levi-ski', label: OFFER_PHOTOS['levi-ski'].place },
          { key: 'ruka-hotels', label: OFFER_PHOTOS['ruka-hotels'].place },
          { key: 'inari-stays', label: OFFER_PHOTOS['inari-stays'].place },
        ]
      : []),
  ];

  return (
    <>
      <PageSeo
        title={seo.title}
        description={seo.description}
        path={path}
        jsonLd={[pillarBreadcrumb(seo.h1, path)]}
      />

      <PageBreadcrumb />
      <AlasivunAlku
        eyebrow={ui.filter.kindRoom}
        title={seo.h1}
        description={seo.description}
        hero="hotels"
      >
        <a href="#vapaat-paikat" className="ev-nappi ev-nappi--teko no-underline">
          {ui.filter.heroCta}
        </a>
        <Link to={to('/activities')} className="ev-nappi ev-nappi--toinen no-underline">
          {ui.browse.activitiesCta} <Nuoli />
        </Link>
      </AlasivunAlku>

      <LastMinuteBoard
        mode="room"
        showInlineFilter
        offers={data.offers}
        loading={data.loading}
        now={data.now}
        filter={filter}
        places={data.places}
        onChangeFilter={updateFilter}
        onResetFilter={resetFilter}
        onImageError={data.dropImage}
        previewAllowed={data.previewAllowed}
        isDemoMode={data.isDemoMode}
        forceEmptyPreview={data.forceEmptyPreview}
        onToggleEmptyPreview={data.setForceEmptyPreview}
      />

      <section className="ev-osio" style={taustat('lumi', 'jaa')} aria-labelledby="hotels-guide-title">
        <div className="ev-sisus">
          <OsionOtsikko id="hotels-guide-title" otsikko={ui.hotelsGuide.title} johdanto={ui.hotelsGuide.lead} />
          <ol className="ld-askeleet">
            {ui.hotelsGuide.cards.map((card, idx) => (
              <li key={card.title} className="ld-askel">
                <span className="ld-askel-nro" aria-hidden="true">{idx + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <AppPromoHero />
        </div>
      </section>

      <PhotoCredits items={credits} />
      <NewsletterSection />
    </>
  );
}
