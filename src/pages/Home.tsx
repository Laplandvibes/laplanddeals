import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Plus } from 'lucide-react';
import PageSeo from '../components/PageSeo';
import DealsHero from '../components/DealsHero';
import LastMinuteBoard from '../components/LastMinuteBoard';
import NewsletterSection from '../components/NewsletterSection';
import PhotoCredits from '../components/PhotoCredits';
import { AppPromoHero } from '../components/AppPromo';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { useDealsFilter } from '../lib/useDealsFilter';
import { useLastMinuteData } from '../lib/useLastMinuteData';
import { filterOffers, struckPrice, tourPrice } from '../lib/lastMinute';
import { useLang, useLocalePath, LANG_PREFIX, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { DEALS_UI } from '../locales/dealsUi';
import { useDepartures } from '../lib/useDepartures';
import { boardCredits } from '../lib/boardCredits';
import { OFFER_PHOTOS, isSummerSeason } from '../data/offerPhotos';

// <title> and description per locale (read by scripts/_prerender_routes.mjs from these const blocks).
// Source: Shared/seo-laplanddeals-20261227/otsikot-12.json (25.12.2026).
const en = { seoTitle: "Last Minute Lapland, Places Still Available", seoDescription: "See what is still available in Finnish Lapland, with date and price. Tour departures come from the operators' booking calendars. Flights are not included." };
const fi = { seoTitle: "Viime hetken vapaat paikat Lapissa juuri nyt", seoDescription: "Äkkilähtö Lappiin? Näet tästä vapaat paikat, päivän ja hinnan. Retkien lähdöt tulevat järjestäjien varauskalentereista. Lennot eivät kuulu mukaan." };
const de = { seoTitle: "Lappland Last Minute. Freie Plätze gerade jetzt", seoDescription: "Sehen Sie, was in Finnisch-Lappland noch frei ist, mit Datum und Preis. Die Touren stammen aus den Buchungskalendern der Veranstalter. Ohne Flug." };
const ja = { seoTitle: "ラップランドの直前空き情報｜いま予約できる枠", seoDescription: "フィンランド・ラップランドでまだ空いている枠を、日付と料金つきで確認できます。ツアーの出発枠は運営会社の予約カレンダーから読み込みます。航空券は含まれません。" };
const es = { seoTitle: "Plazas libres de última hora en Laponia ahora mismo", seoDescription: "Vea qué queda libre en la Laponia finlandesa, con fecha y precio. Las salidas vienen de los calendarios de los organizadores. Vuelos no incluidos." };
const ptBR = { seoTitle: "Lapônia de última hora. Lugares disponíveis agora", seoDescription: "Veja o que ainda está livre na Lapônia finlandesa, com data e preço. As saídas vêm dos calendários dos operadores. Voos não incluídos." };
const zhCN = { seoTitle: "拉普兰近期余位｜现在可以预订的名额", seoDescription: "查看芬兰拉普兰目前还有哪些余位，并附有日期和价格。行程的出发信息来自各运营方的预订日历。不包含机票。" };
const ko = { seoTitle: "라플란드 막판 빈자리, 지금 예약 가능한 곳", seoDescription: "핀란드 라플란드에서 아직 비어 있는 자리를 날짜, 가격과 함께 볼 수 있습니다. 투어 출발 정보는 투어 업체의 예약 캘린더에서 가져옵니다. 항공권은 포함되지 않습니다." };
const fr = { seoTitle: "Laponie last minute. Places disponibles en ce moment", seoDescription: "Voyez ce qui reste disponible en Laponie finlandaise, avec date et prix. Les départs viennent des calendriers des organisateurs. Vols non compris." };
const it = { seoTitle: "Lapponia last minute. Posti disponibili in questo momento", seoDescription: "Veda che cosa è ancora libero nella Lapponia finlandese, con data e prezzo. Le partenze arrivano dai calendari degli organizzatori. Voli non inclusi." };
const nl = { seoTitle: "Last minute Lapland. Vrije plekken op dit moment", seoDescription: "Bekijk wat er in Fins Lapland nog vrij is, met datum en prijs. De vertrektijden komen uit de boekingskalenders van de organisatoren. Zonder vlucht." };
const sv = { seoTitle: "Lediga platser i Lappland i sista minuten, just nu", seoDescription: "Se vad som fortfarande är ledigt i finska Lappland, med datum och pris. Turerna hämtas från arrangörernas bokningskalendrar. Flyg ingår inte." };
const SEO: Record<Lang, { seoTitle: string; seoDescription: string }> = {
  en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv,
};

function externalLocaleUrl(origin: string, lang: Lang): string {
  const p = LANG_PREFIX[lang];
  return p ? `${origin}/${p}/` : `${origin}/`;
}

export default function Home() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang];
  const ui = DEALS_UI[lang];
  const seo = SEO[lang];

  const { filter, updateFilter, resetFilter } = useDealsFilter('home');
  const data = useLastMinuteData('all');
  const filtered = filterOffers(data.offers, filter, data.now);
  const departures = useDepartures(filter);
  const hasDiscount = filtered.some((o) => {
    if (o.kind === 'room') return struckPrice(o.cents, o.normalCents) !== null;
    const price = tourPrice(o);
    return price !== null && struckPrice(price.cents, price.normalCents) !== null;
  });

  const pathSeg: Record<Lang, string> = {
    en: '', fi: '/fi', de: '/de', ja: '/ja', es: '/es', 'pt-BR': '/br',
    'zh-CN': '/cn', ko: '/kr', fr: '/fr', it: '/it', nl: '/nl', sv: '/sv',
  };
  const path = pathSeg[lang] || '/';
  const heroKey = isSummerSeason() ? 'home-hero-summer' : 'package-aurora-week';

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: ui.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const otherPages = [
    { to: '/flights', label: c.nav.flights },
    { to: '/cars', label: c.nav.cars },
    { to: '/packages', label: c.nav.packages },
    { to: '/summer', label: c.nav.summer },
  ];

  const relatedSites = [
    { url: externalLocaleUrl('https://laplandstays.com', lang), ...ui.related.stays },
    { url: externalLocaleUrl('https://laplandactivities.fi', lang), ...ui.related.activities },
    { url: externalLocaleUrl('https://laplandvibes.com', lang), ...ui.related.hub },
  ];

  // Photo credits for all Wikimedia/Flickr images shown on this page (unique per page)
  const credits = [
    { key: heroKey, label: OFFER_PHOTOS[heroKey].place },
    { key: 'yllas-cabins', label: ui.browse.hotelsTitle },
    { key: 'ice-fishing', label: ui.browse.activitiesTitle },
    ...(data.isDemoMode
      ? [
          { key: 'levi-ski', label: OFFER_PHOTOS['levi-ski'].place },
          { key: 'husky-safaris', label: OFFER_PHOTOS['husky-safaris'].place },
          { key: 'ruka-hotels', label: OFFER_PHOTOS['ruka-hotels'].place },
          { key: 'snowmobile', label: OFFER_PHOTOS['snowmobile'].place },
          { key: 'inari-stays', label: OFFER_PHOTOS['inari-stays'].place },
          { key: 'reindeer-tours', label: OFFER_PHOTOS['reindeer-tours'].place },
        ]
      : []),
  ];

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
            url: `https://laplanddeals.com${path === '/' ? '/' : `${path}/`}`,
            inLanguage: lang,
          },
          faqSchema,
        ]}
      />

      <DealsHero
        filter={filter}
        onChange={updateFilter}
        places={data.places}
        matchCount={filtered.length + departures.cards.length}
        loading={data.loading}
      />

      <LastMinuteBoard
        mode="all"
        offers={data.offers}
        departures={departures}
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

      {/* ── Näin viime hetken paikat toimivat ── */}
      <section className="ev-osio" style={taustat('lumi', 'jaa')} aria-labelledby="how-title">
        <div className="ev-sisus">
          <OsionOtsikko id="how-title" otsikko={ui.how.title} johdanto={ui.how.lead} />
          <ol className="ld-askeleet">
            {ui.how.steps.map((step, idx) => (
              <li key={step.title} className="ld-askel">
                <span className="ld-askel-nro" aria-hidden="true">{idx + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          {hasDiscount && ui.how.discountNote && <p className="ld-lista-huomautus" data-discount-note>{ui.how.discountNote}</p>}
        </div>
      </section>

      {/* ── Selaa lajin mukaan (/hotels/, /activities/ + muut säilyvät sivut) ── */}
      <section className="ev-osio" style={taustat('jaa', 'lumi')} aria-labelledby="browse-title">
        <div className="ev-sisus">
          <OsionOtsikko id="browse-title" otsikko={ui.browse.title} johdanto={ui.browse.lead} />
          <div className="ld-kaksi">
            <Link to={to('/hotels')} className="ev-kortti no-underline">
              <div className="ev-kortti-kuva">
                <img src="/images/offer-yllas-cabins.webp" alt="" width={800} height={500} loading="lazy" decoding="async" />
              </div>
              <div className="ev-kortti-teksti">
                <h3>{ui.browse.hotelsTitle}</h3>
                <p>{ui.browse.hotelsBody}</p>
                <span className="ev-linkki">{ui.browse.hotelsCta} <Nuoli /></span>
              </div>
            </Link>

            <Link to={to('/activities')} className="ev-kortti no-underline">
              <div className="ev-kortti-kuva">
                <img src="/images/offer-ice-fishing.webp" alt="" width={800} height={500} loading="lazy" decoding="async" />
              </div>
              <div className="ev-kortti-teksti">
                <h3>{ui.browse.activitiesTitle}</h3>
                <p>{ui.browse.activitiesBody}</p>
                <span className="ev-linkki">{ui.browse.activitiesCta} <Nuoli /></span>
              </div>
            </Link>
          </div>

          <div className="ld-muut-sivut">
            <p className="ld-muut-otsikko">{ui.browse.otherTitle}</p>
            <ul className="ld-muut-lista">
              {otherPages.map((p) => (
                <li key={p.to}>
                  <Link to={to(p.to)}>
                    <span>{p.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#DB2777]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Usein kysyttyä (kaksi palstaa tietokoneella, sääntö 119) ── */}
      <section className="ev-osio" style={taustat('lumi', 'jaa')} aria-labelledby="faq-title">
        <div className="ev-sisus">
          <OsionOtsikko id="faq-title" otsikko={ui.faq.title} johdanto={ui.faq.lead} />
          <div className="ld-kysymykset">
            {ui.faq.items.map((item) => (
              <details key={item.q}>
                <summary>
                  <h3>{item.q}</h3>
                  <Plus aria-hidden="true" />
                </summary>
                <div className="ld-vastaus">
                  <p>{item.a}</p>
                  {item.links && item.links.length > 0 && (
                    <div className="ld-vastaus-linkit">
                      {item.links.map((lk) =>
                        lk === 'stays' ? (
                          <a key={lk} href={externalLocaleUrl('https://laplandstays.com', lang)} target="_blank" rel="noopener">
                            LaplandStays <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link key={lk} to={to(lk === 'hotels' ? '/hotels' : '/activities')}>
                            {lk === 'hotels' ? c.nav.hotels : c.nav.activities} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Verkoston muut sivustot ── */}
      <section className="ev-osio" style={taustat('jaa', 'lumi')} aria-labelledby="related-title">
        <div className="ev-sisus">
          <OsionOtsikko id="related-title" otsikko={ui.related.title} johdanto={ui.related.lead} />
          <div className="ld-verkosto">
            {relatedSites.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener" className="ev-kortti no-underline">
                <div className="ev-kortti-teksti">
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                  <span className="ev-linkki">{s.name} <ExternalLink className="h-4 w-4" aria-hidden="true" /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Yhteinen sovelluskortti ── */}
      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <AppPromoHero />
        </div>
      </section>

      <PhotoCredits items={credits} extra={boardCredits(lang, departures.cards, filter)} />
      <NewsletterSection />
    </>
  );
}
