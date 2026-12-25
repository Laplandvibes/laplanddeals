import PageSeo, { pillarBreadcrumb } from '../components/PageSeo';
import OffersGrid from '../components/OffersGrid';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { creditItems } from '../data/offerPhotos';
import PillarHeader from '../components/PillarHeader';
import AffiliateCTA from '../components/AffiliateCTA';
import AffiliateDisclosure from '../components/AffiliateDisclosure';
import LiveCars from '../components/LiveCars';
import { OsionOtsikko, Nuoli, taustat } from '../components/evOsat';
import { getOffers } from '../data/offers';
import { useLang, LANG_PREFIX } from '../i18n/useLang';
import { COPY } from '../locales/copy';

export default function Cars() {
  const lang = useLang();
  const c = COPY[lang].carsPage;
  const items = getOffers({ category: 'cars', lang });
  const path = lang === 'en' ? '/cars' : `/${LANG_PREFIX[lang]}/cars`;

  return (
    <>
      <PageSeo
        title={c.seoTitle}
        description={c.seoDesc}
        path={path}
        jsonLd={[pillarBreadcrumb('Cars', path)]}
      />

      <PillarHeader
        eyebrow={c.eyebrow}
        h1Italic={c.h1Italic}
        h1={c.h1}
        sub={c.sub}
        hero="cars"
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
          <LiveCars limit={6} />
        </div>
      </section>

      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <OffersGrid offers={items} />
          <AffiliateDisclosure variant="block" className="mt-10 max-w-3xl" />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={c.bottomTitle} johdanto={c.bottomLead} />
          <div className="ld-keskus">
            <AffiliateCTA
              partner="discovercars"
              sid="cars_pillar_browse_all"
              // 🔴 destination=IATA on pakollinen: ilman sitä klikki putoaa
              // DiscoverCarsin etusivulle. HEL, koska osio kysyy Helsingin
              // noudosta tai yksisuuntaisesta vuokrauksesta (29.11.2026; ennen RVN).
              destination="HEL"
              className="ev-nappi ev-nappi--teko no-underline"
            >
              {c.bottomCta.replace(/\s*→$/u, '')} <Nuoli />
            </AffiliateCTA>
          </div>
        </div>
      </section>

      <PhotoCredits items={creditItems(items)} />

      <NewsletterSection />
    </>
  );
}
