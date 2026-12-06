/**
 * Car classes for the class guide on the front page and /cars (components/LiveCars.tsx).
 *
 * No prices and no dates (29.11.2026). The cards open the DiscoverCars page of the chosen
 * airport through go.laplandvibes.com/go/discovercars (Vesa: every car-rental button to
 * DiscoverCars), and DiscoverCars takes no dates in the address: the reader picks them there
 * and sees the cars and totals for those dates. The earlier list showed totals read from
 * EconomyBookings (data/ebOffers.ts, last read 26.9.2026); those belong to a partner the
 * buttons no longer reach, so nothing here may come from them.
 *
 * `model` names the kind of car a class means ("or similar"), not an offer: a rental desk
 * guarantees a class, never a model. The photo comes from data/carPhotos.ts. The models are
 * the ones the guide showed before the switch, so the photos and their credits stay the same.
 */

export type CarAirport = 'RVN' | 'KTT' | 'IVL';

export const CAR_AIRPORTS: CarAirport[] = ['RVN', 'KTT', 'IVL'];

/** Pick-up airport names (place names: the same in every language the site uses). */
export const CAR_AIRPORT_NAME: Record<CarAirport, string> = { RVN: 'Rovaniemi', KTT: 'Kittilä', IVL: 'Ivalo' };

/** Order = index into copy live.cars.classNames / uses. Also the CarSilhouette shape key. */
export const CAR_CLASS_KEYS = ['mini', 'economy', 'compact', 'midsize', 'estate', 'suv'] as const;

export interface CarClassExample {
  classIdx: number;
  model: string;
  seats: string;
}

/** One card per class, each with a typical model of the class. */
export const CAR_CLASS_EXAMPLES: CarClassExample[] = [
  { classIdx: 0, model: 'Kia Picanto', seats: '4' },
  { classIdx: 1, model: 'Volkswagen Polo', seats: '5' },
  { classIdx: 2, model: 'Volkswagen Golf', seats: '5' },
  { classIdx: 3, model: 'Volvo V40', seats: '5' },
  { classIdx: 4, model: 'Volkswagen Golf Station Wagon', seats: '5' },
  { classIdx: 5, model: 'Volkswagen T-Cross', seats: '5' },
];
