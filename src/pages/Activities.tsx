import PageSeo, { pillarBreadcrumb } from '../components/PageSeo';
import OffersGrid from '../components/OffersGrid';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { creditItems } from '../data/offerPhotos';
import PillarHeader from '../components/PillarHeader';
import PartnerAd from '../components/PartnerAd';
import GygLive from '../components/GygLive';
import TopActivities from '../components/TopActivities';
import LastMinuteTours from '../components/LastMinuteTours';
import { topViewedIds } from '../lib/topViewed';
import { getOffers } from '../data/offers';
import { GYG_CATEGORIES, gygLocalizeHref } from '../lib/gyg';
import { useLang, LANG_PREFIX } from '../i18n/useLang';
import { COPY } from '../locales/copy';

export default function Activities() {
  const lang = useLang();
  const c = COPY[lang].activitiesPage;
  const items = getOffers({ category: 'activities', lang });
  const path = lang === 'en' ? '/activities' : `/${LANG_PREFIX[lang]}/activities`;

  return (
    <>
      <PageSeo
        title={c.seoTitle}
        description={c.seoDesc}
        path={path}
        jsonLd={[pillarBreadcrumb('Activities', path)]}
      />

      <PillarHeader
        eyebrow={c.eyebrow}
        h1Italic={c.h1Italic}
        h1={c.h1}
        sub={c.sub}
        hero="activities"
      />

      {/* Last-minute spots the operators post themselves (7.12.2026), on their own sheet right under the header:
          this is the tours page, and a spot that frees up this week is its most time-bound content. Nothing renders
          while the list is empty. */}
      <LastMinuteTours sheet />

      <TopActivities cmp="lv_laplanddeals_activities_top_viewed" />

      <GygLive items={9} cmp="lv_laplanddeals_activities_widget" excludedTourIds={topViewedIds()} />

      <section className="relative py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <OffersGrid offers={items} />
          <PartnerAd advertiser="getyourguide" placement="activities_pillar" className="mt-12 sm:mt-16" />
        </div>
      </section>

      <section className="bg-cream-2 py-14 border-y border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-medium text-ink mb-3">
            {c.bottomTitle}
          </h2>
          <p className="text-ink-soft mb-7 max-lg:mx-auto max-lg:w-fit max-lg:text-left">
            {c.bottomLead}
          </p>
          <a
            href={gygLocalizeHref(GYG_CATEGORIES.all, lang)}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="inline-flex items-center gap-2 bg-vibe-pink hover:bg-vibe-pink-2 text-ivory font-bold uppercase tracking-[0.1em] text-[13px] px-7 py-4 rounded-full no-underline"
          >
            {c.bottomCta}
          </a>
        </div>
      </section>

      <PhotoCredits items={creditItems(items)} />

      <NewsletterSection />
    </>
  );
}
