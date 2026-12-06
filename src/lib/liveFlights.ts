/**
 * Cheapest Helsinki → Lapland fares from this site's own Pages Function (/api/live-flights, see
 * functions/api/live-flights.js). Shared by the live list on the sheet (components/LiveFlights.tsx)
 * and the front-page hero (components/heroToday/HeroToday.tsx), so both read one answer per page
 * view and link a fare the same way.
 *
 * Every fare opens through go.laplandvibes.com/go/aviasales with the fare's own search URL as
 * `dest`, so the click lands in D1 and the Worker writes the per-site marker. Nothing here is
 * authored by hand: a fare exists only when Travelpayouts has a real fare with a real date.
 */

export type Fare = { price: number; date: string; airline: string; airlineCode?: string; oneWay: boolean; book: string };
export type FlightRow = { code: string; city: string; cheapest: Fare | null; soon: Fare | null };
export type FlightsApi = { ts: number; soonDays: number; rows: FlightRow[] };

const REDIRECT = 'https://go.laplandvibes.com/go/aviasales';

let cache: FlightsApi | null = null;
let inflight: Promise<FlightsApi | null> | null = null;

/** One request per page view, whichever component asks first. Resolves null when the API fails. */
export function loadFares(): Promise<FlightsApi | null> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch('/api/live-flights')
      .then((r) => (r.ok ? (r.json() as Promise<FlightsApi>) : null))
      .then((d) => { if (d && Array.isArray(d.rows)) cache = d; return cache; })
      .catch(() => null);
  }
  return inflight;
}

/** The answer already in memory (another component loaded it), or null. */
export function cachedFares(): FlightsApi | null {
  return cache;
}

/** The fare's own Aviasales search through the redirect Worker. */
export function fareHref(book: string, sid: string): string {
  return `${REDIRECT}?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(book)}`;
}
