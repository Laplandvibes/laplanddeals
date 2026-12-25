import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Offer } from '../data/offers';
import { trackAffiliateClick } from '../lib/analytics';
import { gygLocalizeHref } from '../lib/gyg';
import { useLang, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { OFFER_PHOTOS } from '../data/offerPhotos';
import { Erotinrivi, erotinOsat } from '../shared/Erotin';

const PARTNER_LABEL: Record<Offer['partner'], string> = {
  'lodging':         'Trip.com',
  'trip.com':        'Trip.com',
  'getyourguide':    'GetYourGuide',
  'discovercars':    'DiscoverCars',
};

// The card footer must name the partner the visitor actually lands on ("no hiding",
// Vesa). Lodging offers route through the
// go/hotels Worker, which sends fi/sv/de/en to Sembo (SEMBO_MARKETS; en since 17.10.2026)
// and every other locale to Trip.com.
const SEMBO_LANGS: ReadonlySet<Lang> = new Set<Lang>(['fi', 'sv', 'de', 'en']);
function partnerLabel(partner: Offer['partner'], lang: Lang): string {
  // en: linkkipalvelin vie britit ja irlantilaiset Semboon, muut Trip.comiin (21.12.2026), joten molemmat nimetään tekstinä, ei logoja.
  if (partner === 'lodging' && lang === 'en') return 'Sembo or Trip.com';
  if (partner === 'lodging' && SEMBO_LANGS.has(lang)) return 'Sembo';
  return PARTNER_LABEL[partner];
}

interface Props {
  offer: Offer;
  size?: 'sm' | 'md' | 'lg';
  /** When true and image exists in /public/images, show the photograph. Default true. */
  showImage?: boolean;
}

export default function OfferCard({ offer, showImage = true }: Props) {
  const lang = useLang();
  const card = COPY[lang].card;

  // offers.ts on staattinen moduuli ilman kieltä — Worker-aktiviteettilinkin
  // language=-parametri liitetään vasta tässä (gygLocalizeHref ohittaa muut URLit).
  const href = gygLocalizeHref(offer.href, lang);

  const handleClick = () => {
    // GA4 reads the channel, not a brand: the go/hotels Worker picks Sembo for
    // fi and Trip.com elsewhere, so one 'lodging' key covers both.
    trackAffiliateClick(offer.partner, offer.id, href);
  };

  // Kenttäkoodit (RVN, KTT, IVL, HEL) eivät kuulu otsikon päälle (Hero 25.12.2026).
  const showPlace = offer.category !== 'cars' && offer.category !== 'flights';

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener"
      onClick={handleClick}
      className="ev-kortti group no-underline"
    >
      <div className="ev-kortti-kuva">
        {showImage && (
          // Real photographs since 9.10.2026 (data/offerPhotos.ts). CC BY-SA frames are not cropped in the
          // file, so the crop is made here with object-position; the credit is on the page's credit line.
          <picture>
            <source srcSet={`/images/offer-${offer.id}.avif`} type="image/avif" />
            <img
              src={`/images/offer-${offer.id}.webp`}
              alt={offer.title}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: OFFER_PHOTOS[offer.id]?.pos }}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
          </picture>
        )}
      </div>

      <div className="ev-kortti-teksti">
        {showPlace && (
          <p className="ld-kortti-paikka">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Erotinrivi as="span" className="min-w-0" osat={erotinOsat(offer.location)} />
          </p>
        )}

        <h3>
          <Erotinrivi as="span" osat={erotinOsat(offer.title)} />
        </h3>

        <p>{offer.blurb}</p>

        <div className="ld-offer-alarivi">
          <span className="ld-offer-kumppani">{card.livePrices} · {partnerLabel(offer.partner, lang)}</span>
          <span className="ev-linkki">
            {card.seeDeals}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}
