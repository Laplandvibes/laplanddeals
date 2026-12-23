import type { CSSProperties } from 'react';

// Uusi logo (Vesa 20.12.2026): kuva public/brand, virallinen kopio kansiosta Shared/brandi. Leveys / korkeus; koko ja keskilinja: index.css LV-LOGO.
const WM_STYLE = { '--lv-wm-s': 8.389 } as CSSProperties;

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Use ivory text when placed over a dark gradient (e.g. Hero overlay). */
  invert?: boolean;
  /** Navin sanamerkki: koko puhelin- ja tablettinavissa vapaan tilan mukaan (index.css LV-NAV-SANAMERKKI). */
  nav?: boolean;
}

/**
 * #LaplandDeals wordmark — LV brand signature (`#` accent in vibe-pink)
 * adapted to the cream luxury variant. Same Playfair italic-light + roman
 * semibold pairing as the hero h1 so header → hero share one signature.
 */
export default function Logo({ className = '', size = 'md', invert = false, nav = false }: LogoProps) {
  const sizeClass =
    size === 'lg' ? 'text-4xl md:text-5xl' :
    size === 'sm' ? 'text-xl md:text-2xl' :
    // Navin koko: työpöydällä verkoston 30 px (alle 1280 px:n koko tulee index.css:n LV-NAV-SANAMERKKI-lohkosta).
    'text-xl md:text-2xl xl:text-3xl';

  void invert;

  // Standard #LAPLAND{BRAND} ecosystem signature (Bebas, # + brand word in
  // vibe-pink, LAPLAND in snow/ink) — a brand constant shared across every LV
  // site, regardless of each site's own body typography variant.
  return (
    <span translate="no"
      className={`notranslate leading-none ${sizeClass}${nav ? ' lv-wm' : ''} ${className}`}
      data-lv-sanamerkki={nav ? '' : undefined}
      style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.025em', ...(nav ? WM_STYLE : {}) }}
    >
      {/* Virallinen logo kuvana, aina yhdellä rivillä (Vesa 20.12.2026). Teksti ruudunlukijalle ja hakukoneelle. */}
      <img src="/brand/laplanddeals-tummalle.svg" alt="" width={1187} height={142} className="lv-merkki" draggable={false} />
      <span className="sr-only">#LAPLANDDEALS</span>
    </span>
  );
}
