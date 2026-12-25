import PageSeo, { pillarBreadcrumb } from '../components/PageSeo';
import OffersGrid from '../components/OffersGrid';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { creditItems } from '../data/offerPhotos';
import PillarHeader from '../components/PillarHeader';
import AffiliateDisclosure from '../components/AffiliateDisclosure';
import LiveFlights from '../components/LiveFlights';
import FareCalendar from '../components/FareCalendar';
import { OsionOtsikko, Nuoli, taustat } from '../components/evOsat';
import { getOffers } from '../data/offers';
import { buildTripFlightHome } from '../lib/tripcom';
import { useLang, LANG_PREFIX } from '../i18n/useLang';
import { COPY } from '../locales/copy';

export default function Flights() {
  const lang = useLang();
  const c = COPY[lang].flightsPage;
  const items = getOffers({ category: 'flights', lang });
  const path = lang === 'en' ? '/flights' : `/${LANG_PREFIX[lang]}/flights`;

  return (
    <>
      <PageSeo
        title={c.seoTitle}
        description={c.seoDesc}
        path={path}
        jsonLd={[pillarBreadcrumb('Flights', path)]}
      />

      <PillarHeader
        eyebrow={c.eyebrow}
        h1Italic={c.h1Italic}
        h1={c.h1}
        sub={c.sub}
        hero="flights"
      />

      {/* Editorial lead — the same copy block routes.json harvests as this
          route's copyKey, so reader and crawler get one text in one language. */}
      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={c.introTitle} />
          <div className="ld-proosa">
            <p>{c.introP1}</p>
            <p>{c.introP2}</p>
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <LiveFlights limit={8} kicker />
        </div>
      </section>

      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <FareCalendar />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OffersGrid offers={items} cols="md:grid-cols-2" />
          <AffiliateDisclosure variant="block" className="mt-10 max-w-3xl" />
        </div>
      </section>

      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={c.bottomTitle} johdanto={c.bottomLead} />
          <div className="ld-keskus">
            <a
              href={buildTripFlightHome('flights_pillar_browse_all', lang)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="ev-nappi ev-nappi--teko no-underline"
            >
              {c.bottomCta.replace(/\s*→$/u, '')} <Nuoli />
            </a>
          </div>
        </div>
      </section>

      <PhotoCredits items={creditItems(items)} />

      <NewsletterSection />
    </>
  );
}
