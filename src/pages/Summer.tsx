import PageSeo, { pillarBreadcrumb } from '../components/PageSeo';
import OffersGrid from '../components/OffersGrid';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { creditItems } from '../data/offerPhotos';
import PillarHeader from '../components/PillarHeader';
import { offers } from '../data/offers';
import AffiliateCTA from '../components/AffiliateCTA';
import AffiliateDisclosure from '../components/AffiliateDisclosure';
import { OsionOtsikko, Nuoli, taustat } from '../components/evOsat';
import { useLang, LANG_PREFIX } from '../i18n/useLang';
import { COPY } from '../locales/copy';

export default function Summer() {
  const lang = useLang();
  const c = COPY[lang].summerPage;
  const summerItems = offers(lang).filter((o) => o.flag === 'summer');
  const path = lang === 'en' ? '/summer' : `/${LANG_PREFIX[lang]}/summer`;

  return (
    <>
      <PageSeo
        title={c.seoTitle}
        description={c.seoDesc}
        path={path}
        jsonLd={[pillarBreadcrumb('Summer', path)]}
      />

      <PillarHeader
        eyebrow={c.eyebrow}
        h1Italic={c.h1Italic}
        h1={c.h1}
        sub={c.sub}
        hero="summer"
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
          <OsionOtsikko otsikko={c.offersTitle} />
          {summerItems.length > 0 ? (
            <OffersGrid offers={summerItems} cols="md:grid-cols-2" />
          ) : (
            <p className="ld-proosa">{c.offersFallback}</p>
          )}
          <AffiliateDisclosure variant="block" className="mt-10 max-w-3xl" />
        </div>
      </section>

      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={c.reasonsTitle} />
          <ul className="ld-syyt">
            {c.reasons.map((r) => (
              <li key={r.title} className="ld-askel">
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ul>
          <div className="ld-keskus ld-keskus--ala">
            {/* No hardcoded checkin/checkout here. They were '2026-06-15' and
                '2026-06-22', so by late August every click opened a Trip.com
                search for a stay that had already ended. Measured through the
                Worker 2026-08-24: checkin/checkout are in PASSTHROUGH and
                Trip.com receives them verbatim; only Sembo has a past-date
                guard, so just the fi_FI reader was protected. Undated, the
                partner opens on its own dates and the reader picks theirs. */}
            <AffiliateCTA
              partner="hotels-seasonal"
              sid="summer_browse_all"
              destination="Lapland, Finland"
              className="ev-nappi ev-nappi--teko no-underline"
            >
              {c.cta.replace(/\s*→$/u, '')} <Nuoli />
            </AffiliateCTA>
          </div>
        </div>
      </section>

      <PhotoCredits items={creditItems(summerItems)} />

      <NewsletterSection />
    </>
  );
}
