import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Newspaper, Globe, ExternalLink } from 'lucide-react';
import AffiliateDisclosure from '../components/AffiliateDisclosure';
import PageSeo from '../components/PageSeo';
import HeroToday from '../components/heroToday/HeroToday';
import CategoryTiles from '../components/CategoryTiles';
import OffersGrid from '../components/OffersGrid';
import NewsletterSection from '../components/NewsletterSection';
import LiveFlights from '../components/LiveFlights';
import LiveCabins from '../components/LiveCabins';
import LiveCars from '../components/LiveCars';
import GygLive from '../components/GygLive';
import TopActivities from '../components/TopActivities';
import { topViewedIds } from '../lib/topViewed';
import TonightStrip from '../components/TonightStrip';
import LastMinuteTours from '../components/LastMinuteTours';
import SemboUkCode from '../components/SemboUkCode';
import FareCalendar from '../components/FareCalendar';
import LiveSheet from '../components/LiveSheet';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { getEditorPicks, getSummerOffers, offers } from '../data/offers';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { AppPromoHero } from '../components/AppPromo';
import PhotoCredits from '../components/PhotoCredits';
import { OFFER_PHOTOS, TILE_PHOTOS, creditItems, isSummerSeason } from '../data/offerPhotos';

/**
 * Front page (rebuilt 2026-09-10, "Tänään Lapissa").
 *
 * Every section above the editor's picks is LIVE or DATED data from a partner
 * source — Travelpayouts fares, the Lomarengas feed, the GetYourGuide widget —
 * and each shows when it was checked; car hire is a class guide that opens
 * DiscoverCars at the chosen airport (no prices since 29.11.2026). The
 * static "Today's pulse" (seasonal claims that were two months stale on
 * 10 September) and the duplicated card grids (the same 24 cards rendered up
 * to three times, 29 phone screens) are gone. The house ad for the main
 * partner slot no longer sits directly under the hero: an unsold "ad spot
 * available" banner is not what a deals page should open with.
 */

function SectionHeader({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center lg:flex-row lg:items-end lg:justify-between lg:text-left gap-4 mb-10 md:mb-14">
      <div className="max-w-2xl">
        <p className="text-vibe-pink text-[11px] uppercase tracking-[0.28em] mb-3 font-bold">
          {eyebrow}
        </p>
        <h2 className="font-heading text-3xl sm:text-5xl font-medium leading-[1.05] text-ink">
          {title}
        </h2>
        {lead && (
          <p className="text-ink-soft text-base sm:text-lg mt-4 leading-relaxed max-w-xl mx-auto w-fit text-left lg:mx-0 lg:w-auto">
            {lead}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

// Canonical sibling-site URLs (source: shared/Footer + SITE-MAP.md). Order must
// match COPY[lang].related.links: hotelDeals, activities, tours.
const SIBLING_URLS = [
  'https://laplandhoteldeals.com',
  'https://laplandactivities.fi',
  'https://laplandtours.online',
];

// The summer section is a planning surface: shown April–August, when the
// midnight-sun window (6 June – 7 July) is ahead or running. In September it
// advertised a season that had ended.
const showSummerSection = () => { const m = new Date().getMonth() + 1; return m >= 4 && m <= 8; };

// <title> and description per locale. The prerender reads these same `const <locale>` blocks
// (scripts/routes.json "pageFile": seoTitle / seoDescription), so the static HTML and the browser
// show one text: change it only here. Keep each description inside the prerender's length window
// (70–160 characters; ja, zh and ko 100–200 width units, a CJK character counts as two): a shorter
// one is extended and a longer one cut in the static HTML only, and the two would differ again.
const en = { seoTitle: 'Lapland Holidays: Live Deals on Hotels, Flights and Safaris', seoDescription: 'Live partner deals on Lapland hotels, husky safaris, flights to Rovaniemi and car hire. Last-minute prices, end-of-season clearouts, summer offers.' };
const fi = { seoTitle: 'Last minute -tarjoukset Suomen Lappiin', seoDescription: 'Kumppaneiden live-tarjoukset Lapin hotelleihin, huskysafareihin, lentoihin Rovaniemelle ja autovuokrauksiin.' };
const de = { seoTitle: 'Last-Minute-Angebote für Finnisch-Lappland', seoDescription: 'Live-Partnerangebote für Hotels in Lappland, Husky-Safaris, Flüge nach Rovaniemi und Mietwagen. Last-Minute-Preise, Saisonende-Rabatte, Sommerangebote.' };
const ja = { seoTitle: 'フィンランド・ラップランドのお得な旅行プラン', seoDescription: 'ラップランドのホテル、ハスキーサファリ、ロヴァニエミ行き航空券、レンタカーの最新パートナーオファー。直前価格・シーズン終了セール・夏季オファーをまとめてご紹介します。' };
const es = { seoTitle: 'Ofertas de última hora en Laponia', seoDescription: 'Ofertas reales de los socios en hoteles de Laponia, safaris de huskies, vuelos a Rovaniemi y alquiler de coches.' };
const ptBR = { seoTitle: 'Ofertas de última hora na Lapônia', seoDescription: 'Ofertas reais dos parceiros em hotéis da Lapônia, safáris com huskies, voos para Rovaniemi e aluguel de carro.' };
const zhCN = { seoTitle: '芬兰拉普兰临时优惠与特价', seoDescription: '拉普兰酒店、哈士奇雪橇、罗瓦涅米航班和租车的合作伙伴实时优惠。临时折扣、季末清仓、夏季优惠。临时空出的酒店客房、未售完的哈士奇雪橇和雪地摩托名额、便宜的套餐和空置小屋，全在一处。' };
const ko = { seoTitle: '핀란드 라플란드 직전 예약 특가와 할인', seoDescription: '라플란드 호텔, 허스키 사파리, 로바니에미행 항공편, 렌터카의 파트너 실시간 특가. 직전 예약, 시즌 마감 할인, 여름 특가.' };
const fr = { seoTitle: 'Offres de dernière minute en Laponie', seoDescription: 'Offres partenaires en direct sur les hôtels de Laponie, safaris en traîneau à chiens, vols pour Rovaniemi et location de voitures.' };
const it = { seoTitle: 'Offerte last-minute per la Lapponia', seoDescription: 'Offerte partner in tempo reale su hotel in Lapponia, safari con husky, voli per Rovaniemi e autonoleggio.' };
const nl = { seoTitle: 'Last-minute aanbiedingen voor Fins Lapland', seoDescription: "Live partneraanbiedingen voor Lapland-hotels, husky-safari's, vluchten naar Rovaniemi en autoverhuur." };
const sv = { seoTitle: 'Sista minuten-erbjudanden till finska Lappland', seoDescription: 'Partnernas realtidspriser på hotell i Lappland, huskysafarier, flyg till Rovaniemi och biluthyrning.' };
const SEO: Record<Lang, { seoTitle: string; seoDescription: string }> = {
  en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv,
};

// Per-question links to the deal pages that back each FAQ answer
// (Vesa 2026-07-07: FAQ answers must point to our own supporting content).
// Keys are nav entries → labels come pre-translated in all 11 locales.
const FAQ_ROUTE = {
  hotels: '/hotels',
  activities: '/activities',
  flights: '/flights',
  cars: '/cars',
  packages: '/packages',
  summer: '/summer',
} as const;
const FAQ_LINKS: (keyof typeof FAQ_ROUTE)[][] = [
  ['summer', 'hotels'],       // 1 cheapest time → summer season + hotel deals
  ['hotels', 'activities'],   // 2 how far ahead to book
  ['hotels', 'activities'],   // 3 last-minute deals
  ['packages'],               // 4 what's in a package
  ['hotels', 'summer'],       // 5 finding genuine discounts
];

export default function Home() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang];

  const editorsPicks = getEditorPicks(4, lang);
  const summerPicks = getSummerOffers(4, lang);
  const summerOn = showSummerSection();
  // The hero's photograph (components/heroToday): Myllykoski in winter, the Äkäslompolo river in summer; plus the
  // two credited card photos of the hero (the flight and the car card; tonight's photo is credited by TonightStrip).
  const heroKey = isSummerSeason() ? 'home-hero-summer' : 'flight-hel-kao';
  const seo = SEO[lang];
  const pathSeg: Record<Lang, string> = { en: '', fi: '/fi', de: '/de', ja: '/ja', es: '/es', 'pt-BR': '/br', 'zh-CN': '/cn', ko: '/kr', fr: '/fr', it: '/it', nl: '/nl', sv: '/sv' };
  const path = pathSeg[lang] || '/';
  const inLangMap: Record<Lang, string> = { en: 'en', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' };
  const inLang = inLangMap[lang];

  const itemList = {
    '@type': 'ItemList',
    name: 'LaplandDeals: featured offers',
    itemListElement: editorsPicks.map((o, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: o.title,
      url: o.href,
    })),
  };

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: c.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <PageSeo
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={path}
        jsonLd={[
          {
            '@type': 'WebPage',
            name: seo.seoTitle,
            url: `https://laplanddeals.com${path === '/' ? '/' : path}`,
            inLanguage: inLang,
          },
          itemList,
          faqSchema,
        ]}
      />

      <HeroToday />

      {/* ── THE SHEET: every live and dated partner price, on paper (11.9.2026,
          the same three layers as laplandhoteldeals: sheet → ice tile → white card). ── */}
      <LiveSheet>
        {/* Last-minute tour spots the operators post themselves (7.12.2026): first on the sheet, because an
            offer lives for days at most and would not survive four sections of scrolling. Renders nothing
            while the list is empty, so the sheet then opens with the fares as before. */}
        <LastMinuteTours />
        {/* Sembo UK's November code (English only, 1.–30.11.2026) first: under the
            town buttons it would sit 3.7 phone screens down. */}
        <SemboUkCode surface="home" />
        <LiveFlights limit={6} phoneLimit={3} />
        <TonightStrip codeCard={false} />
        <LiveCabins limit={6} phoneLimit={3} />
        <LiveCars limit={6} phoneLimit={3} />
        <FareCalendar />
      </LiveSheet>

      {/* ── PÄÄKUMPPANI — kompakti banneri (LV Media). Arkin alla, ei heron alla:
          myymätön "ad spot available" ei saa olla diilisivun ensimmäinen asia. ── */}
      <MainPartnerBanner config={AD_SLOTS} locale={lang} />

      {/* ── Readers' most-viewed GYG tours, our own click log (26.9.2026). ── */}
      <TopActivities />

      {/* ── Editor's picks ─────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow={c.sections.pickEyebrow}
            title={c.sections.pickTitle}
            lead={c.sections.pickLead}
          >
            <Link to={to('/hotels')} className="lv-tap hidden md:inline-flex items-center gap-1 text-ink hover:text-vibe-pink text-[12px] font-bold uppercase tracking-[0.14em] no-underline">
              {c.sections.pickCta} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </SectionHeader>
          {/* Sarakemaara seuraa poimintojen maaraa: neljan sarakkeen ruudukko
              kolmelle kortille jatti 1280 px:lla 308 px tyhjaa oikealle
              (verkoston asetteluportti 12.9.2026). */}
          <OffersGrid offers={editorsPicks} cols={editorsPicks.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-3'} />
          <AffiliateDisclosure variant="block" className="mt-10 max-w-3xl" />
        </div>
      </section>

      {/* ── Kumppanit: kakkospääkumppani + 6 premium-paikkaa (LV Media) ── */}
      <HomeAdSlots config={AD_SLOTS} locale={lang} />

      {/* ── Categories ─────────────────────────────────────────────── */}
      <section className="relative bg-cream-2 py-20 sm:py-24 border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow={c.sections.categoriesEyebrow}
            title={c.sections.categoriesTitle}
          />
          <CategoryTiles />
        </div>
      </section>

      {/* ── LIVE: GetYourGuide widget, Lapland region ── */}
      <GygLive excludedTourIds={topViewedIds()} />

      {/* ── Summer (April–August only) ─────────────────────────────── */}
      {summerOn && (
        <section className="relative py-20 sm:py-24 border-y border-line bg-flash-yellow-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <SectionHeader
              eyebrow={c.sections.summerEyebrow}
              title={c.sections.summerTitle}
              lead={c.sections.summerLead}
            >
              <Link
                to={to('/summer')}
                className="shrink-0 inline-flex items-center gap-2 bg-vibe-pink hover:bg-vibe-pink-2 text-ivory font-bold uppercase tracking-[0.1em] px-6 py-3 rounded-full text-[13px] transition-colors no-underline"
              >
                {c.sections.summerCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </SectionHeader>
            {summerPicks.length > 0 && <OffersGrid offers={summerPicks} cols="md:grid-cols-2 lg:grid-cols-4" />}
          </div>
        </section>
      )}

      {/* ── Photo credits: front-page hero, editor's picks, category tiles (9.10.2026). The cards are links, so the
          credit is listed here with links to the file pages and licence deeds. ── */}
      <PhotoCredits
        items={[
          { key: heroKey, label: OFFER_PHOTOS[heroKey].place },
          ...['flight-hel-rvn', 'car-rvn'].map((key) => ({ key, label: offers(lang).find((o) => o.id === key)?.title ?? OFFER_PHOTOS[key].place })),
          ...creditItems(editorsPicks),
          ...creditItems(summerOn ? summerPicks : []),
          ...TILE_PHOTOS.map((t, i) => ({ key: t.photo, label: c.tiles[i].label })),
        ]}
      />

      {/* ── Trust ─────────────────────────────────────────────────── */}
      <section className="bg-cream-2 border-t border-line py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[ShieldCheck, Newspaper, Globe].map((Icon, i) => {
              const t = c.trust[i];
              return (
                <div key={t.title} className="flex items-start gap-4">
                  <Icon className="w-6 h-6 text-vibe-pink shrink-0 mt-1" />
                  <div>
                    <p className="font-heading text-lg font-medium text-ink mb-1">{t.title}</p>
                    <p className="text-ink-soft text-sm leading-relaxed">{t.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AppPromoHero />
      </div>

      {/* ── FAQ (visible counterpart of the FAQPage JSON-LD above) ──── */}
      <section className="relative py-20 sm:py-24 border-t border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 md:mb-14 text-center lg:text-left">
            <p className="text-vibe-pink text-[11px] uppercase tracking-[0.28em] mb-3 font-bold">
              {c.faq.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-medium leading-[1.05] text-ink">
              {c.faq.title}
            </h2>
            <p className="text-ink-soft text-base sm:text-lg mt-4 leading-relaxed mx-auto w-fit text-left lg:mx-0 lg:w-auto">
              {c.faq.lead}
            </p>
          </div>
          <div className="space-y-4">
            {c.faq.items.map((f, faqIndex) => (
              <details
                key={f.q}
                className="group rounded-xl border border-line bg-cream-2 open:border-finland-blue/40 transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 min-h-[68px] text-ink font-bold text-base sm:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-vibe-pink transition-transform duration-200 group-open:rotate-45 text-2xl leading-none"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-ink-soft text-sm sm:text-base leading-relaxed">
                    {f.a}
                  </p>
                  {(FAQ_LINKS[faqIndex] ?? []).length > 0 && (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                      {FAQ_LINKS[faqIndex].map((key) => (
                        <Link
                          key={key}
                          to={to(FAQ_ROUTE[key])}
                          className="lv-tap inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-vibe-pink hover:text-ink transition-colors no-underline"
                        >
                          {c.nav[key]} <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related sites / where to next ───────────────────────────── */}
      <section className="relative bg-cream-2 py-20 sm:py-24 border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-10 md:mb-14 mx-auto text-center lg:mx-0 lg:text-left">
            <p className="text-vibe-pink text-[11px] uppercase tracking-[0.28em] mb-3 font-bold">
              {c.related.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-medium leading-[1.05] text-ink">
              {c.related.title}
            </h2>
            <p className="text-ink-soft text-base sm:text-lg mt-4 leading-relaxed mx-auto w-fit text-left lg:mx-0 lg:w-auto">
              {c.related.lead}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.related.links.map((l, i) => (
              <a
                key={SIBLING_URLS[i]}
                href={SIBLING_URLS[i]}
                target="_blank"
                rel="noopener"
                className="group flex flex-col rounded-xl border border-line bg-cream p-6 hover:border-finland-blue/50 hover:-translate-y-0.5 transition-all no-underline"
              >
                <span className="inline-flex items-center gap-1.5 font-heading text-xl font-medium text-ink group-hover:text-vibe-pink transition-colors">
                  {l.anchor}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
                </span>
                <span className="text-ink-soft text-sm leading-relaxed mt-2">
                  {l.blurb}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
