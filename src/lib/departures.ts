/**
 * Vapaat lähdöt listalle (Hero 25.12.2026). Tieto tulee osasta shared/tanaan, joka on sama tiedosto kuin laplandactivitiesissa ja
 * sovelluksessa. Rajat (luettu enintään 15 min sitten, lähtöön vähintään 90 min, 7 päivää) tulevat sen säännöistä, eivät täältä.
 *
 * Yksi kortti retkeä kohden: ensimmäinen lähtö, joka sopii valintoihin, ja tieto muista lähdöistä. Muuten sama retki ja sama kuva
 * toistuisivat listalla monta kertaa. Eri mittaisina myytävä retki (`sama`) on yksi kortti, kuten säännössä 7.
 */
import { TANAAN_RETKET, type Lahto, type TanaanPaikka, type TanaanRetki, type TanaanVastaus } from '../shared/tanaan/retket.ts';
import { RAJAT, hetki, paivatAlkaen, suomenPaiva } from '../shared/tanaan/saannot.ts';
import type { OfferFilter, WhenFilter } from './lastMinute.ts';

export const DEPARTURE_PLACES: Record<TanaanPaikka, string> = {
  rovaniemi: 'Rovaniemi', levi: 'Levi', yllas: 'Ylläs', ruka: 'Ruka', pyha: 'Pyhä',
};

/** Järjestäjät, samat kuin retkikaupassa (laplandactivities, data/kauppa.ts). */
const SAFARTICA = 'Safartica';
const WILD = 'Wild About Lapland';
const LAMMINTUPA = 'Lammintupa';
export const ORGANISERS: Record<string, string> = {
  '300556': 'Arctic Circle Snowmobile Park', '437502': SAFARTICA, '195392': WILD, '349531': WILD, '509765': WILD, '486232': 'Nordic Adventures',
  '1120706': 'Arctic GM', '654057': 'Keo Wilderness', '495459': 'Ice Karting Levi', '672280': SAFARTICA, '96006': SAFARTICA, '97047': SAFARTICA,
  '1107156': LAMMINTUPA, '1107170': LAMMINTUPA, '1107191': LAMMINTUPA, '1106609': LAMMINTUPA, '1103626': LAMMINTUPA, '1107299': LAMMINTUPA,
  '673126': 'Kairankutsu', '1134130': 'Ruka Adventures',
};

/**
 * Aikuisen hinta GetYourGuidessa, katsottu `GYG_CHECKED`. Varausnappi vie sinne, ja osalla retkistä hinta on siellä eri kuin järjestäjän
 * omassa kalenterissa (esimerkiksi jääkarting 95 ja 115 euroa, huskysafari päivästä riippuen 189 tai 209). Kortissa on hinta vain,
 * kun luvut ovat samat ja tarkistus on enintään viikon vanha. Retki, jota ei ole täällä, sanoo että hinta näkyy varaussivulla.
 */
export const GYG_CHECKED = '2026-12-25';
export const GYG_ADULT: Record<string, number> = {
  '300556': 87, '195392': 89, '349531': 145, '672280': 119, '97047': 89, '96006': 259, '486232': 119, '509765': 255,
};
export const shownPrice = (l: Lahto, now: number): number | null =>
  GYG_ADULT[l.id] === l.aikuinen && now - Date.parse(GYG_CHECKED) < 8 * 86_400_000 ? l.aikuinen : null;

export interface Departure {
  retki: TanaanRetki;
  lahto: Lahto;
  dest: string;
  /** Alkaa, millisekunteina. */
  start: number;
  /** 0 = tänään, 1 = huomenna. */
  day: number;
}
export interface DepartureCard extends Departure {
  /** Saman retken seuraavat lähdöt samoilla valinnoilla, aikajärjestyksessä. */
  others: Departure[];
}
export interface Nearest extends Departure {
  /** place = valitusta paikasta toisena päivänä, any = mistä tahansa. */
  scope: 'place' | 'any';
  when: WhenFilter;
}
export interface DepartureResult {
  /** Väärä, kun kalentereita ei ole luettu tai luku on liian vanha. Silloin mitään lukua ei näytetä. */
  fresh: boolean;
  cards: DepartureCard[];
  /** Lähin vapaa lähtö, kun omilla valinnoilla ei löydy yhtään. */
  nearest: Nearest | null;
}

/** Kaikki lähdöt, jotka saa näyttää vapaana hetkellä `now`, aikaisin ensin. */
export function openDepartures(v: TanaanVastaus | null, now: number): Departure[] {
  if (!v || !(now - Date.parse(v.luettu) <= RAJAT.luettuMin * 60_000)) return [];
  const paivat = paivatAlkaen(suomenPaiva(new Date(now)), RAJAT.paivia);
  return v.lahdot.flatMap((lahto): Departure[] => {
    const retki = TANAAN_RETKET.find((r) => r.id === lahto.id);
    const day = paivat.indexOf(lahto.pv);
    if (!retki || day < 0 || lahto.paikkoja === 0 || !(lahto.aikuinen > 0)) return [];
    const start = hetki(lahto.pv, lahto.klo);
    return start - now < RAJAT.ehtiiMin * 60_000 ? [] : [{ retki, lahto, dest: DEPARTURE_PLACES[retki.paikka], start, day }];
  }).sort((a, b) => a.start - b.start || a.lahto.aikuinen - b.lahto.aikuinen);
}

const onDay = (d: Departure, when: WhenFilter): boolean => when === 'today' ? d.day === 0 : when === 'tomorrow' ? d.day === 1 : true;
const norm = (s: string) => s.trim().toLowerCase();

export function selectDepartures(v: TanaanVastaus | null, filter: OfferFilter, now: number): DepartureResult {
  const fresh = v !== null && now - Date.parse(v.luettu) <= RAJAT.luettuMin * 60_000;
  if (!fresh || filter.kind === 'room') return { fresh, cards: [], nearest: null };
  const all = openDepartures(v, now);
  const inPlace = all.filter((d) => !norm(filter.dest) || norm(d.dest) === norm(filter.dest));
  const cards = new Map<string, DepartureCard>();
  for (const d of inPlace.filter((x) => onDay(x, filter.when))) {
    const key = d.retki.sama ?? d.retki.id;
    const card = cards.get(key);
    if (!card) cards.set(key, { ...d, others: [] });
    // Eri mittaisella retkellä on eri hinta, joten sen lähtöä ei lasketa tämän kortin muihin lähtöihin.
    else if (card.retki.id === d.retki.id) card.others.push(d);
  }
  if (cards.size > 0) return { fresh, cards: [...cards.values()], nearest: null };
  const near = inPlace[0] ?? all[0];
  return {
    fresh, cards: [],
    nearest: near ? { ...near, scope: inPlace[0] ? 'place' : 'any', when: near.day === 0 ? 'today' : near.day === 1 ? 'tomorrow' : 'week' } : null,
  };
}
