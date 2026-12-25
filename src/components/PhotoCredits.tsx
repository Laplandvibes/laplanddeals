import { OFFER_PHOTOS } from '../data/offerPhotos';
import { useLang } from '../i18n/useLang';
import { DEALS_UI } from '../locales/dealsUi';
import { licenseLabel } from '../lib/licenseLabel';
import { COPY } from '../locales/copy';
import type { ExtraCredit } from '../lib/boardCredits';

export type PhotoCreditItem = { key: string; label: string };

export default function PhotoCredits({ items, extra = [], className = '' }: { items: PhotoCreditItem[]; extra?: ExtraCredit[]; className?: string }) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const cropped = COPY[lang].live.tonight.cropped;
  const seen = new Set<string>();
  const rows: { key: string; label: string; author: string; license: string; licenseUrl: string; fileUrl: string; cropped: boolean }[] = [];

  for (const it of items) {
    if (seen.has(it.key)) continue;
    seen.add(it.key);
    const p = OFFER_PHOTOS[it.key];
    if (!p) continue;
    rows.push({
      key: it.key,
      label: it.label.replace(/\s*·\s*/g, ', '),
      author: p.author,
      license: p.license,
      licenseUrl: p.licenseUrl,
      fileUrl: p.fileUrl,
      cropped: !!p.cropped,
    });
  }

  for (const e of extra) {
    if (seen.has(e.key)) continue;
    seen.add(e.key);
    rows.push(e);
  }

  if (!rows.length) return null;

  return (
    <div className={`ld-loppu ${className}`} data-photo-credits>
      <div className="ev-sisus">
        <details className="ld-tekijat">
          <summary>{ui.creditsSummary(rows.length)}</summary>
          <div className="ld-tekijat-lista">
            {rows.map((row, idx) => (
              <span key={row.key}>
                {idx > 0 && ', '}
                <a href={row.fileUrl} target="_blank" rel="noopener">{row.label}</a>
                {` (${row.author}, `}
                <a href={row.licenseUrl} target="_blank" rel="license noopener">{licenseLabel(row.license, lang)}</a>
                {row.cropped ? `, ${cropped}` : ''}
                {')'}
              </span>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
