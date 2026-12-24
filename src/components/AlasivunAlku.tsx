import type { ReactNode } from 'react';
import { HEROES, type HeroKey } from '../data/offerPhotos';
import { offers } from '../data/offers';
import { useLang } from '../i18n/useLang';

interface Props {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  hero?: HeroKey;
  children?: ReactNode;
}

/**
 * Alasivujen yhteinen vaalea yläosa (uusi ilme 25.12.2026, malli laplandgifts & laplandwork).
 * Sama 1472 px säiliö kuin yläpalkissa, otsikko ja johdanto vasemmalla, valokuva oikealla ilman tekstiä päällä.
 */
export default function AlasivunAlku({ eyebrow, title, description, hero, children }: Props) {
  const lang = useLang();
  const h = hero ? HEROES[hero] : null;
  const alt = h ? (offers(lang).find((o) => o.id === h.photo)?.title ?? '') : '';
  const srcset = (ext: string) => (h ? h.widths.map((w) => `/images/hero-${hero}-${w}.${ext} ${w}w`).join(', ') : '');
  const mid = h ? (h.widths.includes(1920) ? 1920 : h.widths[h.widths.length - 1]) : 1920;

  return (
    <header className={`asa${h ? ' asa--kuva' : ''}`}>
      <div className="asa-sisus">
        <div className="asa-teksti">
          {eyebrow && <p className="asa-yla">{eyebrow}</p>}
          <h1>{title}</h1>
          {description && <p className="asa-johdanto">{description}</p>}
          {children && <div className="asa-toiminnot">{children}</div>}
        </div>
        {h && hero && (
          <div className="asa-kuva">
            <picture>
              <source type="image/avif" srcSet={srcset('avif')} sizes="(min-width: 1024px) 680px, 100vw" />
              <source type="image/webp" srcSet={srcset('webp')} sizes="(min-width: 1024px) 680px, 100vw" />
              <img
                src={`/images/hero-${hero}-${mid}.webp`}
                alt={alt}
                width={1600}
                height={1000}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{ objectPosition: h.pos ?? '50% 45%' }}
              />
            </picture>
          </div>
        )}
      </div>
    </header>
  );
}
