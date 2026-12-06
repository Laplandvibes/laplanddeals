// Multilingual copy bundle for laplanddeals.com, EN · FI · DE · JA · ES · PT-BR · ZH-CN · KO · FR · IT · NL
// Brand voice rules (CLAUDE.md):
//   - No invented stats, no fake countdowns, no "" / "the editors"
//   - EN: editorial / honest curation
//   - FI: "kirjoitettu Suomesta", "toimituksen poiminta", "käsin valittu", "lähteet näkyvillä"
//   - DE: Siezen (formal Sie), deals vocabulary: Angebot, Rabatt, Last-Minute,
//         Frühbucher, Sparen, €/Nacht

export type SectionCopy = {
  nav: {
    hotels: string;
    activities: string;
    flights: string;
    cars: string;
    packages: string;
    summer: string;
    tonightsCta: string;
  };
  hero: {
    eyebrow: string;
    h1Line1Italic: string;
    h1Line1Bold: string;
    h1Line2: string;
    lead: string;
    primary: string;
    secondary: string;
    /**
     * Seasonal hero overrides. The base `eyebrow` / `lead` / `secondary` above
     * are the WINTER variant (shown Oct–Apr, matching the `home-hero` winter
     * image). When isSummerSeason() is true (May–Sep, the `home-hero-summer`
     * image), Hero.tsx swaps in these summer strings. Keeps the season term in
     * the copy aligned with the season shown in the photo.
     */
    eyebrowSummer?: string;
    leadSummer?: string;
    secondarySummer?: string;
    /** Secondary-CTA target: '/activities' in winter (aurora/husky), '/summer' in summer. */
    secondaryTo?: string;
    secondaryToSummer?: string;
  };
  /**
   * Front-page hero "what does a Lapland trip cost today?" (components/heroToday, 7.12.2026).
   * fi and en written first, the other ten languages by native writers on 7.12.2026. Kept optional so a
   * new language can ship before its copy: without it the hero keeps the old h1 and lead and takes its
   * list and card words from strings the site already has in that language (sheet kicker, live list, nav).
   * `{n}` cabin count, `{partner}` lodging partner's name.
   */
  heroToday?: {
    /** The reader's question, the large line of the h1 (the old h1 stays as the small line above it). */
    title: string;
    /** Under the headline from 640 px. Tablet gate: ≤ ~105 characters (CJK ~48). */
    lead: string;
    /** aria-label of the category list. */
    listLabel: string;
    /** Category names in the list. */
    flight: string;
    cabin: string;
    tonight: string;
    car: string;
    /** Datum of the cabin row: cabins in the feed. */
    cabinCount: string;
    /** Credit prefix of the card photo ("Kuva", one photo). */
    photo: string;
    /** Alt text of the winter hero photograph (Myllykoski, Kuusamo). */
    photoAlt: string;
    /** The cheapest fare that departs within the next 14 days (a text link under the card). */
    soonFare: string;
    /** Tonight's card: the stay, where the price is, the button. */
    tonightStay: string;
    tonightPrice: string;
    tonightCta: string;
    /** Car card: what the button opens. */
    carPickup: string;
    /** Heading of the text links under the card. */
    others: string;
    /** No category has data: one sentence and one button to the partner's own list. */
    empty: string;
    emptyCta: string;
  };
  /** Live sections (2026-09-10). {time}/{date}/{from}/{to} are runtime placeholders. */
  live: {
    flights: { eyebrow: string; title: string; lead: string; soon: string; anyDate: string; oneWay: string; roundTrip: string; from: string; checked: string; all: string };
    cabins: { eyebrow: string; title: string; lead: string; weekFrom: string; guests: string; lastMinute: string; lastMinuteLead: string; view: string; updated: string; perWeek: string; bedrooms: string; starsLabel: string;
      /** No verified price since 26.9.2026: "price on Lomarengas" in the price cell + size sort. */
      priceAt: string; sortSmall: string; sortLarge: string; colSmall: string; colLarge: string };
    /** Car class guide (LiveCars): no prices, the cards open DiscoverCars (29.11.2026). */
    cars: { titleGuide: string; lead: string; priceAt: string; uses: string[]; orSimilar: string; classNames: string[]; airport: string; seats: string };
    activities: { eyebrow: string; title: string; lead: string; browse: string };
    /** Readers' most-viewed GYG tours (26.9.2026). `{date}` read date, `{days}` window. Say "viewed", never "booked". */
    topViewed: { eyebrow: string; title: string; lead: string };
    /** places: Levi, Rovaniemi, Saariselkä, Ylläs, Ruka, Inari — CJK locales transliterate. */
    tonight: { eyebrow: string; title: string; lead: string; places: string[];
      /** Credit note for a photo cropped at source (CC BY asks changes to be indicated). */
      cropped: string };
    /** The paper sheet that carries every live section (11.9.2026, ported from hoteldeals). */
    sheet: { kicker: string; h2: string; lead: string; note: string };
    /** Shared list frame: sort toggle labels, wide-screen column titles, buttons. */
    list: { sortBy: string; sortPrice: string; sortDate: string; sortStars: string; colCheapest: string; colSoonest: string; colBestStars: string; showAll: string; openFare: string; openSearch: string; seenAt: string; photoCredit: string; empty: string };
    /** Fare calendar on the kelo panel. `{d}` read time, `{p}` price.
     *  `single`: a month with one cached fare, listed instead of drawn — `{m}` month and year, `{d}` day, `{p}` price. */
    chart: { h2: string; lead: string; cheapest: string; priciest: string; empty: string; note: string; airport: string; single: string };
  };
  sections: {
    pickEyebrow: string;
    pickTitle: string;
    pickLead: string;
    pickCta: string;

    categoriesEyebrow: string;
    categoriesTitle: string;

    lastMinEyebrow: string;
    lastMinTitle: string;
    lastMinLead: string;

    summerEyebrow: string;
    summerTitle: string;
    summerLead: string;
    summerCta: string;

    everythingEyebrow: string;
    everythingTitle: string;
  };
  tiles: { label: string; hint: string }[];
  card: {
    livePrices: string;
    seeDeals: string;
    browse: string;
    flags: {
      'last-minute': string;
      'end-of-season': string;
      summer: string;
      package: string;
      'editor-pick': string;
    };
  };
  trust: { title: string; body: string }[];
  newsletter: {
    kicker: string;
    titleItalic: string;
    titleRest: string;
    lead: string;
    benefits: { title: string; body: string }[];
    placeholder: string;
    cta: string;
    sending: string;
    okTitle: string;
    okBody: string;
    fineprint: string;
    error: string;
  };
  hotelsPage: {
    eyebrow: string;
    h1Italic: string;
    h1: string;
    sub: string;
    seoTitle: string;
    seoDesc: string;
    bottomTitle: string;
    bottomLead: string;
    bottomCta: string;
  };
  activitiesPage: {
    eyebrow: string;
    h1Italic: string;
    h1: string;
    sub: string;
    seoTitle: string;
    seoDesc: string;
    bottomTitle: string;
    bottomLead: string;
    bottomCta: string;
  };
  flightsPage: {
    introTitle: string
    introP1: string
    introP2: string
    eyebrow: string;
    h1Italic: string;
    h1: string;
    sub: string;
    seoTitle: string;
    seoDesc: string;
    bottomTitle: string;
    bottomLead: string;
    bottomCta: string;
  };
  carsPage: {
    introTitle: string
    introP1: string
    introP2: string
    eyebrow: string;
    h1Italic: string;
    h1: string;
    sub: string;
    seoTitle: string;
    seoDesc: string;
    bottomTitle: string;
    bottomLead: string;
    bottomCta: string;
  };
  packagesPage: {
    introTitle: string
    introP1: string
    introP2: string
    eyebrow: string;
    h1Italic: string;
    h1: string;
    sub: string;
    seoTitle: string;
    seoDesc: string;
    curatedTitle: string;
    pairTitle: string;
    pairLead: string;
  };
  summerPage: {
    introTitle: string
    introP1: string
    introP2: string
    eyebrow: string;
    h1Italic: string;
    h1: string;
    sub: string;
    seoTitle: string;
    seoDesc: string;
    offersTitle: string;
    offersFallback: string;
    reasonsTitle: string;
    reasons: { title: string; body: string }[];
    cta: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { q: string; a: string }[];
  };
  related: {
    eyebrow: string;
    title: string;
    lead: string;
    /** Keyword anchor text per sibling site. Order: hotelDeals, activities, tours. */
    links: { anchor: string; blurb: string }[];
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// ENGLISH
// ─────────────────────────────────────────────────────────────────────────────
