/**
 * "A bed tonight": the resorts whose hotel search is pinned to TONIGHT, and tonight's dates in the
 * visitor's local time. Shared by the sheet's town buttons (components/TonightStrip.tsx) and the
 * front-page hero (components/heroToday/HeroToday.tsx).
 *
 * The Worker's hotels route forwards `checkin` and `checkout` to both lodging partners (Sembo and
 * Trip.com), so a "tonight" link costs one parameter to keep its promise (measured 2026-09-10).
 * Order = index into copy live.tonight.places.
 */
export const TONIGHT_PLACES: { key: string; q: string }[] = [
  { key: 'levi', q: 'Levi, Kittilä, Finland' },
  { key: 'rovaniemi', q: 'Rovaniemi, Finland' },
  { key: 'saariselka', q: 'Saariselkä, Finland' },
  { key: 'yllas', q: 'Ylläs, Kolari, Finland' },
  { key: 'ruka', q: 'Ruka, Kuusamo, Finland' },
  { key: 'inari', q: 'Inari, Finland' },
];

/** YYYY-MM-DD of a local date (not UTC: at 01.00 in Finland the UTC date is still yesterday). */
export function localIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Tonight's check-in and tomorrow's check-out in the visitor's own time zone. */
export function tonightStay(now = new Date()): { checkin: string; checkout: string; tonight: Date; tomorrow: Date } {
  const next = new Date(now);
  next.setDate(now.getDate() + 1);
  return { checkin: localIso(now), checkout: localIso(next), tonight: now, tomorrow: next };
}
