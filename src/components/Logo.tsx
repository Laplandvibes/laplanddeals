import type { CSSProperties } from 'react';

const WM_STYLE = { '--lv-wm-s': 8.389 } as CSSProperties;

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  invert?: boolean;
  nav?: boolean;
}

export default function Logo({ className = '', size = 'md', invert = false, nav = false }: LogoProps) {
  const sizeClass =
    size === 'lg' ? 'text-4xl md:text-5xl' :
    size === 'sm' ? 'text-xl md:text-2xl' :
    'text-xl md:text-2xl xl:text-3xl';

  void invert;

  return (
    <span
      translate="no"
      className={`notranslate leading-none ${sizeClass}${nav ? ' lv-wm' : ''} ${className}`}
      data-lv-sanamerkki={nav ? '' : undefined}
      style={nav ? WM_STYLE : undefined}
    >
      <img src="/brand/laplanddeals-tummalle.svg" alt="" width={1187} height={142} className="lv-merkki" draggable={false} />
      <span className="sr-only">#LAPLANDDEALS</span>
    </span>
  );
}
