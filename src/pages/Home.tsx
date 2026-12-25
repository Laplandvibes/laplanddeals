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
import { filterOffers } from '../lib/lastMinute';
import { useLang, useLocalePath, LANG_PREFIX, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { DEALS_UI } from '../locales/dealsUi';
import { DEALS_ALT } from '../locales/dealsAlt';
import { OFFER_PHOTOS, isSummerSeason } from '../data/offerPhotos';

// <title> and description per locale (read by scripts/_prerender_routes.mjs from these const blocks).
// Source: Shared/uusi-ilme-otsikot/laplanddeals.com.json (OpenSEO + language-checked 24.12.2026).
const en = { seoTitle: "Last Minute Lapland Deals on Rooms and Tours", seoDescription: "Hotels, cabins and tour operators in Finnish Lapland list their unsold rooms and tour places here at a reduced price. Flights are not included." };
const fi = { seoTitle: "Viime hetken tarjoukset Lapissa. Huoneet ja retket", seoDescription: "Äkkilähtö Lappiin? Hotellit, mökinomistajat ja retkien järjestäjät ilmoittavat tänne vapaat paikkansa alennuksella. Lennot eivät kuulu tarjouksiin." };
const de = { seoTitle: "Lappland Last Minute. Zimmer und Touren mit Rabatt", seoDescription: "Hotels, Hütten und Veranstalter in Finnisch-Lappland bieten hier freie Zimmer und Plätze zum reduzierten Preis an. Ohne Flug. Abgelaufene Angebote verschwinden." };
const ja = { seoTitle: "ラップランドの直前割引｜空室と現地ツアー", seoDescription: "フィンランド・ラップランドのホテル、コテージ、現地ツアー会社が、空室やツアーの空き枠を割引価格で掲載します。航空券は含まれません。終了した割引は一覧から消えます。" };
const es = { seoTitle: "Ofertas de última hora en Laponia. Alojamiento y tours", seoDescription: "Hoteles, propietarios de cabañas y organizadores de excursiones de la Laponia finlandesa publican aquí sus plazas libres con descuento. Vuelos no incluidos." };
const ptBR = { seoTitle: "Ofertas de última hora na Lapônia. Quartos e passeios", seoDescription: "Hotéis, donos de cabanas e operadores de passeios da Lapônia finlandesa publicam aqui quartos e vagas livres com desconto. Voos não incluídos." };
const zhCN = { seoTitle: "拉普兰尾单特价｜空房与当地活动", seoDescription: "芬兰拉普兰的酒店、木屋和活动商家在这里直接发布空房和余位，价格有折扣。不含机票，优惠结束后会从列表中移除，不会留下过期信息。" };
const ko = { seoTitle: "라플란드 막판 특가, 빈 객실과 현지 투어", seoDescription: "핀란드 라플란드의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 자리를 할인가로 직접 올립니다. 항공권은 포함되지 않으며, 종료된 특가는 목록에서 사라집니다." };
const fr = { seoTitle: "Laponie last minute. Chambres et excursions en promotion", seoDescription: "Hôtels, propriétaires de chalets et organisateurs d’excursions en Laponie finlandaise publient ici leurs disponibilités à prix réduit. Vols non compris." };
const it = { seoTitle: "Offerte Lapponia last minute. Camere ed escursioni", seoDescription: "Hotel, proprietari di baite e organizzatori di escursioni della Lapponia finlandese pubblicano qui camere e posti liberi a prezzo ridotto. Voli non inclusi." };
const nl = { seoTitle: "Last minute Lapland. Aanbiedingen voor kamers en excursies", seoDescription: "Hotels, verhuurders van huisjes en organisatoren van excursies in Fins Lapland plaatsen hier vrije kamers en plekken met korting. Zonder vlucht." };
const sv = { seoTitle: "Sista minuten-erbjudanden i Lappland. Rum och turer", seoDescription: "Hotell, stugor och arrangörer i finska Lappland lägger ut lediga rum och platser här till nedsatt pris. Flyg ingår inte. Erbjudanden försvinner när de går ut." };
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
    ...(filtered.length < 3
      ? [
          { key: 'rovaniemi-hotels', label: DEALS_ALT[lang].hotelsTitle },
          { key: 'package-family-rovaniemi', label: DEALS_ALT[lang].toursTitle },
        ]
      : []),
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
        matchCount={filtered.length}
        loading={data.loading}
      />

      <LastMinuteBoard
        mode="all"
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

      <PhotoCredits items={credits} />
      <NewsletterSection />
    </>
  );
}
