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

export default function Activities() {
  const lang = useLang();
  const to = useLocalePath();
  const seo = SEO_META['/activities/'][lang];
  const ui = DEALS_UI[lang];
  const path = lang === 'en' ? '/activities' : `/${LANG_PREFIX[lang]}/activities`;

  const { filter, updateFilter, resetFilter } = useDealsFilter('activities', 'tour');
  const data = useLastMinuteData('tour');
  const filtered = filterOffers(data.offers, filter, data.now);

  const credits = [
    { key: 'ice-fishing', label: OFFER_PHOTOS['ice-fishing'].place },
    ...(filtered.length < 3
      ? [
          { key: 'rovaniemi-hotels', label: DEALS_ALT[lang].hotelsTitle },
          { key: 'package-family-rovaniemi', label: DEALS_ALT[lang].toursTitle },
        ]
      : []),
    ...(data.isDemoMode
      ? [
          { key: 'husky-safaris', label: OFFER_PHOTOS['husky-safaris'].place },
          { key: 'snowmobile', label: OFFER_PHOTOS['snowmobile'].place },
          { key: 'reindeer-tours', label: OFFER_PHOTOS['reindeer-tours'].place },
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
        eyebrow={ui.filter.kindTour}
        title={seo.h1}
        description={seo.description}
        hero="activities"
      >
        <a href="#vapaat-paikat" className="ev-nappi ev-nappi--teko no-underline">
          {ui.filter.heroCta}
        </a>
        <Link to={to('/hotels')} className="ev-nappi ev-nappi--toinen no-underline">
          {ui.browse.hotelsCta} <Nuoli />
        </Link>
      </AlasivunAlku>

      <LastMinuteBoard
        mode="tour"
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

      <section className="ev-osio" style={taustat('lumi', 'jaa')} aria-labelledby="activities-guide-title">
        <div className="ev-sisus">
          <OsionOtsikko id="activities-guide-title" otsikko={ui.activitiesGuide.title} johdanto={ui.activitiesGuide.lead} />
          <ol className="ld-askeleet">
            {ui.activitiesGuide.cards.map((card, idx) => (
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
