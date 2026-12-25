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
    /** Vain kun listalla on oikeasti alennettu paikka. */
    discountNote: string;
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
    skipToList: 'Siirry vapaiden paikkojen listaan',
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
      lead: 'Hotellit, mökkien omistajat ja retkien järjestäjät kertovat täällä, mitä on vapaana.',
      hotelsTitle: 'Vapaat huoneet ja mökit juuri nyt',
      hotelsLead: 'Näet vapaat yöt ja hinnat. Varaat suoraan hotellista tai mökin omistajalta.',
      activitiesTitle: 'Vapaat retkipaikat juuri nyt',
      activitiesLead: 'Näet lähtöajan, keston ja hinnan ennen kuin varaat.',
      countLabel: (n) => (n === 1 ? '1 paikka näkyvissä' : `${n} paikkaa näkyvissä`),
      roomTag: 'Huone',
      tourTag: 'Retki',
      whenRow: 'Milloin',
      seatsRow: 'Paikat',
      durationRow: 'Kesto',
      noSeatsText: 'Tarkistetaan varauksessa',
      note: 'Ajat ovat Suomen aikaa. Hinnan päättää yrittäjä.',
      showAll: (n) => `Näytä kaikki (${n})`,
    },
    empty: {
      title: 'Nyt ei ole vapaita paikkoja',
      lead: 'Uusia paikkoja tulee, kun joku peruu varauksen tai retkelle jää tilaa. Lentoja tällä sivulla ei ole.',
      filteredTitle: 'Näillä valinnoilla ei löydy mitään',
      filteredLead: 'Kokeile toista päivää tai paikkaa. Voit myös katsoa kaikki vapaat paikat.',
      filteredCta: 'Näytä kaikki vapaat paikat',
      appTitle: 'Haluatko ilmoituksen, kun paikkoja vapautuu?',
      appLead: 'Lataa ilmainen LaplandVibes-sovellus ja laita ilmoitus päälle. Saat viestin, kun valitsemassasi paikassa vapautuu huone tai retki.',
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
      title: 'Näin varaat viime hetkellä',
      lead: 'Paikat tulevat suoraan yrityksiltä.',
      discountNote: 'Yliviivattu hinta on yrityksen oma normaalihinta.',
      steps: [
        {
          title: 'Paikka vapautuu',
          body: 'Joku peruu huoneen tai retkelle jää tilaa. Yritys lisää paikan tänne.',
        },
        {
          title: 'Näet hinnan ja vapaat paikat',
          body: 'Paikkojen määrä tulee yrityksen kalenterista. Kun paikat loppuvat, ilmoitus poistuu listalta.',
        },
        {
          title: 'Varaat suoraan',
          body: 'Huoneen varaat hotellista tai mökin omistajalta. Retken varaat järjestäjältä tai GetYourGuidesta.',
        },
      ],
    },
    browse: {
      title: 'Haluatko huoneen vai retken?',
      lead: 'Molemmilla on oma sivu.',
      hotelsTitle: 'Vapaat huoneet ja mökit',
      hotelsBody: 'Näet vapaat yöt. Varaat suoraan hotellista tai mökin omistajalta.',
      hotelsCta: 'Katso vapaat huoneet ja mökit',
      activitiesTitle: 'Vapaat retkipaikat',
      activitiesBody: 'Huskyjä, moottorikelkkoja, poroja ja revontulia. Näet ajan ja hinnan ennen varausta.',
      activitiesCta: 'Katso vapaat retkipaikat',
      otherTitle: 'Muut sivut sivustolla',
    },
    hotelsGuide: {
      title: 'Hyvä tietää ennen kuin varaat huoneen',
      lead: 'Varaat ja maksat suoraan majoituspaikkaan.',
      cards: [
        {
          title: 'Varaat suoraan majoituspaikasta',
          body: 'Napista pääset hotellin omaan varaukseen tai saat puhelinnumeron. Tarkista peruutusehdot ennen maksua.',
        },
        {
          title: 'Mistä hinta on',
          body: 'Kortissa lukee, onko hinta yhdeltä yöltä vai koko ajalta. Varatut huoneet poistuvat listalta.',
        },
        {
          title: 'Valitse päivä ja paikka',
          body: 'Voit valita Rovaniemen, Levin, Rukan, Ylläksen, Saariselän tai Inarin.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Hyvä tietää ennen kuin varaat retken',
      lead: 'Tärkeimmät tiedot ovat kortissa.',
      cards: [
        {
          title: 'Milloin retki lähtee',
          body: 'Kortissa ovat lähtöpäivä, kellonaika ja kesto. Aika on Suomen aikaa.',
        },
        {
          title: 'Montako paikkaa on jäljellä',
          body: 'Luku tulee järjestäjän kalenterista. Jos lukua ei ole, näet vapaat paikat varausikkunassa.',
        },
        {
          title: 'Mitä retki maksaa',
          body: 'Hinta on kortissa tai varausikkunassa. Kun retki on täynnä tai lähtenyt, se poistuu listalta.',
        },
      ],
    },
    faq: {
      title: 'Kysymyksiä viime hetken varauksista',
      lead: 'Lyhyet vastaukset.',
      items: [
        {
          q: 'Voiko Lappiin varata viime hetkellä?',
          a: 'Voi. Hotelleihin ja mökkeihin tulee peruutuksia, ja retkillä on usein vapaita paikkoja. Jouluna ja hiihtolomilla niitä on vähiten.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Milloin Lappiin matkustaminen on edullisinta?',
          a: 'Hotellit ovat halvimpia toukokuusta elokuuhun, noin 100 euroa yöltä. Talvella halvin kuukausi on huhtikuu, noin 145 euroa. Kallein on joulukuu. Hinnat ovat Tilastokeskuksen keskiarvoja.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Kuuluvatko lennot näihin paikkoihin?',
          a: 'Eivät. Täällä on vain huoneita, mökkejä ja retkiä. Lennon varaat erikseen.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Kenelle maksan, kun varaan huoneen tai retken?',
          a: 'Huoneen maksat hotellille tai mökin omistajalle. Retken maksat varausikkunassa. Näet peruutusehdot ennen maksua.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Muut LaplandVibesin sivustot',
      lead: 'Täältä löydät lisää majoituksia, retkiä ja tietoa Lapista.',
      stays: { name: 'LaplandStays', body: 'Vertaa hotelleja, mökkejä ja lasi-igluja.' },
      activities: { name: 'LaplandActivities', body: 'Katso retket paikkakunnittain.' },
      hub: { name: 'LaplandVibes', body: 'Katso kartta, sää ja revontuliennuste.' },
    },
    creditsSummary: (n) => `Kuvien tekijät (${n})`,
    newsletterIntro: 'Kerron Lapin matkailun parhaista ajankohdista, sesongeista ja siitä, milloin ja mistä hyvän hinnan löytää. Ei roskapostia.',
  },

  en: {
    navMenu: 'Menu',
    navClose: 'Close menu',
    skipToList: 'Skip to free places',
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
      lead: 'Hotels, cabin owners and tour operators tell you here what is available.',
      hotelsTitle: 'Available rooms and cabins right now',
      hotelsLead: 'See free nights and prices. You book directly with the hotel or the cabin owner.',
      activitiesTitle: 'Available tour places right now',
      activitiesLead: 'You see the departure time, length and price before you book.',
      countLabel: (n) => (n === 1 ? '1 place shown' : `${n} places shown`),
      roomTag: 'Room',
      tourTag: 'Tour',
      whenRow: 'When',
      seatsRow: 'Places',
      durationRow: 'Duration',
      noSeatsText: 'Checked at booking',
      note: 'Times are Finnish time. The company sets the price.',
      showAll: (n) => `Show all (${n})`,
    },
    empty: {
      title: 'No free places right now',
      lead: 'New places appear when someone cancels or a tour has room. This page does not list flights.',
      filteredTitle: 'Nothing matches your choices',
      filteredLead: 'Try another day or place. You can also see all free places.',
      filteredCta: 'Show all free places',
      appTitle: 'Want a notification when places open up?',
      appLead: 'Get the free LaplandVibes app and turn on the alert. You get a message when a room or a tour opens up in the place you chose.',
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
      title: 'How to book at the last minute',
      lead: 'The places come directly from the companies.',
      discountNote: 'The crossed-out price is the company\'s own normal price.',
      steps: [
        {
          title: 'A place opens up',
          body: 'Someone cancels a room or a tour has room. The company adds the place here.',
        },
        {
          title: 'You see the price and free places',
          body: 'The number of places comes from the company\'s calendar. When they are gone, the listing leaves the list.',
        },
        {
          title: 'You book directly',
          body: 'You book a room with the hotel or the cabin owner. You book a tour with the operator or on GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Do you want a room or a tour?',
      lead: 'Each has its own page.',
      hotelsTitle: 'Available rooms and cabins',
      hotelsBody: 'See free nights. You book directly with the hotel or the cabin owner.',
      hotelsCta: 'See available rooms and cabins',
      activitiesTitle: 'Available tour places',
      activitiesBody: 'Huskies, snowmobiles, reindeer and northern lights. You see the time and price before you book.',
      activitiesCta: 'See available tour places',
      otherTitle: 'Other pages on this site',
    },
    hotelsGuide: {
      title: 'Good to know before you book a room',
      lead: 'You book and pay directly to the place you stay.',
      cards: [
        {
          title: 'Book directly with the place you stay',
          body: 'The button takes you to the hotel\'s own booking page or gives you a phone number. Check the cancellation terms before you pay.',
        },
        {
          title: 'What the price covers',
          body: 'The card says if the price is for one night or the whole stay. Booked rooms leave the list.',
        },
        {
          title: 'Choose a day and a place',
          body: 'You can choose Rovaniemi, Levi, Ruka, Ylläs, Saariselkä or Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Good to know before you book a tour',
      lead: 'The main details are on the card.',
      cards: [
        {
          title: 'When the tour leaves',
          body: 'The card shows the date, time and length. The time is Finnish time.',
        },
        {
          title: 'How many places are left',
          body: 'The number comes from the operator\'s calendar. If there is no number, you see free places in the booking window.',
        },
        {
          title: 'What the tour costs',
          body: 'The price is on the card or in the booking window. When a tour is full or has left, it is removed.',
        },
      ],
    },
    faq: {
      title: 'Questions about last-minute booking',
      lead: 'Short answers.',
      items: [
        {
          q: 'Can you book Lapland last minute?',
          a: 'Yes. Hotels and cabins get cancellations, and tours often have free places. There are fewest at Christmas and in the winter holidays.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'What is the cheapest time to go to Lapland?',
          a: 'Hotels are cheapest from May to August, about €100 a night. In winter the cheapest month is April, about €145. December is the most expensive. The prices are averages from Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Are flights included in these places?',
          a: 'No. There are only rooms, cabins and tours here. You book your flight separately.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Who handles my booking and payment?',
          a: 'You pay for a room to the hotel or the cabin owner. You pay for a tour in the booking window. You see the cancellation terms before you pay.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'More from the LaplandVibes network',
      lead: 'Find more places to stay, tours and information about Lapland.',
      stays: { name: 'LaplandStays', body: 'Compare hotels, cabins and glass igloos.' },
      activities: { name: 'LaplandActivities', body: 'See tours by place.' },
      hub: { name: 'LaplandVibes', body: 'See the map, the weather and the northern lights forecast.' },
    },
    creditsSummary: (n) => `Photo credits (${n})`,
    newsletterIntro: 'I share the best times to visit Finnish Lapland, seasonal shifts and where to find genuine value. No spam.',
  },

  sv: {
    navMenu: 'Meny',
    navClose: 'Stäng meny',
    skipToList: 'Hoppa till listan med lediga platser',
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
      lead: 'Hotell, stugägare och turarrangörer berättar här vad som är ledigt.',
      hotelsTitle: 'Lediga rum och stugor just nu',
      hotelsLead: 'Se lediga nätter och priser. Du bokar direkt hos hotellet eller stugägaren.',
      activitiesTitle: 'Lediga turplatser just nu',
      activitiesLead: 'Du ser avgångstid, längd och pris innan du bokar.',
      countLabel: (n) => (n === 1 ? '1 plats visas' : `${n} platser visas`),
      roomTag: 'Rum',
      tourTag: 'Tur',
      whenRow: 'När',
      seatsRow: 'Platser',
      durationRow: 'Längd',
      noSeatsText: 'Visas vid bokning',
      note: 'Tiderna är finsk tid. Företaget bestämmer priset.',
      showAll: (n) => `Visa alla (${n})`,
    },
    empty: {
      title: 'Det finns inga lediga platser just nu',
      lead: 'Nya platser dyker upp när någon avbokar eller en tur får plats. Flyg finns inte på den här sidan.',
      filteredTitle: 'Inget matchar dina val',
      filteredLead: 'Prova en annan dag eller plats. Du kan också titta på alla lediga platser.',
      filteredCta: 'Visa alla lediga platser',
      appTitle: 'Vill du få en avisering när platser blir lediga?',
      appLead: 'Ladda ner den kostnadsfria appen LaplandVibes och slå på aviseringen. Du får ett meddelande när ett rum eller en tur blir ledig på den plats du har valt.',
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
      title: 'Så bokar du i sista minuten',
      lead: 'Platserna kommer direkt från företagen.',
      discountNote: 'Det överstrukna priset är företagets eget ordinarie pris.',
      steps: [
        {
          title: 'En plats blir ledig',
          body: 'Någon avbokar ett rum eller en tur har platser kvar. Företaget lägger ut platsen här.',
        },
        {
          title: 'Du ser priset och lediga platser',
          body: 'Antalet platser kommer från företagets kalender. När platserna tar slut försvinner annonsen från listan.',
        },
        {
          title: 'Du bokar direkt',
          body: 'Rummet bokar du hos hotellet eller stugägaren. Turen bokar du hos arrangören eller på GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Vill du ha ett rum eller en tur?',
      lead: 'Båda har en egen sida.',
      hotelsTitle: 'Lediga rum och stugor',
      hotelsBody: 'Se lediga nätter. Du bokar direkt hos hotellet eller stugägaren.',
      hotelsCta: 'Se lediga rum och stugor',
      activitiesTitle: 'Lediga turplatser',
      activitiesBody: 'Huskyer, snöskotrar, renar och norrsken. Du ser tid och pris innan du bokar.',
      activitiesCta: 'Se lediga turplatser',
      otherTitle: 'Övriga sidor på webbplatsen',
    },
    hotelsGuide: {
      title: 'Bra att veta innan du bokar rum',
      lead: 'Du bokar och betalar direkt till boendet.',
      cards: [
        {
          title: 'Du bokar direkt hos boendet',
          body: 'Knappen leder till hotellets egen bokning eller ger dig ett telefonnummer. Kontrollera avbokningsvillkoren innan du betalar.',
        },
        {
          title: 'Vad priset gäller',
          body: 'På kortet står det om priset gäller en natt eller hela vistelsen. Bokade rum försvinner från listan.',
        },
        {
          title: 'Välj dag och plats',
          body: 'Du kan välja Rovaniemi, Levi, Ruka, Ylläs, Saariselkä eller Enare.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Bra att veta innan du bokar en tur',
      lead: 'De viktigaste uppgifterna står på kortet.',
      cards: [
        {
          title: 'När turen går',
          body: 'På kortet ser du datum, klockslag och längd. Tiden är finsk tid.',
        },
        {
          title: 'Hur många platser som är kvar',
          body: 'Siffran kommer från arrangörens kalender. Om det inte finns någon siffra ser du lediga platser i bokningsfönstret.',
        },
        {
          title: 'Vad turen kostar',
          body: 'Priset står på kortet eller i bokningsfönstret. När turen är full eller har gått försvinner den från listan.',
        },
      ],
    },
    faq: {
      title: 'Frågor om bokning i sista minuten',
      lead: 'Korta svar.',
      items: [
        {
          q: 'Kan man boka Lappland i sista minuten?',
          a: 'Ja. Hotell och stugor får avbokningar, och turerna har ofta lediga platser. Minst finns det vid jul och under sportloven.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'När är det billigast att resa till Lappland?',
          a: 'Hotellen är billigast från maj till augusti, cirka 100 € per natt. På vintern är april billigast, cirka 145 €. Dyrast är december. Priserna är genomsnitt från Statistikcentralen.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Ingår flyg i de här platserna?',
          a: 'Nej. Här finns bara rum, stugor och turer. Flyget bokar du separat.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Vem ansvarar för bokning och betalning?',
          a: 'Rummet betalar du till hotellet eller stugägaren. Turen betalar du i bokningsfönstret. Du ser avbokningsvillkoren innan du betalar.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Fler guider i LaplandVibes-nätverket',
      lead: 'Här hittar du fler boenden, turer och mer information om Lappland.',
      stays: { name: 'LaplandStays', body: 'Jämför hotell, stugor och glasigloor.' },
      activities: { name: 'LaplandActivities', body: 'Se turerna ort för ort.' },
      hub: { name: 'LaplandVibes', body: 'Se karta, väder och norrskensprognos.' },
    },
    creditsSummary: (n) => `Fotografer (${n})`,
    newsletterIntro: 'Jag berättar när det lönar sig att resa till finska Lappland och var du hittar bra priser utan krångel.',
  },

  de: {
    navMenu: 'Menü',
    navClose: 'Menü schließen',
    skipToList: 'Zur Liste der freien Plätze',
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
      heroCtaCount: (n) => (n === 1 ? '1 freien Platz anzeigen' : `Freie Plätze anzeigen (${n})`),
      reset: 'Alle anzeigen',
    },
    board: {
      title: 'Freie Plätze gerade jetzt',
      lead: 'Hotels, Hüttenvermieter und Tourveranstalter zeigen hier, was frei ist.',
      hotelsTitle: 'Freie Zimmer und Hütten gerade jetzt',
      hotelsLead: 'Sie sehen freie Nächte und Preise. Sie buchen direkt beim Hotel oder beim Hüttenvermieter.',
      activitiesTitle: 'Freie Tourplätze gerade jetzt',
      activitiesLead: 'Sie sehen Startzeit, Dauer und Preis, bevor Sie buchen.',
      countLabel: (n) => (n === 1 ? '1 Eintrag sichtbar' : `${n} Einträge sichtbar`),
      roomTag: 'Zimmer',
      tourTag: 'Tour',
      whenRow: 'Wann',
      seatsRow: 'Plätze',
      durationRow: 'Dauer',
      noSeatsText: 'Im Buchungsfenster sichtbar',
      note: 'Alle Zeiten sind finnische Zeit. Den Preis bestimmt der Betrieb.',
      showAll: (n) => `Alle anzeigen (${n})`,
    },
    empty: {
      title: 'Aktuell gibt es keine freien Plätze',
      lead: 'Neue Plätze erscheinen, wenn jemand storniert oder eine Tour Kapazität hat. Flüge gibt es auf dieser Seite nicht.',
      filteredTitle: 'Nichts passt zu Ihrer Auswahl',
      filteredLead: 'Versuchen Sie es mit einem anderen Tag oder Ort. Sie können auch alle freien Plätze ansehen.',
      filteredCta: 'Alle freien Plätze anzeigen',
      appTitle: 'Benachrichtigung erhalten, sobald Plätze frei werden?',
      appLead: 'Laden Sie die kostenlose LaplandVibes-App und schalten Sie den Hinweis ein. Sie bekommen eine Nachricht, wenn am gewählten Ort ein Zimmer oder eine Tour frei wird.',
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
      title: 'So buchen Sie last minute',
      lead: 'Die Plätze kommen direkt von den Betrieben.',
      discountNote: 'Der durchgestrichene Preis ist der eigene Normalpreis des Betriebs.',
      steps: [
        {
          title: 'Ein Platz wird frei',
          body: 'Jemand storniert ein Zimmer, oder bei einer Tour ist noch Platz. Der Betrieb trägt den Platz hier ein.',
        },
        {
          title: 'Sie sehen Preis und freie Plätze',
          body: 'Die Zahl der Plätze stammt aus dem Kalender des Unternehmens. Sind die Plätze vergeben, verschwindet die Anzeige aus der Liste.',
        },
        {
          title: 'Sie buchen direkt',
          body: 'Ein Zimmer buchen Sie beim Hotel oder beim Hüttenvermieter. Eine Tour buchen Sie beim Veranstalter oder auf GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Möchten Sie ein Zimmer oder eine Tour?',
      lead: 'Beide haben eine eigene Seite.',
      hotelsTitle: 'Freie Zimmer und Hütten',
      hotelsBody: 'Sie sehen freie Nächte. Sie buchen direkt beim Hotel oder beim Hüttenvermieter.',
      hotelsCta: 'Freie Zimmer und Hütten ansehen',
      activitiesTitle: 'Freie Tourplätze',
      activitiesBody: 'Huskys, Schneemobile, Rentiere und Polarlichter. Sie sehen Zeit und Preis vor der Buchung.',
      activitiesCta: 'Freie Tourplätze ansehen',
      otherTitle: 'Weitere Seiten auf dieser Website',
    },
    hotelsGuide: {
      title: 'Gut zu wissen, bevor Sie ein Zimmer buchen',
      lead: 'Sie buchen und zahlen direkt bei der Unterkunft.',
      cards: [
        {
          title: 'Direkte Buchung bei der Unterkunft',
          body: 'Der Button führt zur eigenen Buchungsseite des Hotels oder zeigt eine Telefonnummer. Prüfen Sie die Stornobedingungen, bevor Sie zahlen.',
        },
        {
          title: 'Wofür der Preis gilt',
          body: 'Auf der Karte steht, ob der Preis für eine Nacht oder den ganzen Aufenthalt gilt. Gebuchte Zimmer verschwinden von der Liste.',
        },
        {
          title: 'Tag und Ort wählen',
          body: 'Zur Wahl stehen Rovaniemi, Levi, Ruka, Ylläs, Saariselkä und Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Gut zu wissen, bevor Sie eine Tour buchen',
      lead: 'Die wichtigsten Angaben stehen auf der Karte.',
      cards: [
        {
          title: 'Wann die Tour startet',
          body: 'Auf der Karte stehen Datum, Uhrzeit und Dauer. Die Zeit ist finnische Zeit.',
        },
        {
          title: 'Wie viele Plätze noch frei sind',
          body: 'Die Zahl kommt aus dem Kalender des Veranstalters. Steht dort keine Zahl, sehen Sie die freien Plätze im Buchungsfenster.',
        },
        {
          title: 'Was die Tour kostet',
          body: 'Der Preis steht auf der Karte oder im Buchungsfenster. Ist eine Tour voll oder schon gestartet, verschwindet sie von der Liste.',
        },
      ],
    },
    faq: {
      title: 'Fragen zur Last-Minute-Buchung',
      lead: 'Kurze Antworten.',
      items: [
        {
          q: 'Kann man Lappland kurzfristig buchen?',
          a: 'Ja. Bei Hotels und Hütten gibt es Stornierungen, und bei Touren sind oft Plätze frei. Am wenigsten gibt es an Weihnachten und in den Winterferien.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Wann ist eine Reise nach Lappland am günstigsten?',
          a: 'Hotels sind von Mai bis August am günstigsten, etwa 100 € pro Nacht. Im Winter ist der April am günstigsten, etwa 145 €. Am teuersten ist der Dezember. Die Preise sind Durchschnittswerte von Statistik Finnland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Sind Flüge dabei?',
          a: 'Nein. Hier gibt es nur Zimmer, Hütten und Touren. Den Flug buchen Sie separat.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Mit wem schließe ich die Buchung ab?',
          a: 'Das Zimmer zahlen Sie beim Hotel oder beim Hüttenvermieter. Die Tour zahlen Sie im Buchungsfenster. Die Stornobedingungen sehen Sie, bevor Sie zahlen.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Weitere Seiten im LaplandVibes-Netzwerk',
      lead: 'Hier finden Sie weitere Unterkünfte, Touren und Informationen über Lappland.',
      stays: { name: 'LaplandStays', body: 'Vergleichen Sie Hotels, Hütten und Glasiglus.' },
      activities: { name: 'LaplandActivities', body: 'Sehen Sie die Touren nach Ort.' },
      hub: { name: 'LaplandVibes', body: 'Sehen Sie Karte, Wetter und Polarlichtvorhersage.' },
    },
    creditsSummary: (n) => `Bildnachweise (${n})`,
    newsletterIntro: 'Ich zeige, wann sich eine Reise nach Finnisch-Lappland besonders lohnt und wo Sie gute Preise finden.',
  },

  fr: {
    navMenu: 'Menu',
    navClose: 'Fermer le menu',
    skipToList: 'Aller à la liste des places libres',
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
      heroCtaCount: (n) => (n === 1 ? 'Voir 1 place disponible' : `Voir les places disponibles (${n})`),
      reset: 'Tout afficher',
    },
    board: {
      title: 'Places libres en ce moment',
      lead: 'Hôtels, propriétaires de chalets et organisateurs d’excursions indiquent ici ce qui est libre.',
      hotelsTitle: 'Chambres et chalets disponibles',
      hotelsLead: 'Vous voyez les nuits libres et les prix. Vous réservez directement auprès de l’hôtel ou du propriétaire du chalet.',
      activitiesTitle: 'Places d’excursions disponibles',
      activitiesLead: 'Vous voyez l’heure de départ, la durée et le prix avant de réserver.',
      countLabel: (n) => (n === 1 ? '1 place affichée' : `${n} places affichées`),
      roomTag: 'Chambre',
      tourTag: 'Excursion',
      whenRow: 'Quand',
      seatsRow: 'Places',
      durationRow: 'Durée',
      noSeatsText: 'Visible à la réservation',
      note: 'Les heures sont à l’heure finlandaise. C’est l’entreprise qui fixe le prix.',
      showAll: (n) => `Tout afficher (${n})`,
    },
    empty: {
      title: 'Aucune place libre pour le moment',
      lead: 'De nouvelles places apparaissent lorsqu\'une personne annule ou qu\'une sortie se libère. Cette page ne liste pas de vols.',
      filteredTitle: 'Rien ne correspond à vos choix',
      filteredLead: 'Essayez un autre jour ou un autre lieu. Vous pouvez aussi voir toutes les places libres.',
      filteredCta: 'Voir toutes les disponibilités',
      appTitle: 'Recevoir une alerte dès qu’une place se libère ?',
      appLead: 'Téléchargez l’application gratuite LaplandVibes et activez l’alerte. Vous recevez un message quand une chambre ou une excursion se libère à l’endroit que vous avez choisi.',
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
      title: 'Comment réserver à la dernière minute',
      lead: 'Les places viennent directement des entreprises.',
      discountNote: 'Le prix barré est le prix normal de l’entreprise.',
      steps: [
        {
          title: 'Une place se libère',
          body: 'Quelqu’un annule une chambre ou il reste de la place pour une excursion. L’entreprise ajoute la place ici.',
        },
        {
          title: 'Vous voyez le prix et les places libres',
          body: 'Le nombre de places provient du calendrier de l\'entreprise. Une fois les places prises, l\'annonce disparaît de la liste.',
        },
        {
          title: 'Vous réservez directement',
          body: 'Vous réservez une chambre auprès de l’hôtel ou du propriétaire du chalet. Vous réservez une excursion auprès de l’organisateur ou sur GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Vous cherchez une chambre ou une excursion ?',
      lead: 'Chacune a sa propre page.',
      hotelsTitle: 'Chambres et chalets libres',
      hotelsBody: 'Vous voyez les nuits libres. Vous réservez directement auprès de l’hôtel ou du propriétaire du chalet.',
      hotelsCta: 'Voir les chambres et chalets libres',
      activitiesTitle: 'Places d’excursion libres',
      activitiesBody: 'Huskies, motoneiges, rennes et aurores boréales. Vous voyez l’heure et le prix avant de réserver.',
      activitiesCta: 'Voir les places d’excursion libres',
      otherTitle: 'Autres pages du site',
    },
    hotelsGuide: {
      title: 'Bon à savoir avant de réserver une chambre',
      lead: 'Vous réservez et payez directement auprès de l’hébergement.',
      cards: [
        {
          title: 'Réservation directe auprès de l’hébergement',
          body: 'Le bouton mène à la page de réservation de l’hôtel ou affiche un numéro de téléphone. Vérifiez les conditions d’annulation avant de payer.',
        },
        {
          title: 'Ce que couvre le prix',
          body: 'La fiche indique si le prix vaut pour une nuit ou pour tout le séjour. Les chambres réservées disparaissent de la liste.',
        },
        {
          title: 'Choisissez un jour et un lieu',
          body: 'Vous pouvez choisir Rovaniemi, Levi, Ruka, Ylläs, Saariselkä ou Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Bon à savoir avant de réserver une excursion',
      lead: 'L’essentiel est sur la fiche.',
      cards: [
        {
          title: 'Quand part l’excursion',
          body: 'La fiche indique la date, l’heure et la durée. L’heure est celle de la Finlande.',
        },
        {
          title: 'Combien de places il reste',
          body: 'Le chiffre vient du calendrier de l’organisateur. S’il n’y a pas de chiffre, vous voyez les places libres dans la fenêtre de réservation.',
        },
        {
          title: 'Ce que coûte l’excursion',
          body: 'Le prix est sur la fiche ou dans la fenêtre de réservation. Quand une excursion est complète ou partie, elle disparaît de la liste.',
        },
      ],
    },
    faq: {
      title: 'Questions sur la réservation de dernière minute',
      lead: 'Des réponses courtes.',
      items: [
        {
          q: 'Peut-on réserver la Laponie à la dernière minute ?',
          a: 'Oui. Hôtels et chalets ont des annulations, et il reste souvent des places pour les excursions. C’est à Noël et pendant les vacances d’hiver qu’il y en a le moins.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Quelle est la période la moins chère pour aller en Laponie ?',
          a: 'Les hôtels sont les moins chers de mai à août, environ 100 € la nuit. En hiver, le mois le moins cher est avril, environ 145 €. Le plus cher est décembre. Les prix sont des moyennes de Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Les vols sont-ils compris ?',
          a: 'Non. Il n’y a ici que des chambres, des chalets et des excursions. Vous réservez le vol à part.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Qui gère la réservation et le paiement ?',
          a: 'Vous payez la chambre à l’hôtel ou au propriétaire du chalet. Vous payez l’excursion dans la fenêtre de réservation. Vous voyez les conditions d’annulation avant de payer.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Autres guides du réseau LaplandVibes',
      lead: 'Trouvez ici d’autres hébergements, des excursions et des informations sur la Laponie.',
      stays: { name: 'LaplandStays', body: 'Comparez hôtels, chalets et igloos de verre.' },
      activities: { name: 'LaplandActivities', body: 'Voyez les excursions par lieu.' },
      hub: { name: 'LaplandVibes', body: 'Voyez la carte, la météo et la prévision d’aurores boréales.' },
    },
    creditsSummary: (n) => `Crédits photo (${n})`,
    newsletterIntro: 'Je partage les meilleures périodes pour visiter la Laponie finlandaise et où trouver de bons tarifs.',
  },

  es: {
    navMenu: 'Menú',
    navClose: 'Cerrar menú',
    skipToList: 'Ir a la lista de plazas libres',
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
      heroCtaCount: (n) => (n === 1 ? 'Ver 1 plaza libre' : `Ver plazas libres (${n})`),
      reset: 'Ver todo',
    },
    board: {
      title: 'Plazas libres ahora mismo',
      lead: 'Hoteles, propietarios de cabañas y organizadores de excursiones indican aquí qué hay libre.',
      hotelsTitle: 'Habitaciones y cabañas disponibles',
      hotelsLead: 'Ve las noches libres y los precios. Reserva directamente con el hotel o con el propietario de la cabaña.',
      activitiesTitle: 'Plazas libres en excursiones',
      activitiesLead: 'Ve la hora de salida, la duración y el precio antes de reservar.',
      countLabel: (n) => (n === 1 ? '1 plaza a la vista' : `${n} plazas a la vista`),
      roomTag: 'Alojamiento',
      tourTag: 'Tour',
      whenRow: 'Cuándo',
      seatsRow: 'Plazas',
      durationRow: 'Duración',
      noSeatsText: 'Visible al reservar',
      note: 'Las horas son de Finlandia. El precio lo decide la empresa.',
      showAll: (n) => `Ver todo (${n})`,
    },
    empty: {
      title: 'Ahora mismo no hay plazas libres',
      lead: 'Aparecen plazas nuevas cuando alguien cancela o una excursión tiene sitio. En esta página no hay vuelos.',
      filteredTitle: 'Nada coincide con su selección',
      filteredLead: 'Pruebe con otro día u otro lugar. También puede ver todas las plazas libres.',
      filteredCta: 'Ver todas las plazas libres',
      appTitle: '¿Quiere recibir un aviso cuando queden plazas libres?',
      appLead: 'Descargue la aplicación gratuita LaplandVibes y active el aviso. Recibe un mensaje cuando queda libre una habitación o una excursión en el lugar que ha elegido.',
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
      title: 'Cómo reservar a última hora',
      lead: 'Las plazas vienen directamente de las empresas.',
      discountNote: 'El precio tachado es el precio normal de la propia empresa.',
      steps: [
        {
          title: 'Queda libre una plaza',
          body: 'Alguien cancela una habitación o queda sitio en una excursión. La empresa añade la plaza aquí.',
        },
        {
          title: 'Ve el precio y las plazas libres',
          body: 'El número de plazas procede del calendario de la empresa. Cuando se agotan, el anuncio desaparece de la lista.',
        },
        {
          title: 'Reserva directamente',
          body: 'La habitación se reserva con el hotel o con el propietario de la cabaña. La excursión se reserva con el organizador o en GetYourGuide.',
        },
      ],
    },
    browse: {
      title: '¿Quiere una habitación o una excursión?',
      lead: 'Cada una tiene su propia página.',
      hotelsTitle: 'Habitaciones y cabañas libres',
      hotelsBody: 'Ve las noches libres. Reserva directamente con el hotel o con el propietario de la cabaña.',
      hotelsCta: 'Ver habitaciones y cabañas libres',
      activitiesTitle: 'Plazas libres en excursiones',
      activitiesBody: 'Huskies, motos de nieve, renos y auroras boreales. Ve la hora y el precio antes de reservar.',
      activitiesCta: 'Ver plazas libres en excursiones',
      otherTitle: 'Otras páginas del sitio',
    },
    hotelsGuide: {
      title: 'Bueno saberlo antes de reservar una habitación',
      lead: 'Reserva y paga directamente al alojamiento.',
      cards: [
        {
          title: 'Reserva directa con el alojamiento',
          body: 'El botón lleva a la página de reservas del hotel o muestra un número de teléfono. Compruebe las condiciones de cancelación antes de pagar.',
        },
        {
          title: 'Qué incluye el precio',
          body: 'En la ficha se indica si el precio es por una noche o por toda la estancia. Las habitaciones reservadas desaparecen de la lista.',
        },
        {
          title: 'Elija un día y un lugar',
          body: 'Puede elegir Rovaniemi, Levi, Ruka, Ylläs, Saariselkä o Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Bueno saberlo antes de reservar una excursión',
      lead: 'Los datos principales están en la ficha.',
      cards: [
        {
          title: 'Cuándo sale la excursión',
          body: 'En la ficha están la fecha, la hora y la duración. La hora es la de Finlandia.',
        },
        {
          title: 'Cuántas plazas quedan',
          body: 'El número viene del calendario del organizador. Si no hay número, ve las plazas libres en la ventana de reserva.',
        },
        {
          title: 'Cuánto cuesta la excursión',
          body: 'El precio está en la ficha o en la ventana de reserva. Cuando una excursión está completa o ya ha salido, desaparece de la lista.',
        },
      ],
    },
    faq: {
      title: 'Preguntas sobre las reservas de última hora',
      lead: 'Respuestas cortas.',
      items: [
        {
          q: '¿Se puede reservar Laponia a última hora?',
          a: 'Sí. En hoteles y cabañas hay cancelaciones, y en las excursiones suelen quedar plazas. Donde menos hay es en Navidad y en las vacaciones de invierno.',
          links: ['hotels', 'activities'],
        },
        {
          q: '¿Cuál es la época más barata para viajar a Laponia?',
          a: 'Los hoteles son más baratos de mayo a agosto, unos 100 € por noche. En invierno el mes más barato es abril, unos 145 €. El más caro es diciembre. Los precios son medias de Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: '¿Están incluidos los vuelos?',
          a: 'No. Aquí solo hay habitaciones, cabañas y excursiones. El vuelo se reserva aparte.',
          links: ['hotels', 'activities'],
        },
        {
          q: '¿Con quién realizo la reserva y el pago?',
          a: 'La habitación se paga al hotel o al propietario de la cabaña. La excursión se paga en la ventana de reserva. Ve las condiciones de cancelación antes de pagar.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Más sitios de la red LaplandVibes',
      lead: 'Aquí encuentra más alojamientos, excursiones e información sobre Laponia.',
      stays: { name: 'LaplandStays', body: 'Compare hoteles, cabañas e iglús de cristal.' },
      activities: { name: 'LaplandActivities', body: 'Vea las excursiones por lugar.' },
      hub: { name: 'LaplandVibes', body: 'Vea el mapa, el tiempo y la previsión de auroras boreales.' },
    },
    creditsSummary: (n) => `Créditos de fotos (${n})`,
    newsletterIntro: 'Le cuento qué épocas convienen más para viajar a Laponia y dónde encontrar buenos precios.',
  },

  it: {
    navMenu: 'Menu',
    navClose: 'Chiudi menu',
    skipToList: 'Vai alla lista dei posti liberi',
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
      heroCtaCount: (n) => (n === 1 ? 'Mostra 1 posto libero' : `Mostra posti liberi (${n})`),
      reset: 'Mostra tutto',
    },
    board: {
      title: 'Posti liberi in questo momento',
      lead: 'Hotel, proprietari di baite e organizzatori di escursioni indicano qui che cosa è libero.',
      hotelsTitle: 'Camere e baite disponibili ora',
      hotelsLead: 'Vede le notti libere e i prezzi. Prenota direttamente con l’hotel o con il proprietario della baita.',
      activitiesTitle: 'Posti liberi per escursioni ora',
      activitiesLead: 'Vede l’ora di partenza, la durata e il prezzo prima di prenotare.',
      countLabel: (n) => (n === 1 ? '1 posto visibile' : `${n} posti visibili`),
      roomTag: 'Camera',
      tourTag: 'Escursione',
      whenRow: 'Quando',
      seatsRow: 'Posti',
      durationRow: 'Durata',
      noSeatsText: 'Visibile in prenotazione',
      note: 'Gli orari sono quelli finlandesi. Il prezzo lo decide l’azienda.',
      showAll: (n) => `Mostra tutto (${n})`,
    },
    empty: {
      title: 'Al momento non ci sono posti liberi',
      lead: 'Nuovi posti compaiono quando qualcuno disdice o un\'escursione ha spazio. I voli non sono elencati in questa pagina.',
      filteredTitle: 'Niente corrisponde alle Sue scelte',
      filteredLead: 'Provi un altro giorno o un altro luogo. Può anche vedere tutti i posti liberi.',
      filteredCta: 'Mostra tutti i posti liberi',
      appTitle: 'Vuole una notifica quando si liberano posti?',
      appLead: 'Scarichi l’app gratuita LaplandVibes e attivi l’avviso. Riceve un messaggio quando si libera una camera o un’escursione nel luogo che ha scelto.',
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
      title: 'Come prenotare last minute',
      lead: 'I posti arrivano direttamente dalle aziende.',
      discountNote: 'Il prezzo barrato è il prezzo normale dell’azienda.',
      steps: [
        {
          title: 'Si libera un posto',
          body: 'Qualcuno cancella una camera o c’è posto in un’escursione. L’azienda aggiunge qui il posto.',
        },
        {
          title: 'Vede il prezzo e i posti liberi',
          body: 'Il numero di posti proviene dal calendario dell\'azienda. Quando i posti finiscono, l\'annuncio sparisce dalla lista.',
        },
        {
          title: 'Prenota direttamente',
          body: 'La camera si prenota con l’hotel o con il proprietario della baita. L’escursione si prenota con l’organizzatore o su GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Vuole una camera o un’escursione?',
      lead: 'Ognuna ha la sua pagina.',
      hotelsTitle: 'Camere e baite libere',
      hotelsBody: 'Vede le notti libere. Prenota direttamente con l’hotel o con il proprietario della baita.',
      hotelsCta: 'Vedi camere e baite libere',
      activitiesTitle: 'Posti liberi nelle escursioni',
      activitiesBody: 'Husky, motoslitte, renne e aurora boreale. Vede l’ora e il prezzo prima di prenotare.',
      activitiesCta: 'Vedi i posti liberi nelle escursioni',
      otherTitle: 'Altre pagine del sito',
    },
    hotelsGuide: {
      title: 'Buono a sapersi prima di prenotare una camera',
      lead: 'Prenota e paga direttamente alla struttura.',
      cards: [
        {
          title: 'Prenotazione diretta con la struttura',
          body: 'Il pulsante porta alla pagina di prenotazione dell’hotel o mostra un numero di telefono. Controlli le condizioni di cancellazione prima di pagare.',
        },
        {
          title: 'Che cosa copre il prezzo',
          body: 'Sulla scheda c’è scritto se il prezzo è per una notte o per tutto il soggiorno. Le camere prenotate spariscono dall’elenco.',
        },
        {
          title: 'Scelga un giorno e un luogo',
          body: 'Può scegliere Rovaniemi, Levi, Ruka, Ylläs, Saariselkä o Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Buono a sapersi prima di prenotare un’escursione',
      lead: 'Le informazioni principali sono sulla scheda.',
      cards: [
        {
          title: 'Quando parte l’escursione',
          body: 'Sulla scheda ci sono la data, l’ora e la durata. L’ora è quella finlandese.',
        },
        {
          title: 'Quanti posti restano',
          body: 'Il numero arriva dal calendario dell’organizzatore. Se il numero manca, vede i posti liberi nella finestra di prenotazione.',
        },
        {
          title: 'Quanto costa l’escursione',
          body: 'Il prezzo è sulla scheda o nella finestra di prenotazione. Quando un’escursione è piena o è già partita, sparisce dall’elenco.',
        },
      ],
    },
    faq: {
      title: 'Domande sulle prenotazioni last minute',
      lead: 'Risposte brevi.',
      items: [
        {
          q: 'Si può prenotare la Lapponia all’ultimo momento?',
          a: 'Sì. Negli hotel e nelle baite ci sono cancellazioni, e nelle escursioni ci sono spesso posti liberi. Ce ne sono di meno a Natale e nelle vacanze invernali.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Qual è il periodo più economico per andare in Lapponia?',
          a: 'Gli hotel costano meno da maggio ad agosto, circa 100 € a notte. In inverno il mese più economico è aprile, circa 145 €. Il più caro è dicembre. I prezzi sono medie di Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'I voli sono inclusi?',
          a: 'No. Qui ci sono solo camere, baite ed escursioni. Il volo si prenota a parte.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Chi gestisce prenotazione e pagamento?',
          a: 'La camera si paga all’hotel o al proprietario della baita. L’escursione si paga nella finestra di prenotazione. Vede le condizioni di cancellazione prima di pagare.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Altri siti della rete LaplandVibes',
      lead: 'Qui trova altri alloggi, escursioni e informazioni sulla Lapponia.',
      stays: { name: 'LaplandStays', body: 'Confronti hotel, baite e igloo di vetro.' },
      activities: { name: 'LaplandActivities', body: 'Veda le escursioni per luogo.' },
      hub: { name: 'LaplandVibes', body: 'Veda la mappa, il meteo e le previsioni dell’aurora boreale.' },
    },
    creditsSummary: (n) => `Crediti fotografici (${n})`,
    newsletterIntro: 'Condivido i periodi migliori per visitare la Lapponia finlandese e dove trovare buoni prezzi.',
  },

  nl: {
    navMenu: 'Menu',
    navClose: 'Menu sluiten',
    skipToList: 'Naar de lijst met vrije plekken',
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
      lead: 'Hotels, eigenaren van huisjes en organisatoren van excursies laten hier zien wat er vrij is.',
      hotelsTitle: 'Vrije kamers en huisjes op dit moment',
      hotelsLead: 'U ziet vrije nachten en prijzen. U boekt rechtstreeks bij het hotel of de eigenaar van het huisje.',
      activitiesTitle: 'Vrije excursieplekken op dit moment',
      activitiesLead: 'U ziet de vertrektijd, de duur en de prijs voordat u boekt.',
      countLabel: (n) => (n === 1 ? '1 plek zichtbaar' : `${n} plekken zichtbaar`),
      roomTag: 'Kamer',
      tourTag: 'Excursie',
      whenRow: 'Wanneer',
      seatsRow: 'Plekken',
      durationRow: 'Duur',
      noSeatsText: 'Zichtbaar bij boeken',
      note: 'Alle tijden zijn Finse tijd. Het bedrijf bepaalt de prijs.',
      showAll: (n) => `Alles tonen (${n})`,
    },
    empty: {
      title: 'Er zijn nu geen vrije plekken',
      lead: 'Nieuwe plaatsen verschijnen als iemand annuleert of een tour plek heeft. Vluchten staan niet op deze pagina.',
      filteredTitle: 'Niets past bij uw keuze',
      filteredLead: 'Probeer een andere dag of plaats. U kunt ook alle vrije plekken bekijken.',
      filteredCta: 'Toon alle vrije plekken',
      appTitle: 'Een melding ontvangen zodra er plekken vrijkomen?',
      appLead: 'Download de gratis app LaplandVibes en zet de melding aan. U krijgt een bericht als er een kamer of excursie vrijkomt op de plaats die u hebt gekozen.',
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
      title: 'Zo boekt u last minute',
      lead: 'De plekken komen rechtstreeks van de bedrijven.',
      discountNote: 'De doorgestreepte prijs is de eigen normale prijs van het bedrijf.',
      steps: [
        {
          title: 'Er komt een plek vrij',
          body: 'Iemand annuleert een kamer of er is plek op een excursie. Het bedrijf zet de plek hier neer.',
        },
        {
          title: 'U ziet de prijs en de vrije plekken',
          body: 'Het aantal plaatsen komt uit de agenda van het bedrijf. Als de plaatsen op zijn, verdwijnt de advertentie uit de lijst.',
        },
        {
          title: 'U boekt rechtstreeks',
          body: 'Een kamer boekt u bij het hotel of de eigenaar van het huisje. Een excursie boekt u bij de organisator of op GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Wilt u een kamer of een excursie?',
      lead: 'Beide hebben een eigen pagina.',
      hotelsTitle: 'Vrije kamers en huisjes',
      hotelsBody: 'U ziet vrije nachten. U boekt rechtstreeks bij het hotel of de eigenaar van het huisje.',
      hotelsCta: 'Bekijk vrije kamers en huisjes',
      activitiesTitle: 'Vrije excursieplekken',
      activitiesBody: 'Husky’s, sneeuwscooters, rendieren en noorderlicht. U ziet de tijd en de prijs voordat u boekt.',
      activitiesCta: 'Bekijk vrije excursieplekken',
      otherTitle: 'Overige pagina’s op deze site',
    },
    hotelsGuide: {
      title: 'Goed om te weten voordat u een kamer boekt',
      lead: 'U boekt en betaalt rechtstreeks bij de accommodatie.',
      cards: [
        {
          title: 'Rechtstreeks boeken bij de accommodatie',
          body: 'De knop leidt naar de eigen boekingspagina van het hotel of geeft u een telefoonnummer. Controleer de annuleringsvoorwaarden voordat u betaalt.',
        },
        {
          title: 'Waarvoor de prijs geldt',
          body: 'Op de kaart staat of de prijs voor één nacht of voor het hele verblijf is. Geboekte kamers verdwijnen van de lijst.',
        },
        {
          title: 'Kies een dag en een plaats',
          body: 'U kunt kiezen uit Rovaniemi, Levi, Ruka, Ylläs, Saariselkä en Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Goed om te weten voordat u een excursie boekt',
      lead: 'De belangrijkste gegevens staan op de kaart.',
      cards: [
        {
          title: 'Wanneer de excursie vertrekt',
          body: 'Op de kaart staan de datum, de tijd en de duur. De tijd is Finse tijd.',
        },
        {
          title: 'Hoeveel plekken er nog zijn',
          body: 'Het getal komt uit de kalender van de organisator. Als er geen getal staat, ziet u de vrije plekken in het boekingsvenster.',
        },
        {
          title: 'Wat de excursie kost',
          body: 'De prijs staat op de kaart of in het boekingsvenster. Als een excursie vol of vertrokken is, verdwijnt die van de lijst.',
        },
      ],
    },
    faq: {
      title: 'Vragen over last minute boeken',
      lead: 'Korte antwoorden.',
      items: [
        {
          q: 'Kunt u Lapland last minute boeken?',
          a: 'Ja. Bij hotels en huisjes zijn er annuleringen, en op excursies zijn er vaak vrije plekken. Met Kerstmis en in de wintervakanties zijn er het minst.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Wanneer is Lapland het goedkoopst?',
          a: 'Hotels zijn het goedkoopst van mei tot en met augustus, ongeveer € 100 per nacht. In de winter is april het goedkoopst, ongeveer € 145. December is het duurst. De prijzen zijn gemiddelden van Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Zijn vluchten inbegrepen?',
          a: 'Nee. Hier vindt u alleen kamers, huisjes en excursies. De vlucht boekt u apart.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Bij wie boek en betaal ik?',
          a: 'De kamer betaalt u aan het hotel of de eigenaar van het huisje. De excursie betaalt u in het boekingsvenster. U ziet de annuleringsvoorwaarden voordat u betaalt.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Meer sites van het LaplandVibes-netwerk',
      lead: 'Hier vindt u meer accommodaties, excursies en informatie over Lapland.',
      stays: { name: 'LaplandStays', body: 'Vergelijk hotels, huisjes en glazen iglo’s.' },
      activities: { name: 'LaplandActivities', body: 'Bekijk de excursies per plaats.' },
      hub: { name: 'LaplandVibes', body: 'Bekijk de kaart, het weer en de noorderlichtverwachting.' },
    },
    creditsSummary: (n) => `Fotocredits (${n})`,
    newsletterIntro: 'Ik deel wanneer een reis naar Fins Lapland het beste uitkomt en waar u scherpe prijzen vindt.',
  },

  'pt-BR': {
    navMenu: 'Menu',
    navClose: 'Fechar menu',
    skipToList: 'Ir para a lista de vagas livres',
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
      lead: 'Hotéis, donos de cabanas e operadores de passeios mostram aqui o que está livre.',
      hotelsTitle: 'Quartos e cabanas disponíveis agora',
      hotelsLead: 'Você vê as noites livres e os preços. Você reserva direto com o hotel ou com o dono da cabana.',
      activitiesTitle: 'Vagas de passeios disponíveis agora',
      activitiesLead: 'Você vê o horário de saída, a duração e o preço antes de reservar.',
      countLabel: (n) => (n === 1 ? '1 vaga à mostra' : `${n} vagas à mostra`),
      roomTag: 'Quarto',
      tourTag: 'Passeio',
      whenRow: 'Quando',
      seatsRow: 'Vagas',
      durationRow: 'Duração',
      noSeatsText: 'Visível na reserva',
      note: 'Os horários são da Finlândia. Quem define o preço é a empresa.',
      showAll: (n) => `Mostrar tudo (${n})`,
    },
    empty: {
      title: 'Não há vagas livres no momento',
      lead: 'Novas vagas aparecem quando alguém cancela ou um passeio abre espaço. Os voos não estão listados nesta página.',
      filteredTitle: 'Nada corresponde às suas escolhas',
      filteredLead: 'Tente outro dia ou outro lugar. Você também pode ver todas as vagas livres.',
      filteredCta: 'Ver todas as vagas livres',
      appTitle: 'Quer receber aviso quando surgirem vagas?',
      appLead: 'Baixe o aplicativo gratuito LaplandVibes e ative o alerta. Você recebe uma mensagem quando um quarto ou um passeio fica livre no lugar que você escolheu.',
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
      title: 'Como reservar de última hora',
      lead: 'As vagas vêm direto das empresas.',
      discountNote: 'O preço riscado é o preço normal da própria empresa.',
      steps: [
        {
          title: 'Uma vaga fica livre',
          body: 'Alguém cancela um quarto ou sobra lugar em um passeio. A empresa coloca a vaga aqui.',
        },
        {
          title: 'Você vê o preço e as vagas livres',
          body: 'O número de vagas vem do calendário da empresa. Quando as vagas acabam, o anúncio sai da lista.',
        },
        {
          title: 'Você reserva direto',
          body: 'O quarto você reserva com o hotel ou com o dono da cabana. O passeio você reserva com o operador ou no GetYourGuide.',
        },
      ],
    },
    browse: {
      title: 'Você quer um quarto ou um passeio?',
      lead: 'Cada um tem a sua página.',
      hotelsTitle: 'Quartos e cabanas livres',
      hotelsBody: 'Você vê as noites livres. Você reserva direto com o hotel ou com o dono da cabana.',
      hotelsCta: 'Ver quartos e cabanas livres',
      activitiesTitle: 'Vagas livres em passeios',
      activitiesBody: 'Huskies, motos de neve, renas e aurora boreal. Você vê o horário e o preço antes de reservar.',
      activitiesCta: 'Ver vagas livres em passeios',
      otherTitle: 'Outras páginas deste site',
    },
    hotelsGuide: {
      title: 'Bom saber antes de reservar um quarto',
      lead: 'Você reserva e paga direto à hospedagem.',
      cards: [
        {
          title: 'Reserva direta com a hospedagem',
          body: 'O botão leva à página de reservas do hotel ou mostra um número de telefone. Confira as condições de cancelamento antes de pagar.',
        },
        {
          title: 'O que o preço cobre',
          body: 'No cartão está escrito se o preço é de uma noite ou da estadia inteira. Quartos reservados saem da lista.',
        },
        {
          title: 'Escolha um dia e um lugar',
          body: 'Você pode escolher Rovaniemi, Levi, Ruka, Ylläs, Saariselkä ou Inari.',
        },
      ],
    },
    activitiesGuide: {
      title: 'Bom saber antes de reservar um passeio',
      lead: 'As informações principais estão no cartão.',
      cards: [
        {
          title: 'Quando o passeio sai',
          body: 'No cartão estão a data, o horário e a duração. O horário é o da Finlândia.',
        },
        {
          title: 'Quantas vagas restam',
          body: 'O número vem do calendário do operador. Se não houver número, você vê as vagas livres na janela de reserva.',
        },
        {
          title: 'Quanto custa o passeio',
          body: 'O preço está no cartão ou na janela de reserva. Quando um passeio está lotado ou já saiu, ele sai da lista.',
        },
      ],
    },
    faq: {
      title: 'Perguntas sobre reservas de última hora',
      lead: 'Respostas curtas.',
      items: [
        {
          q: 'É possível reservar a Lapônia de última hora?',
          a: 'Sim. Hotéis e cabanas têm cancelamentos, e os passeios muitas vezes têm vagas livres. No Natal e nas férias de inverno há menos.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Qual é a época mais barata para viajar para a Lapônia?',
          a: 'Os hotéis são mais baratos de maio a agosto, cerca de 100 € por noite. No inverno o mês mais barato é abril, cerca de 145 €. O mais caro é dezembro. Os preços são médias da Statistics Finland.',
          links: ['stays', 'hotels'],
        },
        {
          q: 'Os voos estão incluídos?',
          a: 'Não. Aqui há só quartos, cabanas e passeios. O voo você reserva à parte.',
          links: ['hotels', 'activities'],
        },
        {
          q: 'Quem cuida da reserva e do pagamento?',
          a: 'O quarto você paga ao hotel ou ao dono da cabana. O passeio você paga na janela de reserva. Você vê as condições de cancelamento antes de pagar.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'Mais sites da rede LaplandVibes',
      lead: 'Aqui você encontra mais hospedagens, passeios e informações sobre a Lapônia.',
      stays: { name: 'LaplandStays', body: 'Compare hotéis, cabanas e iglus de vidro.' },
      activities: { name: 'LaplandActivities', body: 'Veja os passeios por lugar.' },
      hub: { name: 'LaplandVibes', body: 'Veja o mapa, o tempo e a previsão da aurora boreal.' },
    },
    creditsSummary: (n) => `Créditos das fotos (${n})`,
    newsletterIntro: 'Compartilho as melhores épocas para conhecer a Lapônia finlandesa e onde encontrar bons preços.',
  },

  ja: {
    navMenu: 'メニュー',
    navClose: 'メニューを閉じる',
    skipToList: '空き枠の一覧へ進む',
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
      lead: 'ホテル、コテージのオーナー、ツアー会社が、いま空いているものをここでお知らせします。',
      hotelsTitle: '現在の空室とコテージ',
      hotelsLead: '空いている日と料金を確認できます。予約はホテルかコテージのオーナーに直接行います。',
      activitiesTitle: '現在の現地ツアー空き枠',
      activitiesLead: '出発時刻、所要時間、料金を予約前に確認できます。',
      countLabel: (n) => (n === 1 ? '1件を表示中' : `${n}件を表示中`),
      roomTag: '宿泊',
      tourTag: 'ツアー',
      whenRow: '日時',
      seatsRow: '空き枠',
      durationRow: '所要時間',
      noSeatsText: '予約画面で確認',
      note: '時刻はフィンランド時間です。料金は事業者が決めます。',
      showAll: (n) => `すべて表示（${n}件）`,
    },
    empty: {
      title: '現在掲載中の空き枠はありません',
      lead: 'キャンセルやツアーの空きが出ると、新しい枠が表示されます。このページにフライトはありません。',
      filteredTitle: '選んだ条件に合うものはありません',
      filteredLead: '別の日や場所をお試しください。すべての空き枠を見ることもできます。',
      filteredCta: 'すべての空き枠を表示',
      appTitle: '空き枠が出たら通知を受け取りますか',
      appLead: '無料のLaplandVibesアプリをダウンロードして、通知をオンにしてください。選んだ場所で部屋やツアーに空きが出ると、お知らせが届きます。',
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
      title: '直前に予約する方法',
      lead: '空き枠は事業者から直接届きます。',
      discountNote: '取り消し線の付いた料金は、事業者自身の通常料金です。',
      steps: [
        {
          title: '空きが出ます',
          body: 'だれかが部屋をキャンセルするか、ツアーに空きが出ます。事業者がその枠をここに載せます。',
        },
        {
          title: '料金と空き枠が分かります',
          body: '空き枠の数は各社のカレンダーに基づきます。満席になると、掲載情報はリストから消えます。',
        },
        {
          title: '直接予約します',
          body: '部屋はホテルかコテージのオーナーに予約します。ツアーはツアー会社かGetYourGuideで予約します。',
        },
      ],
    },
    browse: {
      title: 'お探しは部屋ですか、ツアーですか？',
      lead: 'それぞれに専用のページがあります。',
      hotelsTitle: '空室とコテージ',
      hotelsBody: '空いている日を確認できます。予約はホテルかコテージのオーナーに直接行います。',
      hotelsCta: '空室とコテージを見る',
      activitiesTitle: 'ツアーの空き枠',
      activitiesBody: 'ハスキー、スノーモービル、トナカイ、オーロラ。時刻と料金を予約前に確認できます。',
      activitiesCta: 'ツアーの空き枠を見る',
      otherTitle: 'サイト内の他のページ',
    },
    hotelsGuide: {
      title: '部屋を予約する前に知っておきたいこと',
      lead: '予約も支払いも、宿泊施設に直接行います。',
      cards: [
        {
          title: '宿泊施設へ直接予約',
          body: 'ボタンを押すと、ホテルの予約ページが開くか、電話番号が表示されます。支払う前にキャンセル条件を確認してください。',
        },
        {
          title: '料金に含まれる範囲',
          body: '料金が一泊分か滞在全体の分かは、カードに書いてあります。予約済みの部屋は一覧から消えます。',
        },
        {
          title: '日にちと場所を選ぶ',
          body: 'ロヴァニエミ、レヴィ、ルカ、ユッラス、サーリセルカ、イナリから選べます。',
        },
      ],
    },
    activitiesGuide: {
      title: 'ツアーを予約する前に知っておきたいこと',
      lead: '主な情報はカードにあります。',
      cards: [
        {
          title: 'ツアーの出発時刻',
          body: 'カードには日付、時刻、所要時間があります。時刻はフィンランド時間です。',
        },
        {
          title: '残りの枠数',
          body: '数字はツアー会社のカレンダーから届きます。数字がない場合は、予約画面で空き枠を確認できます。',
        },
        {
          title: 'ツアーの料金',
          body: '料金はカードか予約画面にあります。満席のツアーや出発したツアーは、一覧から消えます。',
        },
      ],
    },
    faq: {
      title: '直前予約についての質問',
      lead: '短くお答えします。',
      items: [
        {
          q: 'ラップランドは直前でも予約できますか',
          a: 'はい、できます。ホテルやコテージにはキャンセルが出ますし、ツアーにもよく空きがあります。空きが最も少ないのは、クリスマスと冬休みです。',
          links: ['hotels', 'activities'],
        },
        {
          q: 'ラップランド旅行が安い時期はいつですか',
          a: 'ホテルが最も安いのは5月から8月で、一泊約€100です。冬に最も安いのは4月で、約€145です。最も高いのは12月です。料金はフィンランド統計局の平均値です。',
          links: ['stays', 'hotels'],
        },
        {
          q: '航空券は含まれますか？',
          a: 'いいえ。ここにあるのは部屋、コテージ、ツアーだけです。航空券は別に予約してください。',
          links: ['hotels', 'activities'],
        },
        {
          q: '予約とお支払いはどこで行いますか',
          a: '部屋の代金はホテルかコテージのオーナーに支払います。ツアーの代金は予約画面で支払います。キャンセル条件は支払う前に確認できます。',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'LaplandVibesネットワークの他サイト',
      lead: 'ラップランドの宿、ツアー、情報をさらに探せます。',
      stays: { name: 'LaplandStays', body: 'ホテル、コテージ、グラスイグルーを比べられます。' },
      activities: { name: 'LaplandActivities', body: 'ツアーを場所ごとに見られます。' },
      hub: { name: 'LaplandVibes', body: '地図、天気、オーロラ予報を見られます。' },
    },
    creditsSummary: (n) => `写真クレジット（${n}件）`,
    newsletterIntro: 'フィンランド・ラップランドのおすすめ時期やお得な予約のコツをお届けします。',
  },

  ko: {
    navMenu: '메뉴',
    navClose: '메뉴 닫기',
    skipToList: '남은 자리 목록으로 이동',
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
      lead: '호텔, 통나무집 주인, 투어 업체가 지금 무엇이 비어 있는지 이곳에 알립니다.',
      hotelsTitle: '지금 가능한 빈 객실과 통나무집',
      hotelsLead: '비어 있는 날짜와 요금을 볼 수 있습니다. 예약은 호텔이나 통나무집 주인에게 직접 합니다.',
      activitiesTitle: '지금 가능한 현지 투어 남은 자리',
      activitiesLead: '예약하기 전에 출발 시간, 소요 시간, 가격을 볼 수 있습니다.',
      countLabel: (n) => (n === 1 ? '1건 표시 중' : `${n}건 표시 중`),
      roomTag: '숙소',
      tourTag: '투어',
      whenRow: '일정',
      seatsRow: '자리',
      durationRow: '소요 시간',
      noSeatsText: '예약 창에서 확인',
      note: '시간은 핀란드 시간입니다. 가격은 업체가 정합니다.',
      showAll: (n) => `전체 보기 (${n})`,
    },
    empty: {
      title: '지금은 남은 자리가 없습니다',
      lead: '예약을 취소하거나 투어에 자리가 나면 새 자리가 표시됩니다. 이 페이지에는 항공편이 없습니다.',
      filteredTitle: '선택한 조건에 맞는 것이 없습니다',
      filteredLead: '다른 날짜나 장소를 골라 보세요. 남은 자리를 모두 볼 수도 있습니다.',
      filteredCta: '전체 빈 자리 보기',
      appTitle: '빈 자리가 나오면 알림을 받으시겠어요',
      appLead: '무료 LaplandVibes 앱을 내려받아 알림을 켜세요. 고른 장소에 객실이나 투어 자리가 나면 메시지를 받습니다.',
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
      title: '출발 직전에 예약하는 방법',
      lead: '자리는 업체가 직접 올립니다.',
      discountNote: '줄이 그어진 가격은 업체의 정상가입니다.',
      steps: [
        {
          title: '자리가 납니다',
          body: '누가 객실을 취소하거나 투어에 자리가 남습니다. 업체가 그 자리를 이곳에 올립니다.',
        },
        {
          title: '가격과 남은 자리를 볼 수 있습니다',
          body: '남은 자리 수는 업체 달력에서 가져옵니다. 자리가 다 차면 등록 정보가 목록에서 사라집니다.',
        },
        {
          title: '직접 예약합니다',
          body: '객실은 호텔이나 통나무집 주인에게 예약합니다. 투어는 투어 업체나 GetYourGuide에서 예약합니다.',
        },
      ],
    },
    browse: {
      title: '객실을 찾으세요, 투어를 찾으세요?',
      lead: '각각 별도의 페이지가 있습니다.',
      hotelsTitle: '빈 객실과 통나무집',
      hotelsBody: '비어 있는 날짜를 볼 수 있습니다. 예약은 호텔이나 통나무집 주인에게 직접 합니다.',
      hotelsCta: '빈 객실과 통나무집 보기',
      activitiesTitle: '투어 남은 자리',
      activitiesBody: '허스키, 스노모빌, 순록, 오로라 투어입니다. 예약하기 전에 시간과 가격을 볼 수 있습니다.',
      activitiesCta: '투어 남은 자리 보기',
      otherTitle: '사이트 내 다른 페이지',
    },
    hotelsGuide: {
      title: '객실을 예약하기 전에 알아 두세요',
      lead: '예약과 결제는 숙소에 직접 합니다.',
      cards: [
        {
          title: '숙소에 직접 예약',
          body: '버튼을 누르면 호텔의 예약 페이지가 열리거나 전화번호가 나옵니다. 결제하기 전에 취소 조건을 확인하세요.',
        },
        {
          title: '가격에 포함되는 것',
          body: '가격이 1박 요금인지 전체 숙박 요금인지 카드에 적혀 있습니다. 예약된 객실은 목록에서 사라집니다.',
        },
        {
          title: '날짜와 장소 고르기',
          body: '로바니에미, 레비, 루카, 윌래스, 사리셀카, 이나리 중에서 고를 수 있습니다.',
        },
      ],
    },
    activitiesGuide: {
      title: '투어를 예약하기 전에 알아 두세요',
      lead: '중요한 정보는 카드에 있습니다.',
      cards: [
        {
          title: '투어 출발 시간',
          body: '카드에 날짜, 시간, 소요 시간이 있습니다. 시간은 핀란드 시간입니다.',
        },
        {
          title: '남은 자리 수',
          body: '숫자는 투어 업체의 달력에서 가져옵니다. 숫자가 없으면 예약 창에서 남은 자리를 볼 수 있습니다.',
        },
        {
          title: '투어 가격',
          body: '가격은 카드나 예약 창에 있습니다. 자리가 다 찼거나 출발한 투어는 목록에서 사라집니다.',
        },
      ],
    },
    faq: {
      title: '직전 예약에 관한 질문',
      lead: '짧은 답변입니다.',
      items: [
        {
          q: '라플란드는 직전에도 예약할 수 있나요',
          a: '네. 호텔과 통나무집에는 취소가 생기고, 투어에도 남은 자리가 자주 있습니다. 크리스마스와 겨울 방학에 가장 적습니다.',
          links: ['hotels', 'activities'],
        },
        {
          q: '라플란드 여행이 가장 저렴한 시기는 언제인가요',
          a: '호텔은 5월부터 8월까지 가장 저렴하며 1박에 약 €100입니다. 겨울에는 4월이 약 €145로 가장 저렴합니다. 가장 비싼 달은 12월입니다. 가격은 핀란드 통계청의 평균값입니다.',
          links: ['stays', 'hotels'],
        },
        {
          q: '항공권도 포함되나요?',
          a: '아니요. 이곳에는 객실, 통나무집, 투어만 있습니다. 항공편은 따로 예약하세요.',
          links: ['hotels', 'activities'],
        },
        {
          q: '예약과 결제는 어디서 하나요',
          a: '객실 요금은 호텔이나 통나무집 주인에게 냅니다. 투어 요금은 예약 창에서 결제합니다. 취소 조건은 결제하기 전에 볼 수 있습니다.',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'LaplandVibes 네트워크의 다른 사이트',
      lead: '라플란드의 다른 숙소와 투어, 정보를 찾아보세요.',
      stays: { name: 'LaplandStays', body: '호텔, 통나무집, 글라스 이글루를 비교하세요.' },
      activities: { name: 'LaplandActivities', body: '투어를 지역별로 보세요.' },
      hub: { name: 'LaplandVibes', body: '지도, 날씨, 오로라 예보를 보세요.' },
    },
    creditsSummary: (n) => `사진 출처 (${n})`,
    newsletterIntro: '핀란드 라플란드 여행에 좋은 시기와 알뜰하게 예약하는 방법을 전해드립니다.',
  },

  'zh-CN': {
    navMenu: '菜单',
    navClose: '关闭菜单',
    skipToList: '跳至余位列表',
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
      lead: '酒店、木屋业主和活动商家在这里告诉您哪些还有空。',
      hotelsTitle: '当前可订空房与木屋',
      hotelsLead: '您可以看到空闲的夜晚和价格。直接向酒店或木屋业主预订。',
      activitiesTitle: '当前可订活动余位',
      activitiesLead: '预订之前，您可以看到出发时间、时长和价格。',
      countLabel: (n) => (n === 1 ? '显示1个余位' : `显示${n}个余位`),
      roomTag: '住宿',
      tourTag: '活动',
      whenRow: '时间',
      seatsRow: '名额',
      durationRow: '时长',
      noSeatsText: '预订窗口查看',
      note: '时间均为芬兰时间。价格由商家决定。',
      showAll: (n) => `显示全部（${n}条）`,
    },
    empty: {
      title: '目前没有空房或余位',
      lead: '有人取消或行程有空位时，会出现新的名额。此页面不列航班。',
      filteredTitle: '没有符合所选条件的结果',
      filteredLead: '换一天或换一个地方试试。您也可以查看所有余位。',
      filteredCta: '查看全部可用名额',
      appTitle: '有新空房或余位时接收提醒？',
      appLead: '下载免费的 LaplandVibes 应用并打开提醒。您选的地方有客房或行程空出来时，您会收到消息。',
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
      title: '临近出发时如何预订',
      lead: '余位直接来自商家。',
      discountNote: '划线价格是商家自己的正常价格。',
      steps: [
        {
          title: '有空位出现',
          body: '有人取消客房，或者行程还有空位。商家会把它发布在这里。',
        },
        {
          title: '您可以看到价格和余位',
          body: '名额数量来自商家的日历。名额用完，信息就会从列表中消失。',
        },
        {
          title: '您直接预订',
          body: '客房向酒店或木屋业主预订。行程向活动商家预订，或在 GetYourGuide 上预订。',
        },
      ],
    },
    browse: {
      title: '您想要客房还是行程？',
      lead: '两者各有自己的页面。',
      hotelsTitle: '空房与木屋',
      hotelsBody: '您可以看到空闲的夜晚。直接向酒店或木屋业主预订。',
      hotelsCta: '查看空房与木屋',
      activitiesTitle: '活动余位',
      activitiesBody: '哈士奇、雪地摩托、驯鹿和极光。预订之前，您可以看到时间和价格。',
      activitiesCta: '查看活动余位',
      otherTitle: '本站其他页面',
    },
    hotelsGuide: {
      title: '预订客房前须知',
      lead: '您直接向住宿方预订并付款。',
      cards: [
        {
          title: '直接向住宿方预订',
          body: '点击按钮会打开酒店自己的预订页面，或显示电话号码。付款前请查看取消条款。',
        },
        {
          title: '价格包含什么',
          body: '卡片上写明价格是一晚的还是整个住宿期间的。已订出的客房会从列表中消失。',
        },
        {
          title: '选择日期和地点',
          body: '您可以选择罗瓦涅米、莱维、鲁卡、于拉斯、萨利色尔卡或伊纳里。',
        },
      ],
    },
    activitiesGuide: {
      title: '预订行程前须知',
      lead: '主要信息都在卡片上。',
      cards: [
        {
          title: '行程何时出发',
          body: '卡片上有日期、时间和时长。时间为芬兰时间。',
        },
        {
          title: '还剩多少名额',
          body: '数字来自活动商家的日历。如果没有数字，您可以在预订窗口看到余位。',
        },
        {
          title: '行程多少钱',
          body: '价格在卡片上或预订窗口中。行程满员或已出发后，会从列表中消失。',
        },
      ],
    },
    faq: {
      title: '关于临近预订的问题',
      lead: '简短的回答。',
      items: [
        {
          q: '去拉普兰可以临时预订吗？',
          a: '可以。酒店和木屋会有人取消预订，行程也常有空位。圣诞节和寒假期间空位最少。',
          links: ['hotels', 'activities'],
        },
        {
          q: '什么时候去拉普兰最划算？',
          a: '酒店在5月至8月最便宜，每晚约100欧元。冬季最便宜的月份是4月，约145欧元。最贵的是12月。价格为芬兰统计局的平均值。',
          links: ['stays', 'hotels'],
        },
        {
          q: '包含机票吗？',
          a: '不包含。这里只有客房、木屋和行程。机票请另外预订。',
          links: ['hotels', 'activities'],
        },
        {
          q: '预订和付款由谁处理？',
          a: '客房费用付给酒店或木屋业主。行程费用在预订窗口支付。付款之前您可以看到取消条款。',
          links: ['hotels', 'activities'],
        },
      ],
    },
    related: {
      title: 'LaplandVibes 网络其他站点',
      lead: '在这里可以找到更多拉普兰的住处、行程和信息。',
      stays: { name: 'LaplandStays', body: '比较酒店、木屋和玻璃冰屋。' },
      activities: { name: 'LaplandActivities', body: '按地点查看行程。' },
      hub: { name: 'LaplandVibes', body: '查看地图、天气和极光预报。' },
    },
    creditsSummary: (n) => `图片来源（${n}）`,
    newsletterIntro: '分享芬兰拉普兰的合适出行时间、季节变化以及寻找实惠价格的方法。',
  },
};
