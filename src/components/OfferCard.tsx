import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Offer } from '../data/offers';
import { trackAffiliateClick } from '../lib/analytics';
import { gygLocalizeHref } from '../lib/gyg';
import { useLang, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { OFFER_PHOTOS } from '../data/offerPhotos';
import { Erotinrivi, erotinOsat } from '../shared/Erotin';

const FLAG_STYLE: Record<NonNullable<Offer['flag']>, string> = {
  'last-minute':   'bg-flash-red text-ivory',
  'end-of-season': 'bg-finland-blue text-ivory',
  'summer':        'bg-flash-yellow text-ivory',
  'package':       'bg-vibe-pink text-ivory',
  'editor-pick':   'bg-ivory text-deep-night border border-line-2',
};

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

export default function OfferCard({ offer, size = 'md', showImage = true }: Props) {
  const lang = useLang();
  const card = COPY[lang].card;
  const heightClass =
    size === 'lg' ? 'h-72 md:h-[22rem]' :
    size === 'sm' ? 'h-44' :
    'h-60 md:h-64';

  // offers.ts on staattinen moduuli ilman kieltä — Worker-aktiviteettilinkin
  // language=-parametri liitetään vasta tässä (gygLocalizeHref ohittaa muut URLit).
  const href = gygLocalizeHref(offer.href, lang);

  const handleClick = () => {
    // GA4 reads the channel, not a brand: the go/hotels Worker picks Sembo for
    // fi and Trip.com elsewhere, so one 'lodging' key covers both.
    trackAffiliateClick(offer.partner, offer.id, href);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener"
      onClick={handleClick}
      className="group flex flex-col overflow-hidden rounded-lg bg-cream-2 border border-line hover:border-vibe-pink/40 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.75)] transition-all duration-500 hover:-translate-y-0.5 no-underline"
    >
      {/* Visual */}
      <div className={`relative ${heightClass} overflow-hidden bg-cream-2`}>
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
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
          </picture>
        )}

        {/* Subtle bottom fade for legibility on bright photos */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 via-black/0 to-transparent" />

        {/* Flag badge */}
        {offer.flag && (
          <span
            className={`absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase shadow-sm ${FLAG_STYLE[offer.flag]}`}
          >
            {offer.flag === 'last-minute' && <span className="w-1.5 h-1.5 rounded-full bg-ivory deal-pulse" />}
            {card.flags[offer.flag]}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-1.5 text-ink-mute text-[11px] uppercase tracking-[0.16em] mb-2">
          <MapPin className="w-3 h-3 shrink-0" />
          <Erotinrivi as="span" className="min-w-0" osat={erotinOsat(offer.location)} />
        </div>

        <h3 className="font-heading text-xl md:text-[1.4rem] font-medium text-ink leading-snug mb-2.5">
          <Erotinrivi as="span" osat={erotinOsat(offer.title)} />
        </h3>

        <p className="text-ink-soft text-[14px] leading-relaxed mb-5 flex-1">
          {offer.blurb}
        </p>

        <div className="flex items-end justify-between mt-auto pt-4 border-t border-line">
          <div className="flex flex-col">
            <span className="text-ink-mute text-[10px] uppercase tracking-[0.14em]">{card.livePrices}</span>
            <span className="text-ink text-[13px] font-semibold tracking-tight">
              {partnerLabel(offer.partner, lang)}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-vibe-pink text-[13px] font-bold tracking-[0.04em]">
            {card.seeDeals}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
