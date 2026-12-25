import type { SectionCopy } from './types'

const en: SectionCopy = {
  nav: {
    hotels: 'Hotels',
    activities: 'Activities',
    flights: 'Flights',
    cars: 'Cars',
    packages: 'Packages',
    summer: 'Summer',
    tonightsCta: "Tonight's deals",
  },
  hero: {
    eyebrow: 'Last minute · Cheap deals · Aurora season',
    h1Line1Italic: 'Cheap last-minute',
    h1Line1Bold: '',
    h1Line2: 'deals in Lapland.',
    lead:
      "Freed-up hotel nights, unfilled husky and snowmobile seats, cheap packages and open cabins, all in one place. One click takes you straight to the partner's current price.",
    primary: "Tonight's hotel deals",
    secondary: 'Cheap aurora tours',
    eyebrowSummer: 'Last minute · Cheap deals · Midnight sun',
    leadSummer:
      "The cheapest season of the year: midnight-sun cabins under winter rates, open activity seats, flights to Rovaniemi and summer car hire. One click takes you straight to the partner's current price.",
    secondarySummer: 'Midnight-sun deals',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'What does a Lapland trip cost today?',
    lead: "A flight, a cabin, a bed for tonight and a car at the airport: pick one to see today's figure.",
    listLabel: 'Parts of a Lapland trip today',
    flight: 'Flight to Rovaniemi',
    cabin: 'Cabin',
    tonight: 'Hotel tonight',
    car: 'Rental car',
    cabinCount: '{n} cabins',
    photo: 'Photo',
    photoAlt: 'Snowy banks of the Myllykoski rapids and the old mill in Kuusamo',
    soonFare: 'Departing within 14 days',
    tonightStay: 'Check in today, check out tomorrow',
    tonightPrice: 'Free rooms and prices: {partner}',
    tonightCta: "See tonight's prices",
    carPickup: 'Pick-up at the airport. You choose the dates on DiscoverCars, which shows the free cars and their prices.',
    others: 'Other options',
    empty: "Today's prices could not be read just now.",
    emptyCta: 'Lapland hotels on the partner site',
  },
  sections: {
    pickEyebrow: "Editor's picks",
    pickTitle: 'Quietly curated for the season ahead.',
    pickLead:
      "Places worth sending a friend to.",
    pickCta: 'All hotels',

    categoriesEyebrow: 'Browse by category',
    categoriesTitle: 'Find your kind of Lapland deal.',

    lastMinEyebrow: 'Last-minute window',
    lastMinTitle: 'Going within the next two weeks?',
    lastMinLead:
      'Cabin nights, husky slots and aurora hunts that often have last-minute openings. Live partner availability, refreshed on every click.',

    summerEyebrow: 'Midnight sun · Jun 6 – Jul 7',
    summerTitle: 'Summer in Lapland is the secret deal.',
    summerLead:
      '32 days the sun never sets. Lakeside cabins at a fraction of December rates. Hiking peaks in late August, clean air, no mosquitoes, ruska gold.',
    summerCta: 'Browse summer',

    everythingEyebrow: 'Everything',
    everythingTitle: "Today's catalogue.",
  },
  tiles: [
    { label: 'Hotels & Cabins', hint: 'Glass igloos · Slope-side · Wilderness lodges' },
    { label: 'Activities', hint: 'Husky · Aurora · Snowmobile · Reindeer' },
    { label: 'Flights', hint: 'Helsinki to Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Car Hire', hint: '4WD · Studded tyres · Airport pickup' },
    { label: 'Packages', hint: 'Aurora week · Family breaks · Weekend escapes' },
    { label: 'Summer', hint: 'Midnight sun · Hiking · Lakeside cabins' },
  ],
  card: {
    livePrices: 'Book on',
    seeDeals: 'See deals',
    browse: 'Browse',
    flags: {
      'last-minute': 'Last-minute',
      'end-of-season': 'End of season',
      summer: 'Midnight sun',
      package: 'Multi-day',
      'editor-pick': "Editor's pick",
    },
  },
  trust: [
    {
      title: 'No made-up discounts',
      body: 'You see the price on the partner\'s own site.',
    },
    {
      title: 'Made in Finland',
      body: 'We write the texts in Finland. The sources are shown.',
    },
    {
      title: 'Part of #LaplandVibes',
      body: 'More than 25 sites about Lapland.',
    },
  ],
  newsletter: {
    kicker: 'The #LaplandVibes newsletter',
    titleItalic: 'Hear about',
    titleRest: 'new listings.',
    lead:
      "We tell you when cabins and rooms are cheaper. We write when there is news.",
    benefits: [
      {
        title: 'Real partner prices',
        body: 'Live rates pulled the moment you click. No invented percentages.',
      },
      {
        title: 'Last-minute drops',
        body: 'Cabin nights below floor, ski-week fills, off-peak husky slots.',
      },
      {
        title: 'Summer & midnight sun',
        body: 'The 32-day window from June 6, different season, different listings.',
      },
      {
        title: 'Only when it matters',
        body: 'A roundup when there are new listings, not a torrent. Unsubscribe link on every send.',
      },
    ],
    placeholder: 'Your email address',
    cta: 'Join the list',
    sending: 'Sending…',
    okTitle: 'Now confirm your subscription.',
    okBody: 'We sent you an email. Open it and click the link.',
    fineprint: 'You can unsubscribe at any time.',
    error: 'Could not subscribe right now. Please try again in a moment.',
  },
  hotelsPage: {
    eyebrow: 'Hotels & Cabins',
    h1Italic: 'Lapland hotels',
    h1: 'live prices, tonight.',
    sub:
      "Glass igloos under the aurora belt, slope-side properties on Levi, wilderness lodges in Ylläs, family hotels in Rovaniemi. Compare tonight's live rates.",
    seoTitle: "Last Minute Rooms and Cabins in Lapland",
    seoDesc:
      "Hotels and cabin owners in Finnish Lapland post their free nights here when a booking is cancelled or a night stays empty. You book directly with them.",
    bottomTitle: "Don't see your destination?",
    bottomLead: 'Search Lapland towns directly on Sembo or Trip.com.',
    bottomCta: 'Browse all Lapland hotels →',
  },
  activitiesPage: {
    eyebrow: 'Activities',
    h1Italic: 'Lapland activities',
    h1: 'real-time availability.',
    sub:
      'Husky safaris, aurora hunts, snowmobile expeditions, reindeer-farm visits, ice fishing. Live availability on GetYourGuide, no fake timers, no invented percentages.',
    seoTitle: "Last Minute Lapland Tours With Places Left",
    seoDesc:
      "Open places on tours in Finnish Lapland. You see the departure time, duration and price before you book. Departures come from the operators' calendars.",
    bottomTitle: 'Browse the full Lapland catalogue',
    bottomLead: '900+ tours, day trips and multi-day adventures on GetYourGuide.',
    bottomCta: 'All Lapland activities →',
  },
  flightsPage: {
    introTitle: 'Which airport should you fly to?',
    introP1: 'Choose the airport by where you stay. Fly to Rovaniemi if you stay in the city. Kittilä is closest to Levi and Ylläs, Ivalo to Saariselkä and Inari, and Kuusamo to Ruka.',
    introP2: 'A cheap flight to the wrong airport can mean a two-hour drive. Check the distance to your hotel before you buy a ticket.',
    eyebrow: 'Flights',
    h1Italic: 'Flights to Lapland',
    h1: 'live Trip.com fares.',
    sub:
      'Choose an airport to see flights from Helsinki and prices on Trip.com.',
    seoTitle: 'Flights to Lapland, Live Trip.com Deals on Helsinki Routes',
    seoDesc:
      'Live Trip.com flight prices: Helsinki to Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) and Kemi. Direct Finnair and Norwegian fares, pre-filled, ready to book.',
    bottomTitle: 'Travelling from outside Finland?',
    bottomLead: 'Search for a flight from your own city on Trip.com.',
    bottomCta: 'Open Trip.com flight search →',
  },
  carsPage: {
    introTitle: 'What kind of car do you need?',
    introP1: 'A small car is enough for main roads. Four-wheel drive helps on unploughed cabin roads. In winter the car must have winter tyres. Check this in your booking.',
    introP2: 'You can pick up the car in Rovaniemi, Kittilä, Ivalo or Kuusamo. You can often return it to another airport for an extra fee.',
    eyebrow: 'Car hire',
    h1Italic: 'Winter-ready cars',
    h1: 'live partner prices.',
    sub:
      'Choose an airport and compare cars on DiscoverCars.',
    seoTitle: 'Lapland Car Hire Deals, Studded Tyres, 4WD, Airport Pickup',
    seoDesc:
      'Compare car hire at Rovaniemi, Kittilä, Ivalo and Kuusamo (Ruka) airports on DiscoverCars and see the prices for your dates.',
    bottomTitle: 'Do you want to return the car elsewhere?',
    bottomLead: 'Choose another return place in the search. There may be a fee, so check the price before you book.',
    bottomCta: 'Open DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Build your own trip',
    introP1: 'We do not sell ready-made packages. You book the flight, the room and the tours separately. This way you see what each one costs.',
    introP2: 'Four to seven nights is a good length. You have time for two or three tours and several evenings for the northern lights. Book your room first and then the flight.',
    eyebrow: 'Packages',
    h1Italic: 'Build your own',
    h1: 'Lapland trip.',
    sub:
      "Choose a room, a flight and tours. You book each one directly with our partner.",
    seoTitle: 'Lapland Package Deals, Aurora Week, Family Breaks, Weekends',
    seoDesc:
      'Multi-day Lapland trip ideas: aurora week in Saariselkä, family breaks in Rovaniemi, weekend escapes. Each booked separately at live partner rates.',
    curatedTitle: 'Trip ideas',
    pairTitle: 'Add to your trip',
    pairLead: 'Many people book these for a trip of 4–7 nights.',
  },
  summerPage: {
    introTitle: 'Why come in summer?',
    introP1: 'On the Arctic Circle the sun does not set from 6 June to 7 July. You can go for a walk at nine in the evening and return in daylight. More cabins are free than in winter.',
    introP2: 'At the end of August there are few mosquitoes, and early September has autumn colours. Bring a sleep mask in June and July.',
    eyebrow: 'Midnight sun · June 6 – July 7',
    h1Italic: 'Summer in Lapland',
    h1: 'means midnight sun.',
    sub:
      'The sun does not set. You can hike, swim and paddle.',
    seoTitle: 'Lapland Summer: Midnight Sun Stays and Hiking',
    seoDesc:
      '32 days the sun never sets on the Arctic Circle (Jun 6 – Jul 7). Midnight sun trips, hiking in Pallas-Yllästunturi and lakeside cabins.',
    offersTitle: 'Places to stay and tours for summer',
    offersFallback: 'There are no summer listings yet.',
    reasonsTitle: 'Three reasons to come in summer',
    reasons: [
      {
        title: 'Cabins are free',
        body: 'The ski resorts are closed, so there are fewer visitors.',
      },
      {
        title: 'Room on the trails',
        body: 'You can hike on the same fells where people ski in winter.',
      },
      {
        title: 'It is light at night too',
        body: 'You can hike at midnight and swim at night.',
      },
    ],
    cta: 'Find a summer week →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Flights from Helsinki",
      "title": "Cheapest flights to Lapland right now",
      "lead": "The cheapest fare to each Lapland airport, plus the cheapest departure in the next 14 days. Each row opens that exact fare.",
      "soon": "Next 14 days",
      "anyDate": "Cheapest date",
      "oneWay": "one way",
      "roundTrip": "return",
      "from": "from",
      "checked": "Fares checked {time}",
      "all": "All flight deals"
    },
    "cabins": {
      "eyebrow": "Lomarengas · updated daily",
      "title": "Cabins in Lapland and Ruka",
      "lead": "Cabins in Levi, Ylläs, Saariselkä, Ruka and other parts of Lapland. Open a cabin to see free dates and the price.",
      "weekFrom": "week from",
      "guests": "guests",
      "lastMinute": "Last-minute cabins in Lapland",
      "lastMinuteLead": "Lomarengas sells free cabins for the coming days at a lower price. Here you see the ones in Lapland.",
      "view": "View cabin",
      "updated": "Feed updated {date}",
      "perWeek": "/week",
      "bedrooms": "bedrooms",
      "starsLabel": "Lomarengas quality",
      "priceAt": "Price on Lomarengas",
      "sortSmall": "Smallest",
      "sortLarge": "Largest",
      "colSmall": "Smallest first",
      "colLarge": "Largest first"
    },
    "cars": {
      "titleGuide": "Which car suits your Lapland trip?",
      "lead": "Choose an airport and a car size. You see free cars and prices on DiscoverCars.",
      "priceAt": "Price on DiscoverCars",
      "orSimilar": "or similar",
      "classNames": [
        "Mini",
        "Economy",
        "Compact",
        "Midsize",
        "Estate",
        "SUV"
      ],
      "uses": [
        "City hops for two",
        "Couples with light luggage",
        "The safe all-rounder",
        "More comfort for the kilometres",
        "Skis and gear space",
        "Winter roads and families"
      ],
      "airport": "Airport",
      "seats": "seats"
    },
    "activities": {
      "eyebrow": "GetYourGuide · live availability",
      "title": "Tours you can still book",
      "lead": "Prices and free slots come straight from GetYourGuide. Most tours can be cancelled up to 24 hours before.",
      "browse": "All Lapland tours on GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "LaplandVibes readers · as of {date}",
      "title": "Our readers’ most-viewed tours",
      "lead": "These are the GetYourGuide tours that readers across the LaplandVibes sites clicked through to most in the last {days} days. The selection comes from our own click count. Prices, reviews and free dates come straight from GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Tonight",
      "title": "A bed tonight in",
      "lead": "Each button opens the partner’s search for tonight, so what you see is what is still free.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "cropped"
    },
    "sheet": {
      "kicker": "Flights · Hotels · Cabins · Car hire",
      "h2": "Lapland today",
      "lead": "On this page you see flights, rooms, cabins and cars. Each row takes you straight to the listing.",
      "note": "Prices can change. You pay the price shown on the partner's site. Photos are from Lomarengas and fares from Travelpayouts."
    },
    "list": {
      "sortBy": "Sort",
      "sortPrice": "Price",
      "sortDate": "Date",
      "sortStars": "Stars",
      "colCheapest": "Cheapest first",
      "colSoonest": "Soonest first",
      "colBestStars": "Best-rated first",
      "showAll": "Show all {n}",
      "openFare": "Open this fare",
      "openSearch": "Open this search",
      "seenAt": "{source}, read {d}",
      "photoCredit": "Photos: {source}",
      "empty": "Nothing to show right now."
    },
    "chart": {
      "h2": "When are flights to Lapland cheapest?",
      "lead": "See the cheapest flight from Helsinki for each day over three months. Prices were read {d}.",
      "cheapest": "Cheapest day {d}: {p}",
      "priciest": "Priciest day {d}: {p}",
      "empty": "There are no prices for this airport yet.",
      "note": "If a day has no bar, we did not find a price. There may still be seats.",
      "airport": "Airport",
      "single": "{m}: only one departure day with a cached fare ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Good to know',
    title: 'Lapland deals, your questions, answered.',
    lead: 'Honest answers on timing, booking windows and what to expect. No invented prices, no fake urgency.',
    items: [
      {
        q: 'When is the cheapest time to visit Lapland?',
        a: 'Late spring and summer, roughly May to August, are the quietest and most affordable. Aurora season has ended and the ski resorts have closed, so lakeside cabins that sold out in February sit empty. Within winter, the shoulder weeks (mid-March to mid-April) are cheaper than the Christmas and February half-term peaks and still have full snow cover and longer daylight.',
      },
      {
        q: 'How far in advance should I book a Lapland trip?',
        a: 'It depends on the season. Christmas and New Year are the tightest: glass igloos and Santa Claus Village family rooms often close to bookings by late August. Aurora season (roughly November to March) is calmer but popular weekends fill early. Spring, summer and autumn rarely need months of lead time. Flights from Helsinki tend to be cheapest booked a few weeks ahead, outside the Christmas, Easter and February-break peaks.',
      },
      {
        q: 'Are last-minute Lapland deals worth it?',
        a: 'Often, yes, outside the few peak windows. When a cabin, husky slot or aurora hunt has unsold space close to the date, partners release it at the live rate, and aurora and husky tours frequently take bookings up to about 24 hours before. The exceptions are Christmas, New Year, Easter and the February school holiday, when demand is high and waiting rarely helps.',
      },
      {
        q: "What's included in a typical Lapland package deal?",
        a: 'It varies by operator, so always read the inclusions. A common bundle pairs a few nights of accommodation with one or two activities, a husky safari, an aurora hunt or a snowmobile tour, and sometimes airport transfers. On LaplandDeals we do not sell fixed packages; we curate the building blocks (flights, stays, activities, car hire) so you book each at the partner’s live price with no middleman fee.',
      },
      {
        q: 'How can I find genuine Lapland discounts?',
        a: 'Compare the live partner price against the property or operator’s normal rate rather than trusting a headline percentage. Travel in the shoulder or summer seasons, stay slightly outside the busiest resorts, and book activities directly through trusted platforms. Every price on LaplandDeals links straight to the partner’s current rate — we never invent percentages or run fake countdowns.',
      },
    ],
  },
  related: {
    eyebrow: 'Where to next',
    title: 'More from the #LaplandVibes network.',
    lead: 'Sister sites that go deeper on one corner of a Lapland trip. Each opens in a new tab.',
    links: [
      { anchor: 'hotel deals & packages', blurb: 'Glass igloos, Northern Lights suites and family resorts across Finnish Lapland.' },
      { anchor: 'deals on activities & safaris', blurb: 'Husky safaris, aurora hunts, snowmobile tours and reindeer farms with live availability.' },
      { anchor: 'all-inclusive tour bundles', blurb: 'Multi-day guided itineraries that stitch stays, transfers and activities together.' },
    ],
  },
};

// JA block, chrome translated; long-form prose left in EN with TODO
// for native translator. Phase 3B (2026-05-17).

export default en
