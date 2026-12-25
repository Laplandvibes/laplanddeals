import { DEPARTURE_PHOTOS } from '../data/departurePhotos';
import { departuresCopy } from '../locales/departures';
import type { Lang } from '../i18n/useLang';
import type { DepartureCard } from './departures';
import type { OfferFilter } from './lastMinute';
import { stayPlaces } from './stayPlaces';

export interface ExtraCredit { key: string; label: string; author: string; license: string; licenseUrl: string; fileUrl: string; cropped: boolean }

/** Listan kuvien tekijät sivun lopun luetteloon: samat kortit, jotka lista näyttää. */
export function boardCredits(lang: Lang, cards: readonly DepartureCard[], filter: OfferFilter): ExtraCredit[] {
  const names = departuresCopy(lang).names;
  const rows = cards.map(({ retki }): ExtraCredit => {
    const p = DEPARTURE_PHOTOS[retki.id];
    return { key: p.src, label: names[retki.id], author: p.author, license: p.license, licenseUrl: p.licenseUrl, fileUrl: p.fileUrl, cropped: !!p.cropped };
  });
  if (filter.kind === 'tour') return rows;
  return [...rows, ...stayPlaces(filter.dest).flatMap(({ name, photo: p }): ExtraCredit[] => (p ? [{ key: p.src, label: name, author: p.author, license: p.license, licenseUrl: p.licenseUrl, fileUrl: p.fileUrl, cropped: p.croppedNote }] : []))];
}
