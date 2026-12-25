import type { Lang } from '../i18n/useLang';

export interface DealsUiCopy {
  navMenu: string;
  navClose: string;
  skipToList: string;
  filter: {
    dayLabel: string;
    placeLabel: string;
    kindLabel: string;
    whenAll: string;
    whenToday: string;
    whenTomorrow: string;
    whenWeek: string;
    placeAll: string;
    kindAll: string;
    kindRoom: string;
    kindTour: string;
    heroCta: string;
    heroCtaCount: (n: number) => string;
    reset: string;
  };
  board: {
    title: string;
    lead: string;
    hotelsTitle: string;
    hotelsLead: string;
    activitiesTitle: string;
    activitiesLead: string;
    countLabel: (n: number) => string;
    roomTag: string;
    tourTag: string;
    whenRow: string;
    seatsRow: string;
    durationRow: string;
    noSeatsText: string;
    note: string;
    showAll: (n: number) => string;
  };
  empty: {
    title: string;
    lead: string;
    filteredTitle: string;
    filteredLead: string;
    filteredCta: string;
    appTitle: string;
    appLead: string;
    appCta: string;
  };
  demo: {
    banner: string;
    badge: string;
    showEmpty: string;
    showSamples: string;
    clickNote: string;
  };
  how: {
    title: string;
    lead: string;
    steps: { title: string; body: string }[];
  };
  browse: {
    title: string;
    lead: string;
    hotelsTitle: string;
    hotelsBody: string;
    hotelsCta: string;
    activitiesTitle: string;
    activitiesBody: string;
    activitiesCta: string;
    otherTitle: string;
  };
  hotelsGuide: {
    title: string;
    lead: string;
    cards: { title: string; body: string }[];
  };
  activitiesGuide: {
    title: string;
    lead: string;
    cards: { title: string; body: string }[];
  };
  faq: {
    title: string;
    lead: string;
    items: { q: string; a: string; links?: ('hotels' | 'activities' | 'stays')[] }[];
  };
  related: {
    title: string;
    lead: string;
    stays: { name: string; body: string };
    activities: { name: string; body: string };
    hub: { name: string; body: string };
  };
  creditsSummary: (n: number) => string;
  newsletterIntro: string;
}

export const DEALS_UI: Record<Lang, DealsUiCopy> = {
  fi: {
    navMenu: 'Valikko',
    navClose: 'Sulje valikko',
    skipToList: 'Siirry tarjouslistaan',
    filter: {
      dayLabel: 'Päivä',
      placeLabel: 'Paikka',
      kindLabel: 'Huone tai retki',
      whenAll: 'Kaikki päivät',
      whenToday: 'Tänään',
      whenTomorrow: 'Huomenna',
      whenWeek: 'Tämä viikko',
      placeAll: 'Kaikki paikat',
      kindAll: 'Huoneet ja retket',
      kindRoom: 'Huoneet ja mökit',
      kindTour: 'Retket',
      heroCta: 'Katso vapaat paikat',
      heroCtaCount: (n) => (n === 1 ? 'Näytä 1 vapaa paikka' : `Näytä vapaat paikat (${n})`),
      reset: 'Näytä kaikki',
    },
    board: {
      title: 'Vapaat paikat juuri nyt',
      lead: 'Lapin hotellit, mökinomistajat ja retkien järjestäjät ilmoittavat tänne vapaat paikkansa alennuksella. Päättynyt tarjous katoaa listalta heti.',
      hotelsTitle: 'Vapaat huoneet ja mökit juuri nyt',
      hotelsLead: 'Majoittajat ilmoittavat vapaat yönsä itse. Varaat suoraan majoituspaikasta ilman välikäsiä.',
      activitiesTitle: 'Vapaat retkipaikat juuri nyt',
      activitiesLead: 'Retkien järjestäjät ilmoittavat vapaat paikkansa alennuksella. Näet lähtöajan, keston ja hinnan ennen kuin varaat.',
      countLabel: (n) => (n === 1 ? '1 tarjous näkyvissä' : `${n} tarjousta näkyvissä`),
      roomTag: 'Huone',
      tourTag: 'Retki',
      whenRow: 'Milloin',
      seatsRow: 'Paikat',
      durationRow: 'Kesto',
      noSeatsText: 'Tarkistetaan varauksessa',
      note: 'Ajat ovat Suomen aikaa. Huone varataan suoraan majoituspaikasta ja retki varausikkunassa. Normaalihinta on yrittäjän oma hinta.',
      showAll: (n) => `Näytä kaikki (${n})`,
    },
    empty: {
      title: 'Nyt ei ole vapaita paikkoja',
      lead: 'Lapin hotellit, mökinomistajat ja retkien järjestäjät lisäävät tänne vapautuneita huoneita ja retkipaikkoja heti, kun peruutuksia tai vapaita vuoroja tulee. Lennot eivät kuulu tarjouksiin.',
      filteredTitle: 'Valituilla rajauksilla ei ole nyt vapaita paikkoja',
      filteredLead: 'Kokeile laajempaa päivä- tai paikkavalintaa, tai katso kaikki tällä hetkellä vapaana olevat paikat.',
      filteredCta: 'Näytä kaikki vapaat paikat',
      appTitle: 'Haluatko ilmoituksen, kun paikkoja vapautuu?',
      appLead: 'LaplandVibes-sovelluksessa voit laittaa päälle ilmoituksen oman kohteesi viime hetken huoneista ja retkipaikoista. Ilmoituskytkin on oletuksena pois päältä, ja päätät itse mitä seuraat.',
      appCta: 'Avaa ilmainen sovellus',
    },
    demo: {
      banner: 'Esikatselun koetarjoukset. Nämä kortit näyttävät rakenteen ennen oikeiden ilmoitusten avaamista, eivätkä ne ole oikeita myyntitarjouksia.',
      badge: 'Koetarjous',
      showEmpty: 'Näytä tyhjä lista',
      showSamples: 'Näytä koetarjoukset',
      clickNote: 'Tämä on esikatselun koetarjous. Oikea tarjous vie suoraan varaukseen.',
    },
    how: {
      title: 'Näin viime hetken paikat toimivat',
      lead: 'Yrittäjä ilmoittaa alennetun paikan itse. Retkien vapaat lähdöt luetaan järjestäjien varauskalentereista.',
      steps: [
        {
          title: 'Yrittäjä ilmoittaa alennetun paikan',
          body: 'Kun hotellihuone vapautuu peruutuksen takia tai retkelle jää muutama tyhjä paikka, yrittäjä julkaisee sen tänne omalla alennetulla hinnallaan.',
        },
        {
          title: 'Normaalihinta näkyy aina vieressä',
          body: 'Yliviivattu hinta on aina yrittäjän oma normaalihinta. Jäljellä oleva paikkamäärä näytetään vain, kun luku tulee suoraan varauskalenterista, ja päättynyt tarjous poistuu itsestään.',
        },
        {
          title: 'Näet ennen varausta, kuka myy',
          body: 'Alennetun huoneen varaat majoituspaikasta ja alennetun retken varausikkunassa. Normaalihintaisen lähdön varaat GetYourGuidessa. Lennot eivät kuulu tarjouksiin.',
        },
      ],
    },
    browse: {
      title: 'Katso huoneet tai retket erikseen',
      lead: 'Voit avata pelkät majoitukset tai pelkät retkipaikat omilta sivuiltaan.',
      hotelsTitle: 'Huoneet ja mökit alennuksella',
      hotelsBody: 'Hotellit ja mökinomistajat ilmoittavat vapaat yöt suoraan tänne. Varaat huoneen tai mökin suoraan majoituspaikasta.',
      hotelsCta: 'Katso majoitustarjoukset',
      activitiesTitle: 'Vapaat retkipaikat alennuksella',
      activitiesBody: 'Huskysafarit, kelkkaretket, poroajelut ja revontuliretket, joissa on vapaita paikkoja. Lähtöaika, kesto ja hinta näkyvät ennen varausta.',
      activitiesCta: 'Katso retkitarjoukset',
      otherTitle: 'Muut sivut sivustolla',
    },
    hotelsGuide: {
      title: 'Mitä kannattaa tietää Lapin viime hetken majoituksista',
      lead: 'Suora majoitustarjous eroaa varaussivustojen hintavertailuista. Tässä ovat tärkeimmät asiat ennen varausta.',
      cards: [
        {
          title: 'Varaat suoraan majoituspaikasta',
          body: 'Jokainen huone- tai mökkitarjous vie majoittajan omaan varaukseen tai puhelinnumeroon. Sopimus, maksu ja peruutusehdot sovitaan suoraan majoituspaikan kanssa.',
        },
        {
          title: 'Normaalihinta ja tarjoushinta rinnakkain',
          body: 'Kortissa näkyy yrittäjän oma normaalihinta ja viime hetken hinta joko yötä kohden tai koko majoitusjaksolle. Päättynyt tarjous katoaa listalta automaattisesti.',
        },
        {
          title: 'Kaikki Lapin pääkohteet samalla listalla',
          body: 'Voit rajata vapaat huoneet ja mökit päivän ja paikkakunnan mukaan Rovaniemeltä, Leviltä, Rukalta, Ylläkseltä, Saariselältä ja Inarista.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Mitä näet ennen retken varaamista',
      lead: 'Jokaisessa retkikortissa kerrotaan olennaiset tiedot selvästi ennen kuin siirryt varaamaan paikan.',
      cards: [
        {
          title: 'Lähtöaika ja kesto Suomen aikaa',
          body: 'Näet heti lähtöpäivän, kellonajan ja retken keston, joten tiedät mahtuuko lähtö omaan päiväohjelmaasi ilman turhaa arvailua.',
        },
        {
          title: 'Todellinen paikkamäärä kalenterista',
          body: 'Kun kortissa lukee jäljellä olevien paikkojen määrä, luku tulee suoraan varauskalenterista. Jos järjestäjä myy omassa varausikkunassaan, vapaat paikat ja hinta näkyvät siellä.',
        },
        {
          title: 'Alennus yrittäjän omasta hinnasta',
          body: 'Vertailuhinta on retken järjestäjän oma normaalihinta. Kun paikat täyttyvät tai lähtöaika koittaa, tarjous poistuu listalta automaattisesti.',
        },
      ],
    },
    faq: {
      title: 'Usein kysyttyä viime hetken tarjouksista',
      lead: 'Lyhyet ja suorat vastaukset siihen, miten Lapin viime hetken huoneet ja retket varataan.',
      items: [
        {
          q: 'Voiko Lappiin varata viime hetkellä?',
          a: 'Kyllä voi. Hotelleille ja mökeille tulee peruutuksia koko kauden ajan, ja retkien järjestäjillä jää usein yksittäisiä vapaita paikkoja lähtöihin. Valikoima vaihtelee päivittäin, ja joulun sekä hiihtolomien ulkopuolella vapaita paikkoja löytyy yleensä helpommin.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Milloin Lappiin matkustaminen on edullisinta?',
          a: 'Hotellihuoneet ovat Lapissa halvimmillaan toukokuusta elokuuhun, keskimäärin noin 100 euroa yöltä. Talven edullisin kuukausi on huhtikuu, keskimäärin 145 euroa. Joulukuu on kallein. Luvut ovat Tilastokeskuksen.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Kuuluvatko lennot näihin tarjouksiin?',
          a: 'Eivät kuulu. Täällä näkyvät vain Lapin majoittajien vapaat huoneet ja mökit sekä retkien järjestäjien vapaat retkipaikat. Lennot varataan erikseen.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Kenelle maksan, kun varaan huoneen tai retken?',
          a: 'Huoneen tai mökin varaat ja maksat suoraan majoituspaikalle sen omien ehtojen mukaan. Retkipaikka varataan retken varausikkunassa, jossa näet maksutavat ja peruutusehdot ennen vahvistusta.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Muut LaplandVibesin sivustot',
      lead: 'Suunnittele koko Lapin matka verkoston muilla oppailla.',
      stays: { name: 'LaplandStays', body: 'Vertaile Lapin alueita, hotelleja, lasi-igluja ja mökkejä.' },
      activities: { name: 'LaplandActivities', body: 'Kaikki Lapin safarit, retket ja elämykset paikkakunnittain.' },
      hub: { name: 'LaplandVibes', body: 'Lapin matkaopas, kartta, sää, revontulet ja kohteet.' },
    },
    creditsSummary: (n) => `Kuvien tekijät (${n})`,
    newsletterIntro: 'Kerron Lapin matkailun parhaista ajankohdista, sesongeista ja siitä, milloin ja mistä hyvän hinnan löytää. Ei roskapostia.',
  },

  en: {
    navMenu: 'Menu',
    navClose: 'Close menu',
    skipToList: 'Skip to live deals',
    filter: {
      dayLabel: 'Day',
      placeLabel: 'Place',
      kindLabel: 'Room or tour',
      whenAll: 'Any day',
      whenToday: 'Today',
      whenTomorrow: 'Tomorrow',
      whenWeek: 'This week',
      placeAll: 'All places',
      kindAll: 'Rooms and tours',
      kindRoom: 'Rooms and cabins',
      kindTour: 'Tours',
      heroCta: 'See free places',
      heroCtaCount: (n) => (n === 1 ? 'Show 1 free place' : `Show free places (${n})`),
      reset: 'Show all',
    },
    board: {
      title: 'Free places right now',
      lead: 'Hotels, cabin owners and tour operators in Finnish Lapland list their unsold rooms and tour places here at a reduced price. Expired offers disappear automatically.',
      hotelsTitle: 'Available rooms and cabins right now',
      hotelsLead: 'Accommodation providers post their own unsold nights here. You book directly with the place where you stay.',
      activitiesTitle: 'Available tour places right now',
      activitiesLead: 'Tour operators post their freed-up spots at a reduced price. You see the departure time, duration and price before you book.',
      countLabel: (n) => (n === 1 ? '1 offer shown' : `${n} offers shown`),
      roomTag: 'Room',
      tourTag: 'Tour',
      whenRow: 'When',
      seatsRow: 'Places',
      durationRow: 'Duration',
      noSeatsText: 'Checked at booking',
      note: 'Times are Finnish time. Rooms are booked directly with the accommodation and tours in the booking window. The struck price is always the operator’s own normal price.',
      showAll: (n) => `Show all (${n})`,
    },
    empty: {
      title: 'No free places right now',
      lead: 'Hotels, cabin owners and tour operators in Finnish Lapland post their unsold rooms and tour places here as soon as cancellations or open slots appear. Flights are not included.',
      filteredTitle: 'No free places match your current filter',
      filteredLead: 'Try a wider day or place selection, or view every place currently available.',
      filteredCta: 'Show all free places',
      appTitle: 'Want a notification when places open up?',
      appLead: 'In the free LaplandVibes app you can turn on last-minute alerts for your destination. Alerts are off by default, and you choose what to follow.',
      appCta: 'Open the free app',
    },
    demo: {
      banner: 'Preview sample offers. These cards show the layout before live operator listings open and are not real offers for sale.',
      badge: 'Sample offer',
      showEmpty: 'Show empty list',
      showSamples: 'Show sample offers',
      clickNote: 'This is a preview sample offer. A live offer opens the direct booking.',
    },
    how: {
      title: 'How last-minute places work',
      lead: 'Operators post reduced places themselves. Free tour departures are read from the operators’ booking calendars.',
      steps: [
        {
          title: 'Operators post reduced places',
          body: 'When a hotel room opens after a cancellation or a safari leaves with empty seats, the company posts it here at its own reduced price.',
        },
        {
          title: 'The normal price is always shown alongside',
          body: 'The struck-through price is always the company’s real normal price. Remaining seats appear only when read from the booking calendar, and expired offers vanish automatically.',
        },
        {
          title: 'You see who sells before you book',
          body: 'You book a reduced room with the hotel or cabin owner and a reduced tour in the booking window. Departures at the normal price are booked on GetYourGuide. Flights are not included.',
        },
      ],
    },
    browse: {
      title: 'See rooms and tours separately',
      lead: 'Open rooms and cabins or tour places on their own dedicated pages.',
      hotelsTitle: 'Last-minute rooms and cabins',
      hotelsBody: 'Hotels and cabin owners list their unsold nights directly here. You book straight with the place where you stay.',
      hotelsCta: 'See room deals',
      activitiesTitle: 'Last-minute tour places',
      activitiesBody: 'Husky safaris, snowmobile rides, reindeer visits and aurora tours with open seats. Departure time, duration and price are visible before you book.',
      activitiesCta: 'See tour deals',
      otherTitle: 'Other pages on this site',
    },
    hotelsGuide: {
      title: 'What to know about last-minute rooms in Lapland',
      lead: 'Direct accommodation offers differ from standard hotel comparison sites. Here is how they work before you book.',
      cards: [
        {
          title: 'Book directly with the place you stay',
          body: 'Every room or cabin card links to the property’s own booking page or phone number. Payment and cancellation terms are handled directly with the host.',
        },
        {
          title: 'Normal price and offer price side by side',
          body: 'Each card displays the host’s own normal price alongside the last-minute rate per night or per stay. Once the check-in day or expiry passes, the offer disappears.',
        },
        {
          title: 'Filter by day and destination',
          body: 'Filter available rooms and cabins across Rovaniemi, Levi, Ruka, Ylläs, Saariselkä and Inari without scrolling through sold-out dates.',
        },
      ],
    },
    activitiesGuide: {
      title: 'What you see before booking a tour',
      lead: 'Every tour card shows the essentials upfront so you can decide quickly.',
      cards: [
        {
          title: 'Departure time and duration in Finnish time',
          body: 'Every card shows the exact departure day, start time in Finland and tour length so you know immediately whether it fits your schedule.',
        },
        {
          title: 'Real seat counts from the calendar',
          body: 'When a card shows remaining spots, the count comes straight from the booking calendar. For external booking windows, live availability and prices appear inside the window.',
        },
        {
          title: 'Discounted from the operator’s own rate',
          body: 'The comparison price is the operator’s real normal rate. When spots sell out or departure begins, the offer leaves the list automatically.',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      lead: 'Straight answers on booking last-minute rooms and tours in Finnish Lapland.',
      items: [
        {
          q: 'Can you book Lapland last minute?',
          a: 'Yes. Hotels and cabin owners receive cancellations throughout the season, and tour operators often have open seats shortly before departure. Availability changes daily, and outside Christmas week and February school holidays you have the widest choice.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'What is the cheapest time to go to Lapland?',
          a: 'Hotel rooms in Lapland are cheapest from May to August, about 100 euros a night on average. April is the cheapest winter month, at 145 euros on average. December is the most expensive. The figures come from Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Are flights included in these offers?',
          a: 'No. This site lists unsold rooms, cabins and tour places posted by Lapland operators. Flights are booked separately.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Who handles my booking and payment?',
          a: 'For rooms and cabins, you book and pay directly with the accommodation under its own terms. For tours, you complete the booking in the tour booking window where payment methods and terms are shown before confirmation.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'More from the LaplandVibes network',
      lead: 'Plan the rest of your Finnish Lapland trip with our sister guides.',
      stays: { name: 'LaplandStays', body: 'Compare Lapland regions, hotels, glass igloos and cabins.' },
      activities: { name: 'LaplandActivities', body: 'Browse all safaris, tours and experiences across Lapland.' },
      hub: { name: 'LaplandVibes', body: 'Complete Finnish Lapland travel guide, map, weather and aurora.' },
    },
    creditsSummary: (n) => `Photo credits (${n})`,
    newsletterIntro: 'I share the best times to visit Finnish Lapland, seasonal shifts and where to find genuine value. No spam.',
  },

  sv: {
    navMenu: 'Meny',
    navClose: 'Stäng meny',
    skipToList: 'Hoppa till listan',
    filter: {
      dayLabel: 'Dag',
      placeLabel: 'Plats',
      kindLabel: 'Rum eller tur',
      whenAll: 'Alla dagar',
      whenToday: 'Idag',
      whenTomorrow: 'Imorgon',
      whenWeek: 'Denna vecka',
      placeAll: 'Alla platser',
      kindAll: 'Rum och turer',
      kindRoom: 'Rum och stugor',
      kindTour: 'Turer',
      heroCta: 'Visa lediga platser',
      heroCtaCount: (n) => (n === 1 ? 'Visa 1 ledig plats' : `Visa lediga platser (${n})`),
      reset: 'Visa alla',
    },
    board: {
      title: 'Lediga platser just nu',
      lead: 'Hotell, stugägare och arrangörer i finska Lappland lägger ut lediga rum och platser här till nedsatt pris. Utgångna erbjudanden försvinner direkt.',
      hotelsTitle: 'Lediga rum och stugor just nu',
      hotelsLead: 'Boenden lägger ut sina lediga nätter själva. Du bokar direkt hos boendet.',
      activitiesTitle: 'Lediga turplatser just nu',
      activitiesLead: 'Arrangörer lägger ut sina lediga platser till nedsatt pris. Avgångstid, längd och pris visas innan du bokar.',
      countLabel: (n) => (n === 1 ? '1 erbjudande visas' : `${n} erbjudanden visas`),
      roomTag: 'Rum',
      tourTag: 'Tur',
      whenRow: 'När',
      seatsRow: 'Platser',
      durationRow: 'Längd',
      noSeatsText: 'Visas vid bokning',
      note: 'Alla tider är finsk tid. Rum bokas direkt hos boendet och turer i bokningsfönstret. Normalpriset är företagets eget pris.',
      showAll: (n) => `Visa alla (${n})`,
    },
    empty: {
      title: 'Det finns inga lediga platser just nu',
      lead: 'Hotell, stugägare och arrangörer i finska Lappland lägger ut lediga rum och platser här så snart avbokningar eller lediga tider dyker upp. Flyg ingår inte.',
      filteredTitle: 'Inga lediga platser matchar ditt urval',
      filteredLead: 'Prova ett bredare val av dag eller plats, eller visa alla lediga platser.',
      filteredCta: 'Visa alla lediga platser',
      appTitle: 'Vill du få en avisering när platser blir lediga?',
      appLead: 'I den kostnadsfria LaplandVibes-appen kan du slå på aviseringar för sista minuten-erbjudanden på din destination. Aviseringar är avstängda som standard.',
      appCta: 'Öppna gratisappen',
    },
    demo: {
      banner: 'Exempelerbjudanden för förhandsvisning. Dessa kort visar strukturen före lansering och är inte riktiga försäljningserbjudanden.',
      badge: 'Exempel',
      showEmpty: 'Visa tom lista',
      showSamples: 'Visa exempel',
      clickNote: 'Detta är ett exempel för förhandsvisning. Ett riktigt erbjudande öppnar direktbokningen.',
    },
    how: {
      title: 'Så fungerar sista minuten-platser',
      lead: 'Företagen lägger själva ut platser till nedsatt pris. Turernas lediga avgångar läses in från arrangörernas bokningskalendrar.',
      steps: [
        {
          title: 'Företaget lägger ut platsen till nedsatt pris',
          body: 'När ett hotellrum blir ledigt efter en avbokning eller en tur har tomma platser läggs erbjudandet ut här till nedsatt pris.',
        },
        {
          title: 'Normalpriset visas alltid bredvid',
          body: 'Det överstrukna priset är alltid företagets eget ordinarie pris. Antalet platser kvar visas bara när siffran kommer från bokningskalendern.',
        },
        {
          title: 'Du ser vem som säljer innan du bokar',
          body: 'Ett rum till nedsatt pris bokar du hos boendet och en tur till nedsatt pris i bokningsfönstret. Avgångar till ordinarie pris bokar du hos GetYourGuide. Flyg ingår inte.',
        },
      ],
    },
    browse: {
      title: 'Se rum och turer var för sig',
      lead: 'Öppna enbart boenden eller enbart turer på sina egna sidor.',
      hotelsTitle: 'Rum och stugor till nedsatt pris',
      hotelsBody: 'Hotell och stugägare lägger ut lediga nätter här. Du bokar direkt hos boendet.',
      hotelsCta: 'Se boendeerbjudanden',
      activitiesTitle: 'Lediga turplatser till nedsatt pris',
      activitiesBody: 'Huskysafarier, skoterturer, renbesök och norrskensturer med lediga platser.',
      activitiesCta: 'Se turerbjudanden',
      otherTitle: 'Övriga sidor på webbplatsen',
    },
    hotelsGuide: {
      title: 'Bra att veta om sista minuten-boende i Lappland',
      lead: 'Direkta erbjudanden från boenden skiljer sig från vanliga jämförelsesajter.',
      cards: [
        {
          title: 'Du bokar direkt hos boendet',
          body: 'Varje rumskort leder till boendets egen bokningssida eller telefon. Betalning och avbokningsvillkor sköts direkt med värden.',
        },
        {
          title: 'Normalpris och erbjudandepris sida vid sida',
          body: 'Kortet visar boendets eget normalpris och sista minuten-priset per natt eller per vistelse. Utgångna erbjudanden försvinner automatiskt.',
        },
        {
          title: 'Filtrera efter dag och ort',
          body: 'Hitta lediga rum och stugor i Rovaniemi, Levi, Ruka, Ylläs, Saariselkä och Enare utan att bläddra bland fullbokade datum.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Det här ser du innan du bokar en tur',
      lead: 'Varje kort ger den viktigaste informationen direkt.',
      cards: [
        {
          title: 'Avgångstid och längd i finsk tid',
          body: 'Du ser dag, klockslag och hur länge turen varar, så du vet direkt om den passar ditt program.',
        },
        {
          title: 'Verkligt platsantal från kalendern',
          body: 'När antalet platser kvar visas kommer det direkt från bokningskalendern. För externa bokningsfönster visas platser och pris direkt i fönstret.',
        },
        {
          title: 'Rabatt på arrangörens ordinarie pris',
          body: 'Jämförpriset är arrangörens eget normalpris. När platserna tar slut eller turen startar tas erbjudandet bort automatiskt.',
        },
      ],
    },
    faq: {
      title: 'Vanliga frågor',
      lead: 'Korta svar om hur du bokar sista minuten-rum och turer i finska Lappland.',
      items: [
        {
          q: 'Kan man boka Lappland i sista minuten?',
          a: 'Ja. Hotell och stugor får avbokningar under hela säsongen och arrangörer har ofta enstaka lediga platser kvar före avgång. Utbudet skiftar varje dag, och utanför julveckan och sportloven är chansen störst.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'När är det billigast att resa till Lappland?',
          a: 'Hotellrum i Lappland är billigast från maj till augusti, i snitt omkring 100 euro per natt. Den billigaste vintermånaden är april, i snitt 145 euro. December är dyrast. Siffrorna kommer från Statistikcentralen i Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Ingår flyg i erbjudandena?',
          a: 'Nej. Här visas bara lediga rum, stugor och turplatser från företag i Lappland. Flyg bokas separat.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Vem ansvarar för bokning och betalning?',
          a: 'Rum och stugor bokas och betalas direkt hos boendet enligt deras villkor. Turer bokas i bokningsfönstret där betalsätt och villkor visas före bekräftelse.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Fler guider i LaplandVibes-nätverket',
      lead: 'Planera resten av resan med våra övriga sajter.',
      stays: { name: 'LaplandStays', body: 'Jämför områden, hotell, glasigloor och stugor i Lappland.' },
      activities: { name: 'LaplandActivities', body: 'Alla safarier, turer och upplevelser ort för ort.' },
      hub: { name: 'LaplandVibes', body: 'Reseguide, karta, väder och norrsken i finska Lappland.' },
    },
    creditsSummary: (n) => `Fotografer (${n})`,
    newsletterIntro: 'Jag berättar när det lönar sig att resa till finska Lappland och var du hittar bra priser utan krångel.',
  },

  de: {
    navMenu: 'Menü',
    navClose: 'Menü schließen',
    skipToList: 'Zur Angebotsliste',
    filter: {
      dayLabel: 'Tag',
      placeLabel: 'Ort',
      kindLabel: 'Zimmer oder Tour',
      whenAll: 'Alle Tage',
      whenToday: 'Heute',
      whenTomorrow: 'Morgen',
      whenWeek: 'Diese Woche',
      placeAll: 'Alle Orte',
      kindAll: 'Zimmer und Touren',
      kindRoom: 'Zimmer und Hütten',
      kindTour: 'Touren',
      heroCta: 'Freie Plätze ansehen',
      heroCtaCount: (n) => (n === 1 ? '1 freies Angebot anzeigen' : `Freie Angebote anzeigen (${n})`),
      reset: 'Alle anzeigen',
    },
    board: {
      title: 'Freie Plätze gerade jetzt',
      lead: 'Hotels, Hüttenvermieter und Veranstalter in Finnisch-Lappland stellen hier freie Zimmer und Plätze zum reduzierten Preis ein. Abgelaufene Angebote verschwinden sofort.',
      hotelsTitle: 'Freie Zimmer und Hütten gerade jetzt',
      hotelsLead: 'Unterkünfte stellen ihre freien Nächte selbst ein. Sie buchen direkt bei der Unterkunft.',
      activitiesTitle: 'Freie Tourplätze gerade jetzt',
      activitiesLead: 'Veranstalter stellen freie Plätze mit Rabatt ein. Startzeit, Dauer und Preis sehen Sie vor der Buchung.',
      countLabel: (n) => (n === 1 ? '1 Angebot sichtbar' : `${n} Angebote sichtbar`),
      roomTag: 'Zimmer',
      tourTag: 'Tour',
      whenRow: 'Wann',
      seatsRow: 'Plätze',
      durationRow: 'Dauer',
      noSeatsText: 'Im Buchungsfenster sichtbar',
      note: 'Alle Zeiten in finnischer Zeit. Zimmer buchen Sie direkt bei der Unterkunft, Touren im Buchungsfenster. Der Normalpreis ist immer der reguläre Preis des Anbieters.',
      showAll: (n) => `Alle anzeigen (${n})`,
    },
    empty: {
      title: 'Aktuell gibt es keine freien Plätze',
      lead: 'Hotels, Hüttenvermieter und Veranstalter in Finnisch-Lappland veröffentlichen hier freie Zimmer und Plätze, sobald Stornierungen oder Restplätze entstehen. Ohne Flug.',
      filteredTitle: 'Für Ihre Auswahl gibt es aktuell keine freien Plätze',
      filteredLead: 'Wählen Sie einen größeren Zeitraum oder alle Orte, um alle aktuellen Angebote zu sehen.',
      filteredCta: 'Alle freien Plätze anzeigen',
      appTitle: 'Benachrichtigung erhalten, sobald Plätze frei werden?',
      appLead: 'In der kostenlosen LaplandVibes-App können Sie Hinweise für Last-Minute-Plätze an Ihrem Reiseziel aktivieren. Benachrichtigungen sind standardmäßig ausgeschaltet.',
      appCta: 'Kostenlose App öffnen',
    },
    demo: {
      banner: 'Beispielangebote für die Vorschau. Diese Karten zeigen den Aufbau vor dem Start echter Anbieterangebote und sind nicht buchbar.',
      badge: 'Beispiel',
      showEmpty: 'Leere Liste anzeigen',
      showSamples: 'Beispiele anzeigen',
      clickNote: 'Dies ist ein Beispielangebot der Vorschau. Echte Angebote öffnen die direkte Buchung.',
    },
    how: {
      title: 'So funktionieren Last-Minute-Plätze',
      lead: 'Anbieter stellen reduzierte Plätze selbst ein. Freie Touren werden aus den Buchungskalendern der Veranstalter gelesen.',
      steps: [
        {
          title: 'Der Anbieter stellt den reduzierten Platz ein',
          body: 'Wird ein Zimmer nach einer Stornierung frei oder hat eine Safari noch Plätze, stellt der Anbieter das Angebot hier direkt mit Rabatt ein.',
        },
        {
          title: 'Der Normalpreis steht immer daneben',
          body: 'Der durchgestrichene Preis ist immer der reguläre Preis des Anbieters. Restplätze werden nur angezeigt, wenn die Zahl direkt aus dem Buchungskalender kommt.',
        },
        {
          title: 'Sie sehen vor der Buchung, wer verkauft',
          body: 'Ein reduziertes Zimmer buchen Sie bei der Unterkunft, eine reduzierte Tour im Buchungsfenster. Touren zum Normalpreis buchen Sie bei GetYourGuide. Flüge sind nicht enthalten.',
        },
      ],
    },
    browse: {
      title: 'Zimmer und Touren getrennt ansehen',
      lead: 'Öffnen Sie nur Unterkünfte oder nur Touren auf der jeweiligen Seite.',
      hotelsTitle: 'Zimmer und Hütten mit Rabatt',
      hotelsBody: 'Hotels und Hüttenvermieter stellen freie Nächte selbst ein. Sie buchen direkt bei der Unterkunft.',
      hotelsCta: 'Hotelangebote ansehen',
      activitiesTitle: 'Freie Plätze für Touren',
      activitiesBody: 'Husky-Safaris, Schneemobiltouren, Rentierbesuche und Polarlichttouren mit freien Plätzen.',
      activitiesCta: 'Tourangebote ansehen',
      otherTitle: 'Weitere Seiten auf dieser Website',
    },
    hotelsGuide: {
      title: 'Was Sie über Last-Minute-Unterkünfte in Lappland wissen sollten',
      lead: 'Direkte Angebote der Unterkünfte unterscheiden sich von gewöhnlichen Preisvergleichen.',
      cards: [
        {
          title: 'Direkte Buchung bei der Unterkunft',
          body: 'Jede Karte führt zur eigenen Buchungsseite oder Telefonnummer der Unterkunft. Zahlung und Stornobedingungen laufen direkt über den Gastgeber.',
        },
        {
          title: 'Normalpreis und Angebotspreis nebeneinander',
          body: 'Sie sehen den regulären Preis neben dem Last-Minute-Preis pro Nacht oder Aufenthalt. Abgelaufene Angebote verschwinden automatisch.',
        },
        {
          title: 'Nach Tag und Ort filtern',
          body: 'Finden Sie freie Zimmer und Hütten in Rovaniemi, Levi, Ruka, Ylläs, Saariselkä und Inari ohne ausgebuchte Termine.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Das sehen Sie vor der Tourbuchung',
      lead: 'Alle wichtigen Angaben stehen direkt auf jeder Karte.',
      cards: [
        {
          title: 'Startzeit und Dauer in finnischer Zeit',
          body: 'Tag, Uhrzeit und Dauer sind sofort sichtbar, damit Sie schnell prüfen können, ob die Tour in Ihren Tag passt.',
        },
        {
          title: 'Verlässliche Platzzahl aus dem Kalender',
          body: 'Wenn Restplätze angegeben sind, stammt die Zahl direkt aus dem Buchungskalender. Bei externen Buchungsfenstern sehen Sie Verfügbarkeit und Preis dort.',
        },
        {
          title: 'Rabatt auf den regulären Anbieterpreis',
          body: 'Der Vergleichspreis ist der echte Normalpreis des Veranstalters. Sobald alle Plätze vergeben sind oder die Tour startet, entfällt das Angebot.',
        },
      ],
    },
    faq: {
      title: 'Häufige Fragen',
      lead: 'Klare Antworten rund um Last-Minute-Zimmer und Touren in Finnisch-Lappland.',
      items: [
        {
          q: 'Kann man Lappland kurzfristig buchen?',
          a: 'Ja. In Hotels und Hütten gibt es laufend Stornierungen, und bei Touren bleiben oft einzelne Plätze kurz vor Start frei. Außerhalb der Weihnachtswoche und der Februarferien ist die Auswahl am größten.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Wann ist eine Reise nach Lappland am günstigsten?',
          a: 'Hotelzimmer in Lappland sind von Mai bis August am günstigsten, im Schnitt rund 100 Euro pro Nacht. Der günstigste Wintermonat ist der April mit durchschnittlich 145 Euro. Am teuersten ist der Dezember. Die Zahlen stammen vom finnischen Statistikamt.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Sind Flüge in den Angeboten enthalten?',
          a: 'Nein. Hier stehen ausschließlich freie Zimmer, Hütten und Tourplätze lokaler Anbieter in Lappland. Flüge werden separat gebucht.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Mit wem schließe ich die Buchung ab?',
          a: 'Unterkünfte buchen und bezahlen Sie direkt beim Hotel oder Hüttenvermieter. Touren buchen Sie im Buchungsfenster, wo Zahlungsarten und Bedingungen vor der Bestätigung stehen.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Weitere Seiten im LaplandVibes-Netzwerk',
      lead: 'Planen Sie den Rest Ihrer Lappland-Reise mit unseren weiteren Guides.',
      stays: { name: 'LaplandStays', body: 'Regionen, Hotels, Glas-Iglus und Hütten im Vergleich.' },
      activities: { name: 'LaplandActivities', body: 'Alle Safaris, Touren und Erlebnisse nach Ort.' },
      hub: { name: 'LaplandVibes', body: 'Reiseführer, Karte, Wetter und Polarlichter in Finnisch-Lappland.' },
    },
    creditsSummary: (n) => `Bildnachweise (${n})`,
    newsletterIntro: 'Ich zeige, wann sich eine Reise nach Finnisch-Lappland besonders lohnt und wo Sie gute Preise finden.',
  },

  fr: {
    navMenu: 'Menu',
    navClose: 'Fermer le menu',
    skipToList: 'Aller aux offres',
    filter: {
      dayLabel: 'Jour',
      placeLabel: 'Lieu',
      kindLabel: 'Chambre ou excursion',
      whenAll: 'Tous les jours',
      whenToday: 'Aujourd’hui',
      whenTomorrow: 'Demain',
      whenWeek: 'Cette semaine',
      placeAll: 'Tous les lieux',
      kindAll: 'Chambres et excursions',
      kindRoom: 'Chambres et chalets',
      kindTour: 'Excursions',
      heroCta: 'Voir les disponibilités',
      heroCtaCount: (n) => (n === 1 ? 'Voir 1 offre disponible' : `Voir les offres disponibles (${n})`),
      reset: 'Tout afficher',
    },
    board: {
      title: 'Places libres en ce moment',
      lead: 'Hôtels, propriétaires de chalets et organisateurs d’excursions en Laponie finlandaise publient ici leurs disponibilités à prix réduit. Les offres expirées disparaissent aussitôt.',
      hotelsTitle: 'Chambres et chalets disponibles',
      hotelsLead: 'Les hébergements publient eux-mêmes leurs nuits libres. Vous réservez directement auprès de l’établissement.',
      activitiesTitle: 'Places d’excursions disponibles',
      activitiesLead: 'Les organisateurs publient leurs places libres à prix réduit. Horaire, durée et tarif s’affichent avant la réservation.',
      countLabel: (n) => (n === 1 ? '1 offre affichée' : `${n} offres affichées`),
      roomTag: 'Chambre',
      tourTag: 'Excursion',
      whenRow: 'Quand',
      seatsRow: 'Places',
      durationRow: 'Durée',
      noSeatsText: 'Visible à la réservation',
      note: 'Les horaires sont à l’heure de Finlande. Les chambres se réservent directement auprès de l’hébergement et les excursions dans la fenêtre de réservation.',
      showAll: (n) => `Tout afficher (${n})`,
    },
    empty: {
      title: 'Aucune place libre pour le moment',
      lead: 'Les hôtels, chalets et organisateurs publient ici leurs chambres et places dès qu’une annulation ou une disponibilité apparaît. Vols non compris.',
      filteredTitle: 'Aucune disponibilité pour ces critères',
      filteredLead: 'Élargissez le jour ou le lieu, ou affichez toutes les disponibilités actuelles.',
      filteredCta: 'Voir toutes les disponibilités',
      appTitle: 'Recevoir une alerte dès qu’une place se libère ?',
      appLead: 'Dans l’application gratuite LaplandVibes, vous pouvez activer les alertes de dernière minute pour votre destination. Elles sont désactivées par défaut.',
      appCta: 'Ouvrir l’application gratuite',
    },
    demo: {
      banner: 'Offres d’exemple pour l’aperçu. Ces cartes présentent la mise en page avant l’ouverture des annonces réelles et ne sont pas à vendre.',
      badge: 'Exemple',
      showEmpty: 'Voir la liste vide',
      showSamples: 'Voir les exemples',
      clickNote: 'Ceci est un exemple d’aperçu. Une offre réelle ouvre la réservation directe.',
    },
    how: {
      title: 'Comment fonctionnent les places de dernière minute',
      lead: 'Les professionnels publient eux-mêmes leurs places à prix réduit. Les départs libres sont lus dans les calendriers de réservation des organisateurs.',
      steps: [
        {
          title: 'Le professionnel publie sa place à prix réduit',
          body: 'Lorsqu’une chambre se libère après une annulation ou qu’un départ compte encore des sièges vides, l’entreprise publie son tarif réduit ici.',
        },
        {
          title: 'Le prix normal est toujours affiché à côté',
          body: 'Le prix barré correspond toujours au tarif normal du prestataire. Le nombre de places restantes n’apparaît que lorsqu’il provient du calendrier.',
        },
        {
          title: 'Vous savez qui vend avant de réserver',
          body: 'Une chambre à prix réduit se réserve auprès de l’hébergement et une excursion à prix réduit dans la fenêtre de réservation. Les départs au prix normal se réservent sur GetYourGuide. Les vols ne sont pas inclus.',
        },
      ],
    },
    browse: {
      title: 'Voir les chambres et les excursions séparément',
      lead: 'Accédez uniquement aux hébergements ou uniquement aux excursions.',
      hotelsTitle: 'Chambres et chalets en promotion',
      hotelsBody: 'Les hébergements publient leurs nuits libres ici. Vous réservez directement auprès de l’établissement.',
      hotelsCta: 'Voir les hébergements',
      activitiesTitle: 'Excursions avec places libres',
      activitiesBody: 'Safaris en huskies, motoneige, fermes de rennes et sorties aurores boréales à prix réduit.',
      activitiesCta: 'Voir les excursions',
      otherTitle: 'Autres pages du site',
    },
    hotelsGuide: {
      title: 'À savoir sur les nuits de dernière minute en Laponie',
      lead: 'Une offre directe d’un hôtel ou chalet diffère d’un comparateur classique.',
      cards: [
        {
          title: 'Réservation directe auprès de l’hébergement',
          body: 'Chaque carte renvoie vers le site ou le téléphone de l’établissement. Le paiement et les conditions sont convenus directement avec l’hôte.',
        },
        {
          title: 'Prix normal et prix de l’offre côte à côte',
          body: 'Le tarif normal du propriétaire figure à côté du prix réduit par nuit ou par séjour. Les offres expirées disparaissent automatiquement.',
        },
        {
          title: 'Filtrage par date et destination',
          body: 'Filtrez les disponibilités à Rovaniemi, Levi, Ruka, Ylläs, Saariselkä et Inari sans parcourir des dates complètes.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Ce que vous voyez avant de réserver une sortie',
      lead: 'Chaque carte affiche les informations essentielles dès le premier coup d’œil.',
      cards: [
        {
          title: 'Horaire de départ et durée à l’heure locale',
          body: 'Vous vérifiez aussitôt le jour, l’heure finlandaise et la durée pour savoir si la sortie s’intègre à votre journée.',
        },
        {
          title: 'Nombre de places issu du calendrier',
          body: 'Lorsqu’un nombre de places restantes est indiqué, il provient directement du calendrier de réservation.',
        },
        {
          title: 'Réduction sur le tarif normal de l’opérateur',
          body: 'Le prix comparé est toujours le tarif habituel de l’organisateur. Dès que le départ est complet ou passé, l’annonce est retirée.',
        },
      ],
    },
    faq: {
      title: 'Questions fréquentes',
      lead: 'Réponses claires sur les chambres et excursions de dernière minute en Laponie finlandaise.',
      items: [
        {
          q: 'Peut-on réserver la Laponie à la dernière minute ?',
          a: 'Oui. Les hôtels et chalets reçoivent des annulations toute la saison et les organisateurs ont souvent quelques places disponibles peu avant le départ. Hors vacances de Noël et de février, le choix est plus large.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Quelle est la période la moins chère pour aller en Laponie ?',
          a: 'Les chambres d’hôtel en Laponie sont les moins chères de mai à août, environ 100 euros la nuit en moyenne. Le mois d’hiver le plus avantageux est avril, avec 145 euros en moyenne. Décembre est le plus cher. Les chiffres viennent de l’institut finlandais de statistique.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Les vols sont-ils inclus dans ces offres ?',
          a: 'Non. Ce site recense uniquement les chambres, chalets et places d’excursions publiés par des prestataires en Laponie. Les vols se réservent à part.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Qui gère la réservation et le paiement ?',
          a: 'Pour les hébergements, vous réservez et payez directement auprès de l’établissement. Pour les excursions, tout se déroule dans la fenêtre de réservation avec les conditions visibles avant validation.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Autres guides du réseau LaplandVibes',
      lead: 'Préparez la suite de votre séjour en Laponie finlandaise.',
      stays: { name: 'LaplandStays', body: 'Comparer régions, hôtels, igloos de verre et chalets.' },
      activities: { name: 'LaplandActivities', body: 'Toutes les excursions et safaris par destination.' },
      hub: { name: 'LaplandVibes', body: 'Guide complet, carte, météo et aurores boréales.' },
    },
    creditsSummary: (n) => `Crédits photo (${n})`,
    newsletterIntro: 'Je partage les meilleures périodes pour visiter la Laponie finlandaise et où trouver de bons tarifs.',
  },

  es: {
    navMenu: 'Menú',
    navClose: 'Cerrar menú',
    skipToList: 'Ir a las ofertas',
    filter: {
      dayLabel: 'Día',
      placeLabel: 'Lugar',
      kindLabel: 'Alojamiento o tour',
      whenAll: 'Cualquier día',
      whenToday: 'Hoy',
      whenTomorrow: 'Mañana',
      whenWeek: 'Esta semana',
      placeAll: 'Todos los lugares',
      kindAll: 'Habitaciones y tours',
      kindRoom: 'Habitaciones y cabañas',
      kindTour: 'Excursiones',
      heroCta: 'Ver plazas libres',
      heroCtaCount: (n) => (n === 1 ? 'Ver 1 oferta libre' : `Ver ofertas libres (${n})`),
      reset: 'Ver todo',
    },
    board: {
      title: 'Plazas libres ahora mismo',
      lead: 'Hoteles, propietarios de cabañas y organizadores de la Laponia finlandesa publican aquí sus plazas libres con descuento. Las ofertas caducadas desaparecen al instante.',
      hotelsTitle: 'Habitaciones y cabañas disponibles',
      hotelsLead: 'Los alojamientos publican aquí sus noches libres. Usted reserva directamente con el alojamiento.',
      activitiesTitle: 'Plazas libres en excursiones',
      activitiesLead: 'Los organizadores publican sus plazas libres con descuento. Verá hora de salida, duración y precio antes de reservar.',
      countLabel: (n) => (n === 1 ? '1 oferta visible' : `${n} ofertas visibles`),
      roomTag: 'Alojamiento',
      tourTag: 'Tour',
      whenRow: 'Cuándo',
      seatsRow: 'Plazas',
      durationRow: 'Duración',
      noSeatsText: 'Visible al reservar',
      note: 'Todos los horarios están en hora de Finlandia. Las habitaciones se reservan directamente con el alojamiento y las excursiones en la ventana de reserva.',
      showAll: (n) => `Ver todo (${n})`,
    },
    empty: {
      title: 'Ahora mismo no hay plazas libres',
      lead: 'Hoteles, propietarios de cabañas y organizadores de excursiones publican aquí sus huecos libres en cuanto surge una cancelación o una salida disponible. Vuelos no incluidos.',
      filteredTitle: 'No hay plazas libres con este filtro',
      filteredLead: 'Pruebe con otro día o destino, o muestre todas las plazas disponibles.',
      filteredCta: 'Ver todas las plazas libres',
      appTitle: '¿Quiere recibir un aviso cuando queden plazas libres?',
      appLead: 'En la aplicación gratuita LaplandVibes puede activar avisos de última hora para su destino. Vienen desactivados por defecto.',
      appCta: 'Abrir la aplicación gratuita',
    },
    demo: {
      banner: 'Ofertas de ejemplo para vista previa. Muestran el diseño antes de activar los anuncios reales y no están a la venta.',
      badge: 'Ejemplo',
      showEmpty: 'Ver lista vacía',
      showSamples: 'Ver ejemplos',
      clickNote: 'Esta es una oferta de ejemplo. Una oferta real abre la reserva directa.',
    },
    how: {
      title: 'Cómo funcionan las plazas de última hora',
      lead: 'Los propios negocios publican sus plazas con descuento. Las salidas libres se consultan en los calendarios de reserva de los organizadores.',
      steps: [
        {
          title: 'El negocio publica su plaza con descuento',
          body: 'Cuando se cancela una noche o quedan plazas sin ocupar en una excursión, el proveedor la publica aquí con descuento.',
        },
        {
          title: 'El precio normal aparece siempre al lado',
          body: 'El precio tachado es siempre la tarifa habitual del negocio. El número de plazas restantes solo aparece si procede del calendario.',
        },
        {
          title: 'Antes de reservar ve quién vende',
          body: 'La habitación con descuento se reserva con el alojamiento y la excursión con descuento, en la ventana de reserva. Las salidas al precio normal se reservan en GetYourGuide. Los vuelos no están incluidos.',
        },
      ],
    },
    browse: {
      title: 'Ver habitaciones y excursiones por separado',
      lead: 'Consulte solo alojamientos o solo excursiones en su propia página.',
      hotelsTitle: 'Habitaciones y cabañas con descuento',
      hotelsBody: 'Hoteles y cabañas publican aquí sus noches disponibles. Reserva directa con el alojamiento.',
      hotelsCta: 'Ver ofertas de alojamiento',
      activitiesTitle: 'Excursiones con plazas libres',
      activitiesBody: 'Safaris en husky, motonieve, granjas de renos y auroras con hora de salida, duración y precio claros.',
      activitiesCta: 'Ver ofertas de excursiones',
      otherTitle: 'Otras páginas del sitio',
    },
    hotelsGuide: {
      title: 'Qué conviene saber sobre alojamientos de última hora en Laponia',
      lead: 'Una oferta directa del alojamiento funciona de forma distinta a un comparador.',
      cards: [
        {
          title: 'Reserva directa con el alojamiento',
          body: 'Cada tarjeta lleva a la web o al teléfono del hotel o cabaña. Pago y condiciones se tratan directamente con el anfitrión.',
        },
        {
          title: 'Precio normal y precio de la oferta uno al lado del otro',
          body: 'Verá el precio habitual junto a la oferta por noche o estancia. Las fechas pasadas se retiran solas.',
        },
        {
          title: 'Filtre por fecha y destino',
          body: 'Busque noches libres en Rovaniemi, Levi, Ruka, Ylläs, Saariselkä e Inari sin perder tiempo con fechas completas.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Qué verá antes de reservar una excursión',
      lead: 'Cada tarjeta muestra los datos esenciales de forma clara.',
      cards: [
        {
          title: 'Hora de salida y duración en hora finlandesa',
          body: 'Comprobará de inmediato el día, la hora de inicio y la duración para encajar la actividad en su viaje.',
        },
        {
          title: 'Plazas reales desde el calendario',
          body: 'Cuando aparece un número de plazas disponibles, procede directamente del calendario de reservas.',
        },
        {
          title: 'Descuento sobre la tarifa real del organizador',
          body: 'El precio de referencia es siempre la tarifa normal del proveedor. Al llenarse o comenzar la salida, la oferta desaparece.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      lead: 'Respuestas claras sobre habitaciones y excursiones de última hora en Laponia.',
      items: [
        {
          q: '¿Se puede reservar Laponia a última hora?',
          a: 'Sí. Los hoteles y cabañas reciben cancelaciones toda la temporada y muchas excursiones tienen plazas sueltas antes de salir. Fuera de Navidad y febrero suele haber más opciones.',
          links: ['hotels', 'activities'],
        },
        {
          q: '¿Cuál es la época más barata para viajar a Laponia?',
          a: 'Las habitaciones de hotel en Laponia son más baratas de mayo a agosto, unos 100 euros por noche de media. El mes de invierno más barato es abril, con 145 euros de media. Diciembre es el más caro. Los datos son del instituto de estadística de Finlandia.',
          links: ['stays', 'hotels'],
        },
        {
          q: '¿Incluyen vuelos estas ofertas?',
          a: 'No. Aquí solo aparecen habitaciones, cabañas y plazas de excursiones publicadas por proveedores locales en Laponia. Los vuelos se reservan aparte.',
          links: ['hotels', 'activities'],
        },
        {
          q: '¿Con quién realizo la reserva y el pago?',
          a: 'El alojamiento se reserva y paga directamente con el hotel o cabaña. Las excursiones se reservan en su ventana de reserva, donde verá pagos y condiciones antes de confirmar.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Más sitios de la red LaplandVibes',
      lead: 'Complete el resto de su viaje por la Laponia finlandesa.',
      stays: { name: 'LaplandStays', body: 'Compare regiones, hoteles, iglús de cristal y cabañas.' },
      activities: { name: 'LaplandActivities', body: 'Todas las excursiones y safaris por localidad.' },
      hub: { name: 'LaplandVibes', body: 'Guía de viaje, mapa, clima y auroras boreales.' },
    },
    creditsSummary: (n) => `Créditos de fotos (${n})`,
    newsletterIntro: 'Le cuento qué épocas convienen más para viajar a Laponia y dónde encontrar buenos precios.',
  },

  it: {
    navMenu: 'Menu',
    navClose: 'Chiudi menu',
    skipToList: 'Vai alle offerte',
    filter: {
      dayLabel: 'Giorno',
      placeLabel: 'Località',
      kindLabel: 'Camera o escursione',
      whenAll: 'Tutti i giorni',
      whenToday: 'Oggi',
      whenTomorrow: 'Domani',
      whenWeek: 'Questa settimana',
      placeAll: 'Tutte le località',
      kindAll: 'Camere ed escursioni',
      kindRoom: 'Camere e baite',
      kindTour: 'Escursioni',
      heroCta: 'Vedi posti liberi',
      heroCtaCount: (n) => (n === 1 ? 'Mostra 1 offerta libera' : `Mostra offerte libere (${n})`),
      reset: 'Mostra tutto',
    },
    board: {
      title: 'Posti liberi in questo momento',
      lead: 'Hotel, proprietari di baite e organizzatori della Lapponia finlandese pubblicano qui camere e posti liberi a prezzo ridotto. Le offerte scadute scompaiono subito.',
      hotelsTitle: 'Camere e baite disponibili ora',
      hotelsLead: 'Le strutture pubblicano qui le notti libere. Si prenota direttamente con la struttura.',
      activitiesTitle: 'Posti liberi per escursioni ora',
      activitiesLead: 'Gli organizzatori pubblicano qui i posti liberi con sconto. Orario, durata e prezzo sono visibili prima della prenotazione.',
      countLabel: (n) => (n === 1 ? '1 offerta visibile' : `${n} offerte visibili`),
      roomTag: 'Camera',
      tourTag: 'Escursione',
      whenRow: 'Quando',
      seatsRow: 'Posti',
      durationRow: 'Durata',
      noSeatsText: 'Visibile in prenotazione',
      note: 'Gli orari seguono l’ora finlandese. Le camere si prenotano direttamente con la struttura e le escursioni nella finestra di prenotazione.',
      showAll: (n) => `Mostra tutto (${n})`,
    },
    empty: {
      title: 'Al momento non ci sono posti liberi',
      lead: 'Hotel, baite e organizzatori pubblicano qui camere e posti liberi non appena arrivano cancellazioni o disponibilità. Voli non inclusi.',
      filteredTitle: 'Nessun posto libero con questi filtri',
      filteredLead: 'Provi un altro giorno o un’altra località, oppure visualizzi tutti i posti disponibili.',
      filteredCta: 'Mostra tutti i posti liberi',
      appTitle: 'Vuole una notifica quando si liberano posti?',
      appLead: 'Nell’app gratuita LaplandVibes può attivare gli avvisi last minute per la Sua destinazione. Gli avvisi sono disattivati di default.',
      appCta: 'Apri l’app gratuita',
    },
    demo: {
      banner: 'Offerte di esempio per l’anteprima. Queste schede mostrano la struttura prima dell’avvio degli annunci reali e non sono acquistabili.',
      badge: 'Esempio',
      showEmpty: 'Mostra lista vuota',
      showSamples: 'Mostra esempi',
      clickNote: 'Questa è una scheda di esempio. Un’offerta reale apre la prenotazione diretta.',
    },
    how: {
      title: 'Come funzionano i posti last minute',
      lead: 'Gli operatori pubblicano da soli i posti a prezzo ridotto. Le partenze libere vengono lette dai calendari di prenotazione degli organizzatori.',
      steps: [
        {
          title: 'L’operatore pubblica il posto a prezzo ridotto',
          body: 'Quando una camera si libera per una disdetta o un’escursione ha ancora posti, la struttura la inserisce qui a prezzo ridotto.',
        },
        {
          title: 'Il prezzo normale è sempre indicato accanto',
          body: 'Il prezzo barrato è sempre la tariffa normale dell’operatore. I posti rimasti compaiono solo se provengono dal calendario.',
        },
        {
          title: 'Prima di prenotare vede chi vende',
          body: 'La camera a prezzo ridotto si prenota con la struttura e l’escursione a prezzo ridotto nella finestra di prenotazione. Le partenze a prezzo normale si prenotano su GetYourGuide. I voli non sono inclusi.',
        },
      ],
    },
    browse: {
      title: 'Vedi camere ed escursioni separatamente',
      lead: 'Consulti solo gli alloggi o solo le escursioni nelle rispettive pagine.',
      hotelsTitle: 'Camere e baite a prezzo ridotto',
      hotelsBody: 'Hotel e baite pubblicano qui le loro notti libere. Prenotazione diretta con la struttura.',
      hotelsCta: 'Vedi offerte alloggi',
      activitiesTitle: 'Escursioni con posti liberi',
      activitiesBody: 'Safari con husky, motoslitta, fattorie di renne e aurore con orario, durata e prezzo chiari.',
      activitiesCta: 'Vedi offerte escursioni',
      otherTitle: 'Altre pagine del sito',
    },
    hotelsGuide: {
      title: 'Cosa sapere sugli alloggi last minute in Lapponia',
      lead: 'Un’offerta diretta della struttura funziona diversamente dai soliti comparatori.',
      cards: [
        {
          title: 'Prenotazione diretta con la struttura',
          body: 'Ogni scheda rimanda al sito o al telefono della struttura. Pagamento e condizioni sono gestiti direttamente con l’ospitante.',
        },
        {
          title: 'Prezzo normale e prezzo dell’offerta affiancati',
          body: 'Accanto al prezzo scontato per notte o soggiorno compare sempre la tariffa normale. Le offerte scadute scompaiono automaticamente.',
        },
        {
          title: 'Filtra per giorno e località',
          body: 'Cerchi camere e baite a Rovaniemi, Levi, Ruka, Ylläs, Saariselkä e Inari senza date già esaurite.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Cosa vede prima di prenotare un’escursione',
      lead: 'Ogni scheda mostra subito le informazioni principali.',
      cards: [
        {
          title: 'Orario di partenza e durata in ora locale',
          body: 'Vede subito giorno, orario finlandese e durata per capire se l’uscita rientra nel Suo programma.',
        },
        {
          title: 'Posti reali dal calendario',
          body: 'Quando compare il numero di posti rimasti, arriva direttamente dal calendario di prenotazione.',
        },
        {
          title: 'Sconto sulla tariffa reale dell’operatore',
          body: 'Il prezzo di confronto è quello normalmente applicato dall’organizzatore. A posti esauriti l’offerta si rimuove da sola.',
        },
      ],
    },
    faq: {
      title: 'Domande frequenti',
      lead: 'Risposte dirette su camere ed escursioni last minute nella Lapponia finlandese.',
      items: [
        {
          q: 'Si può prenotare la Lapponia all’ultimo momento?',
          a: 'Sì. Hotel e baite ricevono cancellazioni per tutta la stagione e molti tour hanno posti liberi prima della partenza. Fuori da Natale e febbraio la scelta è più ampia.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Qual è il periodo più economico per andare in Lapponia?',
          a: 'In Lapponia le camere d’hotel costano meno da maggio ad agosto, in media circa 100 euro a notte. Il mese invernale più conveniente è aprile, con 145 euro in media. Dicembre è il più caro. I dati sono dell’istituto di statistica finlandese.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'I voli sono inclusi in queste offerte?',
          a: 'No. Qui compaiono solo camere, baite e posti per escursioni pubblicati dagli operatori in Lapponia. I voli si prenotano separatamente.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Chi gestisce prenotazione e pagamento?',
          a: 'Per gli alloggi si prenota e si paga direttamente con la struttura. Per le escursioni la prenotazione avviene nella finestra dedicata con condizioni chiare prima della conferma.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Altri siti della rete LaplandVibes',
      lead: 'Pianifichi il resto del viaggio nella Lapponia finlandese.',
      stays: { name: 'LaplandStays', body: 'Confronti zone, hotel, igloo di vetro e baite.' },
      activities: { name: 'LaplandActivities', body: 'Tutte le escursioni e i safari per località.' },
      hub: { name: 'LaplandVibes', body: 'Guida completa, mappa, meteo e aurora boreale.' },
    },
    creditsSummary: (n) => `Crediti fotografici (${n})`,
    newsletterIntro: 'Condivido i periodi migliori per visitare la Lapponia finlandese e dove trovare buoni prezzi.',
  },

  nl: {
    navMenu: 'Menu',
    navClose: 'Menu sluiten',
    skipToList: 'Naar de aanbiedingen',
    filter: {
      dayLabel: 'Dag',
      placeLabel: 'Plaats',
      kindLabel: 'Kamer of excursie',
      whenAll: 'Alle dagen',
      whenToday: 'Vandaag',
      whenTomorrow: 'Morgen',
      whenWeek: 'Deze week',
      placeAll: 'Alle plaatsen',
      kindAll: 'Kamers en excursies',
      kindRoom: 'Kamers en huisjes',
      kindTour: 'Excursies',
      heroCta: 'Bekijk vrije plekken',
      heroCtaCount: (n) => (n === 1 ? 'Toon 1 vrije plek' : `Toon vrije plekken (${n})`),
      reset: 'Alles tonen',
    },
    board: {
      title: 'Vrije plekken op dit moment',
      lead: 'Hotels, verhuurders van huisjes en organisatoren in Fins Lapland plaatsen hier vrije kamers en plekken met korting. Verlopen aanbiedingen verdwijnen meteen.',
      hotelsTitle: 'Vrije kamers en huisjes op dit moment',
      hotelsLead: 'Accommodaties plaatsen hier zelf hun beschikbare nachten. U boekt rechtstreeks bij de accommodatie.',
      activitiesTitle: 'Vrije excursieplekken op dit moment',
      activitiesLead: 'Organisatoren plaatsen hier hun vrije plekken met korting. Vertrektijd, duur en prijs ziet u voordat u boekt.',
      countLabel: (n) => (n === 1 ? '1 aanbieding zichtbaar' : `${n} aanbiedingen zichtbaar`),
      roomTag: 'Kamer',
      tourTag: 'Excursie',
      whenRow: 'Wanneer',
      seatsRow: 'Plekken',
      durationRow: 'Duur',
      noSeatsText: 'Zichtbaar bij boeken',
      note: 'Alle tijden zijn in Finse tijd. Kamers boekt u rechtstreeks bij de accommodatie en excursies in het boekingsvenster. De normale prijs is altijd de eigen prijs van de aanbieder.',
      showAll: (n) => `Alles tonen (${n})`,
    },
    empty: {
      title: 'Er zijn nu geen vrije plekken',
      lead: 'Hotels, verhuurders van huisjes en organisatoren plaatsen hier vrije kamers en plekken zodra er annuleringen of open plaatsen ontstaan. Zonder vlucht.',
      filteredTitle: 'Geen vrije plekken voor deze selectie',
      filteredLead: 'Kies een bredere dag of plaats, of bekijk alle beschikbare plekken.',
      filteredCta: 'Toon alle vrije plekken',
      appTitle: 'Een melding ontvangen zodra er plekken vrijkomen?',
      appLead: 'In de gratis LaplandVibes-app kunt u lastminute-meldingen voor uw bestemming aanzetten. Meldingen staan standaard uit.',
      appCta: 'Open de gratis app',
    },
    demo: {
      banner: 'Voorbeeldaanbiedingen voor deze voorvertoning. Deze kaarten tonen de opzet voordat echte aanbiedingen live gaan en zijn niet te koop.',
      badge: 'Voorbeeld',
      showEmpty: 'Toon lege lijst',
      showSamples: 'Toon voorbeelden',
      clickNote: 'Dit is een voorbeeldaanbieding. Een echte aanbieding opent de directe boeking.',
    },
    how: {
      title: 'Zo werken lastminute-plekken',
      lead: 'Aanbieders plaatsen plekken met korting zelf. De vrije excursies worden gelezen uit de boekingskalenders van de organisatoren.',
      steps: [
        {
          title: 'De aanbieder plaatst de plek met korting',
          body: 'Komt er een kamer vrij door een annulering of blijven er plaatsen over op een tocht, dan zet de aanbieder die hier met korting neer.',
        },
        {
          title: 'De normale prijs staat altijd ernaast',
          body: 'De doorgestreepte prijs is altijd het eigen normale tarief van de aanbieder. Resterende plaatsen verschijnen alleen wanneer het aantal uit de boekingskalender komt.',
        },
        {
          title: 'U ziet voor het boeken wie verkoopt',
          body: 'Een kamer met korting boekt u bij de accommodatie en een excursie met korting in het boekingsvenster. Excursies voor de normale prijs boekt u bij GetYourGuide. Vluchten zijn niet inbegrepen.',
        },
      ],
    },
    browse: {
      title: 'Bekijk kamers en excursies apart',
      lead: 'Open alleen accommodaties of alleen excursies op hun eigen pagina.',
      hotelsTitle: 'Kamers en huisjes met korting',
      hotelsBody: 'Hotels en verhuurders plaatsen hier zelf vrije nachten. U boekt rechtstreeks bij de accommodatie.',
      hotelsCta: 'Bekijk hotelaanbiedingen',
      activitiesTitle: 'Excursies met vrije plekken',
      activitiesBody: 'Huskysafari’s, sneeuwscootertochten, rendierbezoeken en noorderlichttochten met korting.',
      activitiesCta: 'Bekijk excursie-aanbiedingen',
      otherTitle: 'Overige pagina’s op deze site',
    },
    hotelsGuide: {
      title: 'Wat u moet weten over lastminute-overnachtingen in Lapland',
      lead: 'Een directe aanbieding van de accommodatie werkt anders dan een gewone vergelijkingssite.',
      cards: [
        {
          title: 'Rechtstreeks boeken bij de accommodatie',
          body: 'Elke kaart verwijst naar de eigen boekingspagina of het telefoonnummer van de accommodatie. Betaling en voorwaarden regelt u direct met de verhuurder.',
        },
        {
          title: 'Normale prijs en actieprijs naast elkaar',
          body: 'U ziet de reguliere prijs naast het lastminute-tarief per nacht of verblijf. Verlopen aanbiedingen verdwijnen vanzelf.',
        },
        {
          title: 'Filter op dag en bestemming',
          body: 'Zoek vrije kamers en huisjes in Rovaniemi, Levi, Ruka, Ylläs, Saariselkä en Inari zonder volgeboekte data.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Wat u ziet voordat u een excursie boekt',
      lead: 'Elke kaart toont de belangrijkste gegevens direct overzichtelijk.',
      cards: [
        {
          title: 'Vertrektijd en duur in Finse tijd',
          body: 'U ziet meteen dag, vertrektijd en lengte van de tocht zodat u snel ziet of deze in uw planning past.',
        },
        {
          title: 'Werkelijk aantal plekken uit de kalender',
          body: 'Wanneer resterende plaatsen worden vermeld, komt dat aantal direct uit de boekingskalender.',
        },
        {
          title: 'Korting op het eigen tarief van de aanbieder',
          body: 'De vergelijkingsprijs is altijd het normale tarief van de organisator. Zodra een tocht vol is of start, verdwijnt het aanbod.',
        },
      ],
    },
    faq: {
      title: 'Veelgestelde vragen',
      lead: 'Duidelijke antwoorden over lastminute-kamers en excursies in Fins Lapland.',
      items: [
        {
          q: 'Kunt u Lapland last minute boeken?',
          a: 'Ja. Hotels en huisjes krijgen het hele seizoen annuleringen en bij excursies blijven vaak losse plekken over voor vertrek. Buiten kerst en februari is het aanbod doorgaans het ruimst.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Wanneer is Lapland het goedkoopst?',
          a: 'Hotelkamers in Lapland zijn van mei tot en met augustus het goedkoopst, gemiddeld ongeveer 100 euro per nacht. De voordeligste wintermaand is april, met gemiddeld 145 euro. December is het duurst. De cijfers komen van het Finse bureau voor de statistiek.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Zijn vluchten inbegrepen bij deze aanbiedingen?',
          a: 'Nee. Hier staan alleen vrije kamers, huisjes en excursieplekken van aanbieders in Lapland. Vluchten boekt u apart.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Bij wie boek en betaal ik?',
          a: 'Kamers en huisjes boekt en betaalt u rechtstreeks bij de accommodatie. Excursies boekt u in het boekingsvenster waar betaalmethoden en voorwaarden vooraf zichtbaar zijn.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Meer sites van het LaplandVibes-netwerk',
      lead: 'Plan de rest van uw reis door Fins Lapland met onze andere gidsen.',
      stays: { name: 'LaplandStays', body: 'Vergelijk regio’s, hotels, glazen iglo’s en huisjes.' },
      activities: { name: 'LaplandActivities', body: 'Alle safari’s, excursies en activiteiten per plaats.' },
      hub: { name: 'LaplandVibes', body: 'Volledige reisgids, kaart, weer en noorderlicht.' },
    },
    creditsSummary: (n) => `Fotocredits (${n})`,
    newsletterIntro: 'Ik deel wanneer een reis naar Fins Lapland het beste uitkomt en waar u scherpe prijzen vindt.',
  },

  'pt-BR': {
    navMenu: 'Menu',
    navClose: 'Fechar menu',
    skipToList: 'Ir para as ofertas',
    filter: {
      dayLabel: 'Dia',
      placeLabel: 'Lugar',
      kindLabel: 'Quarto ou passeio',
      whenAll: 'Todos os dias',
      whenToday: 'Hoje',
      whenTomorrow: 'Amanhã',
      whenWeek: 'Esta semana',
      placeAll: 'Todos os lugares',
      kindAll: 'Quartos e passeios',
      kindRoom: 'Quartos e cabanas',
      kindTour: 'Passeios',
      heroCta: 'Ver vagas livres',
      heroCtaCount: (n) => (n === 1 ? 'Mostrar 1 vaga livre' : `Mostrar vagas livres (${n})`),
      reset: 'Mostrar tudo',
    },
    board: {
      title: 'Vagas livres agora',
      lead: 'Hotéis, donos de cabanas e operadores da Lapônia finlandesa publicam aqui quartos e vagas livres com desconto. Ofertas encerradas saem da lista na hora.',
      hotelsTitle: 'Quartos e cabanas disponíveis agora',
      hotelsLead: 'As hospedagens publicam aqui as noites livres. Você reserva diretamente com o local.',
      activitiesTitle: 'Vagas de passeios disponíveis agora',
      activitiesLead: 'Os operadores publicam aqui vagas livres com desconto. Horário, duração e preço aparecem antes da reserva.',
      countLabel: (n) => (n === 1 ? '1 oferta visível' : `${n} ofertas visíveis`),
      roomTag: 'Quarto',
      tourTag: 'Passeio',
      whenRow: 'Quando',
      seatsRow: 'Vagas',
      durationRow: 'Duração',
      noSeatsText: 'Visível na reserva',
      note: 'Todos os horários seguem o fuso da Finlândia. Quartos são reservados diretamente com a hospedagem e passeios na janela de reserva.',
      showAll: (n) => `Mostrar tudo (${n})`,
    },
    empty: {
      title: 'Não há vagas livres no momento',
      lead: 'Hotéis, cabanas e operadores da Lapônia finlandesa publicam aqui vagas e noites livres assim que surgem cancelamentos ou horários abertos. Voos não incluídos.',
      filteredTitle: 'Nenhuma vaga livre com estes filtros',
      filteredLead: 'Tente outro dia ou destino, ou veja todas as vagas disponíveis no momento.',
      filteredCta: 'Ver todas as vagas livres',
      appTitle: 'Quer receber aviso quando surgirem vagas?',
      appLead: 'No aplicativo gratuito LaplandVibes você pode ativar alertas de última hora para o seu destino. Os alertas vêm desligados por padrão.',
      appCta: 'Abrir aplicativo gratuito',
    },
    demo: {
      banner: 'Ofertas de exemplo para prévia. Estes cartões mostram o visual antes da abertura das ofertas reais e não estão à venda.',
      badge: 'Exemplo',
      showEmpty: 'Ver lista vazia',
      showSamples: 'Ver exemplos',
      clickNote: 'Esta é uma oferta de exemplo da prévia. Uma oferta real abre a reserva direta.',
    },
    how: {
      title: 'Como funcionam as vagas de última hora',
      lead: 'As próprias empresas publicam as vagas com desconto. As saídas livres são consultadas nos calendários de reserva dos operadores.',
      steps: [
        {
          title: 'A empresa publica a vaga com desconto',
          body: 'Quando um quarto libera por cancelamento ou um passeio tem assentos vagos, o operador publica aqui com desconto.',
        },
        {
          title: 'O preço normal aparece sempre ao lado',
          body: 'O preço riscado é sempre a tarifa normal da empresa. Vagas restantes só aparecem quando vêm direto do calendário.',
        },
        {
          title: 'Antes de reservar, você vê quem vende',
          body: 'O quarto com desconto é reservado com a hospedagem e o passeio com desconto, na janela de reserva. As saídas pelo preço normal são reservadas na GetYourGuide. Voos não estão incluídos.',
        },
      ],
    },
    browse: {
      title: 'Ver quartos e passeios separadamente',
      lead: 'Acesse somente hospedagens ou somente passeios em páginas dedicadas.',
      hotelsTitle: 'Quartos e cabanas com desconto',
      hotelsBody: 'Hotéis e cabanas anunciam aqui noites livres. Você reserva diretamente com a hospedagem.',
      hotelsCta: 'Ver ofertas de hospedagem',
      activitiesTitle: 'Passeios com vagas livres',
      activitiesBody: 'Safáris de husky, snowmobile, renas e aurora com horário, duração e preço antes da reserva.',
      activitiesCta: 'Ver ofertas de passeios',
      otherTitle: 'Outras páginas deste site',
    },
    hotelsGuide: {
      title: 'O que saber sobre hospedagens de última hora na Lapônia',
      lead: 'Uma oferta direta do hotel ou cabana funciona diferente de comparadores comuns.',
      cards: [
        {
          title: 'Reserva direta com a hospedagem',
          body: 'Cada cartão leva ao site ou telefone do local. Pagamento e regras de cancelamento são tratados direto com o anfitrião.',
        },
        {
          title: 'Preço normal e preço da oferta lado a lado',
          body: 'Você vê o valor normal ao lado da tarifa de última hora por noite ou estadia. Ofertas vencidas saem automaticamente.',
        },
        {
          title: 'Filtre por dia e destino',
          body: 'Encontre noites livres em Rovaniemi, Levi, Ruka, Ylläs, Saariselkä e Inari sem datas esgotadas.',
        },
      ],
    },
    activitiesGuide: {
      title: 'O que você vê antes de reservar um passeio',
      lead: 'Cada cartão traz os detalhes essenciais de forma direta.',
      cards: [
        {
          title: 'Horário de saída e duração no fuso da Finlândia',
          body: 'Você confere logo o dia, o horário e a duração para ver se o passeio cabe no seu roteiro.',
        },
        {
          title: 'Vagas reais do calendário',
          body: 'Quando o cartão mostra quantas vagas restam, o número vem direto do calendário de reservas.',
        },
        {
          title: 'Desconto sobre a tarifa real do operador',
          body: 'O preço de referência é sempre o valor normal da empresa. Quando lota ou começa, a oferta sai da lista.',
        },
      ],
    },
    faq: {
      title: 'Perguntas frequentes',
      lead: 'Respostas diretas sobre quartos e passeios de última hora na Lapônia finlandesa.',
      items: [
        {
          q: 'É possível reservar a Lapônia de última hora?',
          a: 'Sim. Hotéis e cabanas recebem cancelamentos durante toda a temporada e passeios costumam ter vagas soltas antes da saída. Fora do Natal e de fevereiro há mais opções.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Qual é a época mais barata para viajar para a Lapônia?',
          a: 'Os quartos de hotel na Lapônia são mais baratos de maio a agosto, em média cerca de 100 euros por noite. O mês de inverno mais em conta é abril, com 145 euros em média. Dezembro é o mais caro. Os números são do instituto de estatística da Finlândia.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Voos estão incluídos nessas ofertas?',
          a: 'Não. Aqui aparecem apenas quartos, cabanas e vagas de passeios anunciados por empresas da Lapônia. Voos são reservados à parte.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Quem cuida da reserva e do pagamento?',
          a: 'Para quartos e cabanas, você reserva e paga diretamente à hospedagem. Para passeios, a reserva acontece na janela de reserva com todas as regras visíveis antes de confirmar.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Mais sites da rede LaplandVibes',
      lead: 'Planeje o restante da sua viagem pela Lapônia finlandesa.',
      stays: { name: 'LaplandStays', body: 'Compare regiões, hotéis, iglus de vidro e cabanas.' },
      activities: { name: 'LaplandActivities', body: 'Todos os safáris e passeios por cidade.' },
      hub: { name: 'LaplandVibes', body: 'Guia completo, mapa, clima e aurora boreal.' },
    },
    creditsSummary: (n) => `Créditos das fotos (${n})`,
    newsletterIntro: 'Compartilho as melhores épocas para conhecer a Lapônia finlandesa e onde encontrar bons preços.',
  },

  ja: {
    navMenu: 'メニュー',
    navClose: 'メニューを閉じる',
    skipToList: '一覧へ進む',
    filter: {
      dayLabel: '日程',
      placeLabel: 'エリア',
      kindLabel: '宿泊またはツアー',
      whenAll: 'すべての日程',
      whenToday: '今日',
      whenTomorrow: '明日',
      whenWeek: '今週',
      placeAll: 'すべてのエリア',
      kindAll: '空室とツアー',
      kindRoom: '空室とコテージ',
      kindTour: '現地ツアー',
      heroCta: '空き枠を見る',
      heroCtaCount: (n) => `空き枠を見る（${n}件）`,
      reset: 'すべて表示',
    },
    board: {
      title: '現在の空き枠一覧',
      lead: 'フィンランド・ラップランドのホテル、コテージ、現地ツアー会社が空き室や空き枠を割引価格で直接掲載しています。終了した割引は自動で消えます。',
      hotelsTitle: '現在の空室とコテージ',
      hotelsLead: '宿泊施設が空室日を直接掲載しています。予約は施設へ直接行います。',
      activitiesTitle: '現在の現地ツアー空き枠',
      activitiesLead: '現地ツアー会社が空き枠を割引価格で掲載しています。出発時刻、所要時間、料金を予約前に確認できます。',
      countLabel: (n) => `${n}件を表示中`,
      roomTag: '宿泊',
      tourTag: 'ツアー',
      whenRow: '日時',
      seatsRow: '空き枠',
      durationRow: '所要時間',
      noSeatsText: '予約画面で確認',
      note: '時刻はすべてフィンランド時間です。宿泊は施設へ直接予約し、ツアーは予約画面から手続きします。通常価格は事業者の正規料金です。',
      showAll: (n) => `すべて表示（${n}件）`,
    },
    empty: {
      title: '現在掲載中の空き枠はありません',
      lead: 'キャンセルや直前の空きが出次第、ラップランドの宿泊施設やツアー会社がこちらに掲載します。航空券は含まれません。',
      filteredTitle: '選択した条件に合う空き枠はありません',
      filteredLead: '日程やエリアを広げるか、現在の全件表示をお試しください。',
      filteredCta: 'すべての空き枠を表示',
      appTitle: '空き枠が出たら通知を受け取りますか',
      appLead: '無料のLaplandVibesアプリでは、滞在エリアの直前割引通知をオンにできます。初期設定はオフなので必要な地域だけ選べます。',
      appCta: '無料アプリを開く',
    },
    demo: {
      banner: 'プレビュー用のサンプル表示です。実際の事業者掲載を開始する前の構成確認用であり、予約はできません。',
      badge: 'サンプル',
      showEmpty: '空の一覧を見る',
      showSamples: 'サンプルを見る',
      clickNote: 'これはプレビュー用のサンプルです。実際の掲載では直接予約画面が開きます。',
    },
    how: {
      title: '直前割引の仕組み',
      lead: '割引枠は事業者が自分で掲載します。ツアーの空き状況は、ツアー会社の予約カレンダーから取得しています。',
      steps: [
        {
          title: '事業者が割引枠を掲載',
          body: 'キャンセルで空いた客室や出発前に残ったツアー枠を、事業者が割引価格で直接掲載します。',
        },
        {
          title: '通常料金を常に並べて表示',
          body: '取り消し線の価格は事業者の通常料金のみを表示します。残席数はカレンダー連動時のみ表示し、期限切れは自動で削除されます。',
        },
        {
          title: '予約前に販売元がわかります',
          body: '割引の客室は宿泊施設で、割引のツアーは予約画面で予約します。通常料金のツアーはGetYourGuideで予約します。航空券は含まれません。',
        },
      ],
    },
    browse: {
      title: '宿とツアーを別々に見る',
      lead: '宿泊のみ、または現地ツアーのみの専用ページから確認できます。',
      hotelsTitle: '空室とコテージの直前割引',
      hotelsBody: 'ホテルやコテージが空室日を直接掲載しています。宿泊施設へ直接予約できます。',
      hotelsCta: '宿泊の割引を見る',
      activitiesTitle: '現地ツアーの空き枠割引',
      activitiesBody: 'ハスキー、スノーモービル、トナカイ、オーロラツアーの空き枠を出発時刻と料金付きで確認できます。',
      activitiesCta: 'ツアーの割引を見る',
      otherTitle: 'サイト内の他のページ',
    },
    hotelsGuide: {
      title: 'ラップランド直前宿泊のポイント',
      lead: '宿泊施設からの直接掲載は一般的な比較サイトとは仕組みが異なります。',
      cards: [
        {
          title: '宿泊施設へ直接予約',
          body: '各カードから施設の予約ページや電話へ直接進めます。お支払いとキャンセル条件は施設との直接契約です。',
        },
        {
          title: '通常料金と割引価格を並べて表示',
          body: '1泊または滞在合計の割引料金と通常料金を並べて表示します。対象日を過ぎた割引は自動で消えます。',
        },
        {
          title: '日程とエリアで絞り込み',
          body: 'ロヴァニエミ、レヴィ、ルカ、ユッラス、サーリセルカ、イナリの空室を効率よく探せます。',
        },
      ],
    },
    activitiesGuide: {
      title: 'ツアー予約前に確認できること',
      lead: '必要な情報をカードにまとめて表示しています。',
      cards: [
        {
          title: '出発時刻と所要時間はフィンランド時間',
          body: '日付、集合時刻、所要時間がひと目で分かるため、滞在予定に合わせやすく確認できます。',
        },
        {
          title: 'カレンダー連動の残席数',
          body: '残り枠数が表示される場合は予約カレンダーから直接取得しています。',
        },
        {
          title: '事業者の正規料金からの割引',
          body: '比較価格は事業者の通常料金です。満席や出発時刻になると一覧から自動で消えます。',
        },
      ],
    },
    faq: {
      title: 'よくある質問',
      lead: 'ラップランドの直前宿泊と現地ツアー予約について。',
      items: [
        {
          q: 'ラップランドは直前でも予約できますか',
          a: 'はい。シーズン中はホテルやコテージのキャンセルが随時発生し、現地ツアーにも出発直前の空き枠が出ることがあります。クリスマスと2月の繁忙期以外は選択肢が広がります。',
          links: ['hotels', 'activities'],
        },
        {
          q: 'ラップランド旅行が安い時期はいつですか',
          a: 'ラップランドのホテルが最も安いのは5月から8月で、平均は1泊約100ユーロです。冬の間で最も安いのは4月で、平均145ユーロです。最も高いのは12月です。数字はフィンランド統計局によるものです。',
          links: ['stays', 'hotels'],
        },
        {
          q: '航空券は含まれますか',
          a: '含まれません。ラップランドの宿泊施設と現地ツアー会社が掲載する空室と空き枠のみを扱っています。',
          links: ['hotels', 'activities'],
        },
        {
          q: '予約とお支払いはどこで行いますか',
          a: '宿泊は施設の予約ページまたは電話で直接行います。ツアーは予約画面で決済方法と条件を確認のうえ確定します。',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'LaplandVibesネットワークの他サイト',
      lead: 'フィンランド・ラップランド旅行の計画に役立つ姉妹ガイドです。',
      stays: { name: 'LaplandStays', body: '地域別のホテル、グラスイグルー、コテージを比較。' },
      activities: { name: 'LaplandActivities', body: 'エリア別の全サファリと現地ツアー一覧。' },
      hub: { name: 'LaplandVibes', body: 'ラップランド総合ガイド、地図、天気、オーロラ情報。' },
    },
    creditsSummary: (n) => `写真クレジット（${n}件）`,
    newsletterIntro: 'フィンランド・ラップランドのおすすめ時期やお得な予約のコツをお届けします。',
  },

  ko: {
    navMenu: '메뉴',
    navClose: '메뉴 닫기',
    skipToList: '목록으로 이동',
    filter: {
      dayLabel: '날짜',
      placeLabel: '지역',
      kindLabel: '숙소 또는 투어',
      whenAll: '전체 날짜',
      whenToday: '오늘',
      whenTomorrow: '내일',
      whenWeek: '이번 주',
      placeAll: '전체 지역',
      kindAll: '객실과 투어',
      kindRoom: '객실과 통나무집',
      kindTour: '현지 투어',
      heroCta: '남은 자리 보기',
      heroCtaCount: (n) => `남은 자리 보기 (${n}건)`,
      reset: '전체 보기',
    },
    board: {
      title: '지금 예약 가능한 빈 자리',
      lead: '핀란드 라플란드의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 자리를 할인가로 직접 올립니다. 종료된 특가는 목록에서 즉시 사라집니다.',
      hotelsTitle: '지금 가능한 빈 객실과 통나무집',
      hotelsLead: '숙소가 직접 비어 있는 날짜를 올립니다. 예약은 숙소에 직접 진행합니다.',
      activitiesTitle: '지금 가능한 현지 투어 남은 자리',
      activitiesLead: '투어 업체가 남은 자리를 할인가로 올립니다. 출발 시간, 소요 시간, 가격을 예약 전에 확인할 수 있습니다.',
      countLabel: (n) => `총 ${n}건 표시 중`,
      roomTag: '숙소',
      tourTag: '투어',
      whenRow: '일정',
      seatsRow: '자리',
      durationRow: '소요 시간',
      noSeatsText: '예약 창에서 확인',
      note: '모든 시간은 핀란드 현지 시각 기준입니다. 숙소는 직접 예약하며 투어는 예약 창에서 진행합니다. 정상가는 업체의 실제 요금입니다.',
      showAll: (n) => `전체 보기 (${n})`,
    },
    empty: {
      title: '지금은 남은 자리가 없습니다',
      lead: '취소 객실이나 출발 전 남은 투어 자리가 생기면 라플란드 업체들이 이곳에 바로 올립니다. 항공권은 포함되지 않습니다.',
      filteredTitle: '선택한 조건에 맞는 자리가 없습니다',
      filteredLead: '날짜나 지역 조건을 넓히거나 현재 올라온 전체 목록을 확인해 보세요.',
      filteredCta: '전체 빈 자리 보기',
      appTitle: '빈 자리가 나오면 알림을 받으시겠어요',
      appLead: '무료 LaplandVibes 앱에서 원하는 지역의 막판 특가 알림을 켤 수 있습니다. 기본값은 꺼져 있습니다.',
      appCta: '무료 앱 열기',
    },
    demo: {
      banner: '미리보기용 샘플 특가입니다. 실제 업체 등록이 열리기 전 화면 구성을 보여주기 위한 예시이며 구매할 수 없습니다.',
      badge: '샘플',
      showEmpty: '빈 목록 보기',
      showSamples: '샘플 보기',
      clickNote: '미리보기용 샘플입니다. 실제 특가는 바로 예약 화면으로 연결됩니다.',
    },
    how: {
      title: '막판 특가 이용 방법',
      lead: '할인 자리는 업체가 직접 올립니다. 투어의 남은 자리는 투어 업체의 예약 캘린더에서 가져옵니다.',
      steps: [
        {
          title: '업체가 할인 자리를 올립니다',
          body: '취소로 빈 객실이 생기거나 투어에 남은 자리가 있으면 업체가 할인가로 이곳에 바로 올립니다.',
        },
        {
          title: '정상가는 항상 옆에 표시됩니다',
          body: '취소선 가격은 업체의 실제 정상가만 표시합니다. 남은 자리 수는 캘린더와 연동된 경우에만 보여주며 기한이 지나면 자동으로 사라집니다.',
        },
        {
          title: '예약 전에 판매처를 확인할 수 있습니다',
          body: '할인 객실은 숙소에서, 할인 투어는 예약 창에서 예약합니다. 정상가 투어는 GetYourGuide에서 예약합니다. 항공권은 포함되지 않습니다.',
        },
      ],
    },
    browse: {
      title: '숙소와 투어를 따로 보기',
      lead: '숙소만 보거나 투어만 모아 전용 페이지에서 확인하세요.',
      hotelsTitle: '빈 객실과 통나무집 특가',
      hotelsBody: '호텔과 통나무집 주인이 빈 날짜를 직접 올립니다. 숙소에 직접 예약합니다.',
      hotelsCta: '숙소 특가 보기',
      activitiesTitle: '현지 투어 남은 자리 특가',
      activitiesBody: '허스키, 스노모빌, 순록, 오로라 투어의 출발 시간과 가격을 확인하고 예약하세요.',
      activitiesCta: '투어 특가 보기',
      otherTitle: '사이트 내 다른 페이지',
    },
    hotelsGuide: {
      title: '라플란드 막판 숙소 예약 안내',
      lead: '숙소가 직접 올리는 특가는 일반 비교 사이트와 다릅니다.',
      cards: [
        {
          title: '숙소에 직접 예약',
          body: '각 카드는 숙소의 예약 페이지나 전화로 바로 연결됩니다. 결제와 취소 규정은 숙소와 직접 진행합니다.',
        },
        {
          title: '정상가와 할인가를 나란히 표시',
          body: '1박 또는 전체 숙박 기준 할인가와 정상가를 함께 보여줍니다. 날짜가 지나면 목록에서 사라집니다.',
        },
        {
          title: '날짜와 지역으로 빠른 필터링',
          body: '로바니에미, 레비, 루카, 윌래스, 사리셀카, 이나리의 빈 객실을 한곳에서 찾으세요.',
        },
      ],
    },
    activitiesGuide: {
      title: '투어 예약 전 확인 사항',
      lead: '필수 정보를 카드에서 바로 확인할 수 있습니다.',
      cards: [
        {
          title: '핀란드 현지 시각 기준 출발과 소요 시간',
          body: '날짜, 출발 시각, 소요 시간이 명확히 표시되어 일정에 맞는지 바로 판단할 수 있습니다.',
        },
        {
          title: '캘린더 기반의 실제 잔여 좌석',
          body: '남은 자리 수가 표시될 때는 예약 캘린더에서 실시간으로 불러온 수치입니다.',
        },
        {
          title: '업체 정상가 기준 할인',
          body: '비교 가격은 업체의 실제 정상가입니다. 마감되거나 출발하면 자동으로 목록에서 내려갑니다.',
        },
      ],
    },
    faq: {
      title: '자주 묻는 질문',
      lead: '핀란드 라플란드 막판 객실과 투어 예약에 대한 안내입니다.',
      items: [
        {
          q: '라플란드는 직전에도 예약할 수 있나요',
          a: '네 가능합니다. 시즌 내내 호텔과 통나무집에 취소 객실이 나오고, 투어도 출발 직전 빈 자리가 생깁니다. 크리스마스와 2월 성수기를 피하면 선택지가 더 넓습니다.',
          links: ['hotels', 'activities'],
        },
        {
          q: '라플란드 여행이 가장 저렴한 시기는 언제인가요',
          a: '라플란드의 호텔 객실은 5월부터 8월까지가 가장 저렴하며 평균 1박 약 100유로입니다. 겨울철에 가장 저렴한 달은 4월로 평균 145유로입니다. 12월이 가장 비쌉니다. 수치는 핀란드 통계청 자료입니다.',
          links: ['stays', 'hotels'],
        },
        {
          q: '항공권도 포함되나요',
          a: '포함되지 않습니다. 라플란드 현지 숙소와 투어 업체가 올리는 빈 객실과 투어 자리만 안내합니다.',
          links: ['hotels', 'activities'],
        },
        {
          q: '예약과 결제는 어디서 하나요',
          a: '숙소는 숙소에 직접 예약하고 결제합니다. 투어는 예약 창에서 결제 수단과 조건을 확인한 뒤 확정합니다.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'LaplandVibes 네트워크의 다른 사이트',
      lead: '핀란드 라플란드 여행의 나머지 일정도 함께 준비해 보세요.',
      stays: { name: 'LaplandStays', body: '지역별 호텔, 글래스 이글루, 통나무집 비교.' },
      activities: { name: 'LaplandActivities', body: '지역별 모든 사파리와 투어 안내.' },
      hub: { name: 'LaplandVibes', body: '라플란드 종합 가이드, 지도, 날씨, 오로라 정보.' },
    },
    creditsSummary: (n) => `사진 출처 (${n})`,
    newsletterIntro: '핀란드 라플란드 여행에 좋은 시기와 알뜰하게 예약하는 방법을 전해드립니다.',
  },

  'zh-CN': {
    navMenu: '菜单',
    navClose: '关闭菜单',
    skipToList: '跳至特价列表',
    filter: {
      dayLabel: '日期',
      placeLabel: '地区',
      kindLabel: '住宿或活动',
      whenAll: '所有日期',
      whenToday: '今天',
      whenTomorrow: '明天',
      whenWeek: '本周',
      placeAll: '所有地区',
      kindAll: '空房与活动',
      kindRoom: '空房与木屋',
      kindTour: '当地活动',
      heroCta: '查看余位',
      heroCtaCount: (n) => `查看空房与余位（${n}条）`,
      reset: '显示全部',
    },
    board: {
      title: '当前可订空房与余位',
      lead: '芬兰拉普兰的酒店、木屋和活动商家在这里直接发布空房和余位折扣。过期优惠会自动下线。',
      hotelsTitle: '当前可订空房与木屋',
      hotelsLead: '住宿方直接发布空房日期，您直接向住宿方预订。',
      activitiesTitle: '当前可订活动余位',
      activitiesLead: '活动商家直接发布余位折扣。预订前即可看到出发时间、时长和价格。',
      countLabel: (n) => `当前显示 ${n} 条优惠`,
      roomTag: '住宿',
      tourTag: '活动',
      whenRow: '时间',
      seatsRow: '名额',
      durationRow: '时长',
      noSeatsText: '预订窗口查看',
      note: '所有时间均为芬兰当地时间。住宿直接向酒店或木屋预订，活动在预订窗口完成。划线价始终为商家的真实原价。',
      showAll: (n) => `显示全部（${n}条）`,
    },
    empty: {
      title: '目前没有空房或余位',
      lead: '一旦出现退订空房或活动余位，芬兰拉普兰的商家会第一时间发布在这里。不含机票。',
      filteredTitle: '当前筛选条件下暂无可用优惠',
      filteredLead: '您可以放宽日期或地区范围，或查看当前全部可用名额。',
      filteredCta: '查看全部可用名额',
      appTitle: '有新空房或余位时接收提醒？',
      appLead: '在免费的 LaplandVibes 应用中，您可以为目的地开启尾单提醒。通知默认关闭，由您自行选择关注内容。',
      appCta: '打开免费应用',
    },
    demo: {
      banner: '预览示例优惠。这些卡片用于在正式商家上线前展示页面布局，并非真实在售商品。',
      badge: '示例',
      showEmpty: '查看空列表',
      showSamples: '查看示例',
      clickNote: '这是预览示例。正式优惠将直接打开预订页面。',
    },
    how: {
      title: '尾单特价如何运作',
      lead: '优惠名额由商家自行发布。活动余位读取自活动商家的预订日历。',
      steps: [
        {
          title: '商家发布优惠名额',
          body: '当房间因取消而空出或活动出发前仍有空位时，商家会以折扣价直接发布在这里。',
        },
        {
          title: '原价始终显示在旁边',
          body: '划线价始终是商家的正常价格。剩余名额仅在来自预订日历时才显示，过期后自动移除。',
        },
        {
          title: '预订前即可看到由谁销售',
          body: '优惠客房向住宿方预订，优惠活动在预订窗口预订。正常价格的活动在GetYourGuide预订。不含机票。',
        },
      ],
    },
    browse: {
      title: '分别查看住宿和活动',
      lead: '您也可以单独进入住宿特价页或活动特价页查看。',
      hotelsTitle: '空房与木屋特价',
      hotelsBody: '酒店和木屋主人直接发布空房日期，直接向住宿方预订。',
      hotelsCta: '查看住宿特价',
      activitiesTitle: '当地活动余位特价',
      activitiesBody: '哈士奇雪橇、雪地摩托、驯鹿农场与极光活动余位，出发时间与价格清晰透明。',
      activitiesCta: '查看活动特价',
      otherTitle: '本站其他页面',
    },
    hotelsGuide: {
      title: '拉普兰临时空房预订说明',
      lead: '商家直发特价与常规比价网站有所不同，预订前可先了解以下要点。',
      cards: [
        {
          title: '直接向住宿方预订',
          body: '每张卡片均链接至酒店或木屋的预订页面或电话，付款与取消规则直接与住宿方确认。',
        },
        {
          title: '原价与优惠价并列显示',
          body: '卡片展示商家原价以及按晚或按整段入住的折扣价，过期后自动从列表移除。',
        },
        {
          title: '按日期和地区快速筛选',
          body: '轻松筛选罗瓦涅米、莱维、卢卡、于拉斯、萨里山和伊纳里的可订房间。',
        },
      ],
    },
    activitiesGuide: {
      title: '预订活动前可查看的信息',
      lead: '每张活动卡片都会提前列明关键安排。',
      cards: [
        {
          title: '芬兰当地时间出发与时长',
          body: '出发日期、时刻与活动时长一目了然，方便与当天行程衔接。',
        },
        {
          title: '来自日历的真实余位',
          body: '当卡片显示剩余名额时，数据直接来自商家的预订日历。',
        },
        {
          title: '基于商家正常价格的真实折扣',
          body: '对比价为活动商家的常规售价，售罄或发团后优惠会自动下线。',
        },
      ],
    },
    faq: {
      title: '常见问题',
      lead: '关于芬兰拉普兰临时空房和活动余位的常见解答。',
      items: [
        {
          q: '去拉普兰可以临时预订吗？',
          a: '可以。整个旅游季酒店和木屋都会出现临时取消的房间，许多活动在出发前也会有零散余位。避开圣诞节和二月旺季时选择更多。',
          links: ['hotels', 'activities'],
        },
        {
          q: '什么时候去拉普兰最划算？',
          a: '拉普兰的酒店客房5月至8月最便宜，平均每晚约100欧元。冬季最便宜的是4月，平均145欧元。12月最贵。数据来自芬兰统计局。',
          links: ['stays', 'hotels'],
        },
        {
          q: '这些优惠包含机票吗？',
          a: '不包含。这里只展示拉普兰当地商家发布的空房、木屋和活动余位，机票需单独预订。',
          links: ['hotels', 'activities'],
        },
        {
          q: '预订和付款由谁处理？',
          a: '住宿由您直接向酒店或木屋预订付款；活动在预订窗口完成，确认前会清楚展示付款方式与条款。',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'LaplandVibes 网络其他站点',
      lead: '用我们的其他指南规划芬兰拉普兰之旅。',
      stays: { name: 'LaplandStays', body: '对比拉普兰各地区酒店、玻璃冰屋和木屋。' },
      activities: { name: 'LaplandActivities', body: '按地区浏览全部雪橇与当地活动。' },
      hub: { name: 'LaplandVibes', body: '芬兰拉普兰完整攻略、地图、天气与极光。' },
    },
    creditsSummary: (n) => `图片来源（${n}）`,
    newsletterIntro: '分享芬兰拉普兰的合适出行时间、季节变化以及寻找实惠价格的方法。',
  },
};
