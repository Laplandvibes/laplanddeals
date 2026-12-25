import { useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageSeo, { pillarBreadcrumb } from '../components/PageSeo';
import PageBreadcrumb from '../components/PageBreadcrumb';
import AlasivunAlku from '../components/AlasivunAlku';
import LastMinuteBoard from '../components/LastMinuteBoard';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { AppPromoHero } from '../components/AppPromo';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { filterOffers, type OfferFilter } from '../lib/lastMinute';
import { useLastMinuteData } from '../lib/useLastMinuteData';
import { useLang, useLocalePath, LANG_PREFIX } from '../i18n/useLang';
import { DEALS_UI } from '../locales/dealsUi';
import { DEALS_ALT } from '../locales/dealsAlt';
import { DESTINATION_DEALS } from '../locales/rukaLevi';
import { OFFER_PHOTOS } from '../data/offerPhotos';

export default function DestinationDeals({ place }: { place: 'ruka' | 'levi' }) {
  const lang = useLang();
  const to = useLocalePath();
  const c = DESTINATION_DEALS[place][lang];
  const ui = DEALS_UI[lang];
  const placeName = place === 'ruka' ? 'Ruka' : 'Levi';
  const path = lang === 'en' ? `/${place}` : `/${LANG_PREFIX[lang]}/${place}`;
  const airportUrl = place === 'ruka'
    ? 'https://laplandflights.fi/airports/kuusamo/'
    : 'https://laplandflights.fi/airports/kittila/';

  const defaultFilter: OfferFilter = { when: 'all', dest: placeName, kind: 'all' };
  const [filter, setFilter] = useState<OfferFilter>(defaultFilter);
  const data = useLastMinuteData('all');
  const filtered = filterOffers(data.offers, filter, data.now);

  const credits = [
    ...(data.isDemoMode
      ? [{ key: place === 'ruka' ? 'ruka-hotels' : 'levi-ski', label: OFFER_PHOTOS[place === 'ruka' ? 'ruka-hotels' : 'levi-ski'].place }]
      : []),
    ...(filtered.length < 3
      ? [
          { key: 'rovaniemi-hotels', label: DEALS_ALT[lang].hotelsTitle },
          { key: 'package-family-rovaniemi', label: DEALS_ALT[lang].toursTitle },
        ]
      : []),
  ];

  const update = (patch: Partial<OfferFilter>) => setFilter((prev) => ({ ...prev, ...patch, dest: placeName, kind: 'all' }));
  const reset = () => setFilter(defaultFilter);

  return (
    <>
      <PageSeo
        title={c.title}
        description={c.description}
        path={path}
        noindex
        jsonLd={[pillarBreadcrumb(c.h1, path)]}
      />

      <PageBreadcrumb />
      <AlasivunAlku eyebrow={c.eyebrow} title={c.h1} description={c.description}>
        <a href="#vapaat-paikat" className="ev-nappi ev-nappi--teko no-underline">
          {ui.filter.heroCta}
        </a>
        <Link to={to('/hotels')} className="ev-nappi ev-nappi--toinen no-underline">
          {ui.browse.hotelsCta} <Nuoli />
        </Link>
      </AlasivunAlku>

      <LastMinuteBoard
        mode="all"
        showInlineFilter
        fixedDestination={placeName}
        boardCopy={{ title: c.boardTitle, lead: c.boardLead, emptyTitle: c.emptyTitle, emptyLead: c.emptyLead }}
        offers={data.offers}
        loading={data.loading}
        now={data.now}
        filter={filter}
        places={[placeName]}
        onChangeFilter={update}
        onResetFilter={reset}
        onImageError={data.dropImage}
        previewAllowed={data.previewAllowed}
        isDemoMode={data.isDemoMode}
        forceEmptyPreview={data.forceEmptyPreview}
        onToggleEmptyPreview={data.setForceEmptyPreview}
      />

      <section className="ev-osio" style={taustat('lumi', 'jaa')} aria-labelledby="destination-guide-title">
        <div className="ev-sisus">
          <OsionOtsikko id="destination-guide-title" otsikko={c.guideTitle} johdanto={c.guideLead} />
          <ol className="ld-askeleet">
            {c.cards.map(([title, body], idx) => (
              <li key={title} className="ld-askel">
                <span className="ld-askel-nro" aria-hidden="true">{idx + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                {idx === 2 && (
                  <a href={airportUrl} target="_blank" rel="noopener" className="ev-linkki">
                    LaplandFlights <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'lumi')} aria-labelledby="destination-faq-title">
        <div className="ev-sisus">
          <OsionOtsikko id="destination-faq-title" otsikko={c.faqTitle} />
          <div className="ld-kysymykset">
            {c.faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  <h3>{q}</h3>
                  <Plus aria-hidden="true" />
                </summary>
                <div className="ld-vastaus">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <AppPromoHero />
        </div>
      </section>

      <PhotoCredits items={credits} />
      <NewsletterSection />
    </>
  );
}
