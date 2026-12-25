import type { Lang } from '../i18n/useLang';
import { DEPARTURES_KIELET } from './departuresKielet.ts';

/** Vapaat lähdöt ja majoitus paikkakunnittain (Hero 25.12.2026). `{…}` täytetään koodissa. */
export interface DeparturesCopy {
  /** Haun alla oleva lause. */
  heroLead: string;
  /** Listan johdanto, kun alennettuja paikkoja ei ole. */
  leadNoOffers: string;
  /** Listan johdanto, kun niitä on. */
  leadWithOffers: string;
  /** Listan johdanto, kun kävijä hakee vain majoitusta eikä alennettuja huoneita ole. */
  leadRooms: string;
  count: (total: number, discounted: number) => string;
  seats: (n: number) => string;
  seatsOpen: string;
  others: string;
  othersValue: (next: string, more: number) => string;
  adult: string;
  /** Hinnan perään, kun lähtö on tänään: varaussivulla voi olla saman päivän alennus. */
  orLess: string;
  /** {d} on hintojen tarkistuspäivä. */
  priceNote: string;
  /** Kun hinta ei ole varmasti sama varaussivulla. */
  priceAtBooking: string;
  minGroup: string;
  book: string;
  bookLabel: string;
  partner: string;
  readNote: string;
  more: (n: number) => string;
  nearestPlace: string;
  /** Ei valittua paikkaa: lähin päivä mistä tahansa. */
  nearestSoon: string;
  nearestAny: string;
  noneWeek: string;
  showNearest: string;
  showAllPlaces: string;
  searchTours: string;
  errorTitle: string;
  errorLead: string;
  staysTitle: string;
  staysLead: string;
  staysNote: string;
  staysCta: string;
  /** Retkien nimet tunnuksittain (shared/tanaan/retket.ts). */
  names: Record<string, string>;
}

const fi: DeparturesCopy = {
  heroLead: 'Retket, joihin mahtuu vielä tänään ja lähipäivinä. Saman päivän lähtö voi olla varaussivulla halvempi.',
  leadNoOffers: 'Retkien vapaat lähdöt seitsemän päivän ajalta. Alennetut paikat tulevat listan alkuun heti, kun yrittäjät ilmoittavat niitä.',
  leadWithOffers: 'Listan alussa ovat alennetut paikat ja niiden perässä retkien vapaat lähdöt normaalihintaan.',
  leadRooms: 'Alennetut huoneet tulevat tähän heti, kun majoittajat ilmoittavat niitä. Muut vapaat huoneet löydät varaussivulta paikkakunnan mukaan.',
  count: (n, d) => n === 1 && d === 1 ? '1 vaihtoehto, alennettu' : `${n === 1 ? '1 vaihtoehto' : `${n} vaihtoehtoa`}${d > 0 ? `, joista ${d} alennettu${d === 1 ? '' : 'a'}` : ''}`,
  seats: (n) => (n === 1 ? '1 paikka vapaana' : `${n} paikkaa vapaana`),
  seatsOpen: 'Tilaa on',
  others: 'Muut lähdöt',
  othersValue: (next, more) => (more > 0 ? `${next} ja\u00a0${more}\u00a0muuta` : next),
  adult: 'aikuinen',
  orLess: 'tai alle',
  priceNote: 'Hinta on normaalihinta, jonka tarkistimme varaussivulta {d}',
  priceAtBooking: 'Hinta näkyy varaussivulla',
  minGroup: 'Varaus vähintään {n} hengelle',
  book: 'Varaa paikka',
  bookLabel: 'Varaa paikka, {name}',
  partner: 'Varaus GetYourGuidessa, kumppanilinkki',
  readNote: 'Retkien vapaat paikat on luettu järjestäjien varauskalentereista klo {t}. Ajat ovat Suomen aikaa. Varaat ja maksat GetYourGuidessa. Siellä näet ennen maksua lopullisen hinnan, lapsen hinnan ja ikärajan sekä peruutusehdon.',
  more: (n) => `Näytä lisää (${n})`,
  nearestPlace: 'Seuraava vapaa lähtö valitussa paikassa on {when}.',
  nearestSoon: 'Seuraava vapaa lähtö on {when}, lähtöpaikka {place}.',
  nearestAny: 'Valitusta paikasta ei löytynyt vapaita lähtöjä seitsemän päivän ajalta. Seuraava vapaa lähtö on {when}, lähtöpaikka {place}.',
  noneWeek: 'Vapaita lähtöjä ei löytynyt seitsemän päivän ajalta.',
  showNearest: 'Näytä lähin päivä',
  showAllPlaces: 'Näytä kaikki paikat',
  searchTours: 'Hae muita retkiä',
  errorTitle: 'Vapaita lähtöjä ei saatu juuri nyt luettua',
  errorLead: 'Kokeile hetken päästä uudelleen tai hae retkiä varaussivulta.',
  staysTitle: 'Hae vapaa huone paikkakunnittain',
  staysLead: 'Haku avautuu valitsemillesi päiville.',
  staysNote: 'Hinta ja vapaat huoneet näkyvät varaussivulla.',
  staysCta: 'Katso majoitus',
  names: {
    '437502': 'Huskysafari päivällä', '654057': 'Huskyajelu 5 km Levillä', '1107156': 'Huskysafari 10 km, välipala ja nuotio', '1107170': 'Huskysafari, välipala ja nuotio',
    '1107191': 'Perheen huskyajelu 2,5 km', '673126': 'Huskysafari 5 km ja tilavierailu', '300556': 'Porotila ja rekiajelu', '1106609': 'Poroajelu, välipala ja satuhetki',
    '509765': 'Koko päivän moottorikelkkaretki erämaahan', '1107299': 'Kelkkasafari ja välipala nuotiolla, 4 tuntia', '1103626': 'Kelkkasafari ja välipala nuotiolla, 2 tuntia',
    '96006': 'Kelkkasafari Ylläksellä, koko päivä', '1120706': 'Revontulia etsimässä moottorikelkalla', '672280': 'Revontulien valokuvausretki Ylläksellä',
    '1134130': 'Revontulia lumikengillä', '97047': 'Lumikengillä vanhaan metsään', '195392': 'Pilkkiretki Rovaniemellä', '486232': 'Jääkellunta Rovaniemellä',
    '495459': 'Jääkarting Levillä', '349531': 'Korouoman kanjoni ja jääputoukset',
  },
};

const en: DeparturesCopy = {
  heroLead: 'Tours with places left today and in the next few days. A same-day departure can be cheaper on the booking page.',
  leadNoOffers: 'Tour departures with free places over the next seven days. Reduced places go to the top of the list as soon as operators post them.',
  leadWithOffers: 'Reduced places come first, followed by tour departures with free places at the normal price.',
  leadRooms: 'Reduced rooms appear here as soon as hosts post them. You can find other free rooms on the booking page by place.',
  count: (n, d) => n === 1 && d === 1 ? '1 option at a reduced price' : `${n === 1 ? '1 option' : `${n} options`}${d > 0 ? `, ${d} at a reduced price` : ''}`,
  seats: (n) => (n === 1 ? '1 place left' : `${n} places left`),
  seatsOpen: 'Places available',
  others: 'Other times',
  othersValue: (next, more) => (more > 0 ? `${next} and\u00a0${more}\u00a0more` : next),
  adult: 'adult',
  orLess: 'or less',
  priceNote: 'The price is the normal price, checked on the booking page on {d}.',
  priceAtBooking: 'Price is shown on the booking page',
  minGroup: 'Minimum booking {n} people',
  book: 'Book a place',
  bookLabel: 'Book a place, {name}',
  partner: 'Booked on GetYourGuide, affiliate link',
  readNote: 'Free places were read from the operators’ booking calendars at {t}. Times are Finnish time. You book and pay on GetYourGuide, which shows the final price, the child price and age limit, and the cancellation terms before you pay.',
  more: (n) => `Show more (${n})`,
  nearestPlace: 'The next departure with free places here is {when}.',
  nearestSoon: 'The next departure with free places is {when}, leaving from {place}.',
  nearestAny: 'No departures with free places were found here in the next seven days. The next one is {when}, leaving from {place}.',
  noneWeek: 'No departures with free places were found in the next seven days.',
  showNearest: 'Show the nearest day',
  showAllPlaces: 'Show all places',
  searchTours: 'Search other tours',
  errorTitle: 'Free departures could not be read just now',
  errorLead: 'Try again in a moment, or search for tours on the booking page.',
  staysTitle: 'Find a free room by place',
  staysLead: 'The search opens with the days you chose.',
  staysNote: 'Price and free rooms are shown on the booking page.',
  staysCta: 'See places to stay',
  names: {
    '437502': 'Daytime husky safari', '654057': '5 km husky ride in Levi', '1107156': '10 km husky safari with a snack by the fire', '1107170': 'Husky safari with a snack by the fire',
    '1107191': '2.5 km family husky ride', '673126': '5 km husky safari and farm visit', '300556': 'Reindeer farm and sleigh ride', '1106609': 'Reindeer ride, snack and story time',
    '509765': 'Full-day snowmobile trip into the wilderness', '1107299': 'Snowmobile safari with a campfire snack, 4 hours', '1103626': 'Snowmobile safari with a campfire snack, 2 hours',
    '96006': 'Full-day snowmobile safari in Ylläs', '1120706': 'Northern lights by snowmobile', '672280': 'Northern lights photo tour in Ylläs',
    '1134130': 'Northern lights on snowshoes', '97047': 'Snowshoeing in an old forest', '195392': 'Ice fishing in Rovaniemi', '486232': 'Ice floating in Rovaniemi',
    '495459': 'Ice karting in Levi', '349531': 'Korouoma canyon and frozen waterfalls',
  },
};

type Kieli = keyof typeof DEPARTURES_KIELET;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
/** Käännöstiedoston lauseet samaan muotoon kuin suomi ja englanti. Uudet lauseet, joita ei ole vielä käännetty, tulevat englannista. */
function kielesta(l: Kieli): DeparturesCopy {
  const { count_1, count_n, count_n_disc_1, count_n_disc_d, count_1_disc_1, seats_1, seats_n, othersValue, more, ...k } = DEPARTURES_KIELET[l];
  return {
    ...en, ...k, names: { ...en.names, ...k.names },
    count: (n, d) => (n === 1 ? (d === 1 ? count_1_disc_1 : count_1) : d === 0 ? fill(count_n, { n }) : d === 1 ? fill(count_n_disc_1, { n }) : fill(count_n_disc_d, { n, d })),
    seats: (n) => (n === 1 ? seats_1 : fill(seats_n, { n })),
    othersValue: (next, m) => (m > 0 ? fill(othersValue, { next, more: m }) : next),
    more: (n) => fill(more, { n }),
  };
}

export const DEPARTURES = {
  fi, en, ...(Object.fromEntries((Object.keys(DEPARTURES_KIELET) as Kieli[]).map((l) => [l, kielesta(l)])) as Record<Kieli, DeparturesCopy>),
} satisfies Record<Lang, DeparturesCopy>;
export const departuresCopy = (lang: Lang): DeparturesCopy => DEPARTURES[lang];
