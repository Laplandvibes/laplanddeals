/**
 * Car hire: every car-rental link of the site is built here (Vesa 29.11.2026: "vaihda samalla
 * discovercar joka paikkaa"). The link goes through the redirect Worker,
 * go.laplandvibes.com/go/discovercars, which sends the click through Travelpayouts' tracked
 * DiscoverCars link. EconomyBookings (/go/cars) stays only on social posts.
 *
 * `pickup_location` (IATA) is always sent: the Worker logs it and falls back to it. For every page
 * language but English, `dest` carries DiscoverCars' own airport page in that language, which the
 * Worker passes through the tracked link (measured live 29.11.2026: HTTP 200, right <html lang>).
 * Same mapping as laplandvibes-app-new/src/data/carRentalCompare.ts `discoverCarsUrl()`.
 *
 * DiscoverCars takes no dates, return place or language parameter in the address, so none are
 * sent and no copy may promise pre-filled dates: the reader picks the dates on its page.
 */

const GO = 'https://go.laplandvibes.com/go/discovercars';

/** DiscoverCars' language prefixes by site language: Swedish is /se/ (/sv/ answers 500), Brazilian
 *  Portuguese /br/, Chinese /zh/. English has no prefix, so it gets no `dest`. */
const DC_PREFIX: Record<string, string> = {
  fi: 'fi', sv: 'se', de: 'de', fr: 'fr', es: 'es', it: 'it', nl: 'nl',
  ja: 'ja', ko: 'ko', 'zh-CN': 'zh', 'pt-BR': 'br',
};

/** DiscoverCars city slug of each pick-up code the Worker accepts. */
const DC_CITY: Record<string, string> = {
  RVN: 'rovaniemi', KTT: 'kittila', IVL: 'ivalo', KEM: 'kemi', KAO: 'kuusamo', HEL: 'helsinki',
  OUL: 'oulu', TMP: 'tampere', TKU: 'turku', KUO: 'kuopio', VAA: 'vaasa', KOK: 'kokkola', POR: 'pori',
};

/** Codes DiscoverCars has no page for, sent to the nearest airport it has (ENF: Kittilä). */
const NEAREST: Record<string, string> = { ENF: 'KTT' };

export function discoverCarsUrl(iata: string, lang: string, sid: string): string {
  const raw = (iata || 'RVN').toUpperCase();
  const code = DC_CITY[raw] ? raw : NEAREST[raw] ?? 'RVN';
  const base = `${GO}?sid=${encodeURIComponent(sid)}&pickup_location=${code}`;
  const prefix = DC_PREFIX[lang];
  if (!prefix) return base;
  const dest = `https://www.discovercars.com/${prefix}/finland/${DC_CITY[code]}/${code.toLowerCase()}`;
  return `${base}&dest=${encodeURIComponent(dest)}`;
}
