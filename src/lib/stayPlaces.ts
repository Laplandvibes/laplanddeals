import { TONIGHT_PHOTOS, type TonightPhoto } from '../data/tonightPhotos';

export interface StayPlace { name: string; search: string; photo: TonightPhoto | null }

const PLACES: StayPlace[] = ([
  ['Rovaniemi', 'rovaniemi'], ['Levi', 'levi'], ['Ylläs', 'yllas'], ['Saariselkä', 'saariselka'], ['Ruka', 'ruka'], ['Inari', 'inari'],
] as const).map(([name, key]) => ({ name, search: name, photo: TONIGHT_PHOTOS[key] }));

/** Kuusi paikkakuntaa, tai vain valittu. Paikka, josta ei ole kuvaa, näkyy ilman kuvaa. */
export function stayPlaces(dest: string): StayPlace[] {
  if (!dest) return PLACES;
  const own = PLACES.find((p) => p.name.toLowerCase() === dest.trim().toLowerCase());
  return [own ?? { name: dest, search: dest === 'Pyhä' ? 'Pyhätunturi' : dest, photo: null }];
}
