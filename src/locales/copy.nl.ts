import type { SectionCopy } from './types'

const nl: SectionCopy = {
  nav: {
    hotels: 'Hotels',
    activities: 'Activiteiten',
    flights: 'Vluchten',
    cars: 'Autoverhuur',
    packages: 'Pakketten',
    summer: 'Zomer',
    tonightsCta: 'Deals vanavond',
  },
  hero: {
    eyebrow: 'Last minute · Goedkope deals · Noorderlichtseizoen',
    h1Line1Italic: 'Goedkope last-minute',
    h1Line1Bold: '',
    h1Line2: 'deals in Lapland.',
    lead:
      'Vrijgekomen hotelnachten, onverkochte husky- en sneeuwscooterplekken, goedkope pakketten en vrije hutten, alles op één plek. Eén klik brengt u rechtstreeks naar de actuele prijs van de partner.',
    primary: 'Hoteldeals voor vanavond',
    secondary: 'Goedkope noorderlichttours',
    eyebrowSummer: 'Last minute · Goedkope deals · Middernachtzon',
    leadSummer:
      'Het goedkoopste seizoen van het jaar: hutten onder de middernachtzon voor minder dan de winterprijs, vrije activiteitenplekken, vluchten naar Rovaniemi en zomerhuurauto\'s. Eén klik brengt u rechtstreeks naar de actuele prijs van de partner.',
    secondarySummer: 'Middernachtzon-deals',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Wat kost een Laplandreis\u00A0vandaag?',
    lead: 'Vlucht, hut, een bed voor vannacht en een huurauto op de luchthaven: klik voor de cijfers van vandaag.',
    listLabel: 'Onderdelen van een Laplandreis vandaag',
    flight: 'Vlucht naar Rovaniemi',
    cabin: 'Hut',
    tonight: 'Hotel vannacht',
    car: 'Huurauto',
    cabinCount: '{n} hutten',
    photo: 'Foto',
    photoAlt: 'Besneeuwde oevers van de stroomversnelling Myllykoski en de oude molen in Kuusamo',
    soonFare: 'Vertrek binnen 14 dagen',
    tonightStay: 'Inchecken vandaag, uitchecken morgen',
    tonightPrice: 'Vrije kamers en prijzen bij {partner}',
    tonightCta: 'Bekijk de prijzen voor vannacht',
    carPickup: 'Ophalen op de luchthaven. Uw reisdata kiest u bij DiscoverCars, waar u ziet welke auto\'s beschikbaar zijn en wat ze kosten.',
    others: 'Andere opties',
    empty: 'De prijzen van vandaag konden zojuist niet worden opgehaald.',
    emptyCta: 'Hotels in Lapland bij de partner',
  },
  sections: {
    pickEyebrow: 'Keuze van de redactie',
    pickTitle: 'Met zorg geselecteerd voor het komende seizoen.',
    pickLead:
      "Plekken die u aan een vriend zou aanraden.",
    pickCta: 'Alle hotels',

    categoriesEyebrow: 'Blader op categorie',
    categoriesTitle: 'Vind uw type Lapland-aanbieding.',

    lastMinEyebrow: 'Last-minute venster',
    lastMinTitle: 'Vertrekt u binnen twee weken?',
    lastMinLead:
      "Hutnachten, husky-plekken en noorderlichttochten waar vaak last minute nog plek vrij is. Live partnerbeschikbaarheid, ververst bij elke klik.",

    summerEyebrow: 'Middernachtzon · 6 juni – 7 juli',
    summerTitle: "De zomer in Lapland is de best bewaarde geheimtip.",
    summerLead:
      "32 dagen zonder zonsondergang. Hutten aan het meer voor een fractie van de decembertarieven. Wandelen is eind augustus op zijn mooist, schone lucht, geen muggen, gouden ruska.",
    summerCta: 'Zomer bekijken',

    everythingEyebrow: 'Alles',
    everythingTitle: 'De catalogus van vandaag.',
  },
  tiles: [
    { label: 'Hotels & hutten', hint: "Glazen iglo's · Aan de piste · Wildernislodges" },
    { label: 'Activiteiten', hint: 'Husky · Noorderlicht · Sneeuwscooter · Rendier' },
    { label: 'Vluchten', hint: 'Helsinki naar Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Autoverhuur', hint: '4x4 · Spijkerbanden · Ophalen op de luchthaven' },
    { label: 'Pakketten', hint: 'Noorderlicht-week · Gezinsvakanties · Weekenduitjes' },
    { label: 'Zomer', hint: 'Middernachtzon · Wandelen · Hutten aan het meer' },
  ],
  card: {
    livePrices: 'Boeken via',
    seeDeals: 'Bekijk aanbiedingen',
    browse: 'Bekijken',
    flags: {
      'last-minute': 'Last minute',
      'end-of-season': 'Einde seizoen',
      summer: 'Middernachtzon',
      package: 'Meerdaags',
      'editor-pick': 'Keuze van de redactie',
    },
  },
  trust: [
    {
      title: 'Eerlijke selectie',
      body: 'Live partnerprijzen. Nooit verzonnen percentages of valse aftellers.',
    },
    {
      title: 'Beoordeeld door lokale mensen',
      body: 'Geselecteerd door mensen die reizen en schrijven vanuit Fins Lapland.',
    },
    {
      title: 'Onderdeel van #LaplandVibes',
      body: '27+ zustersites. Eén ecosysteem, één betrouwbare bron.',
    },
  ],
  newsletter: {
    kicker: 'De #LaplandVibes-nieuwsbrief',
    titleItalic: 'Hoor meer',
    titleRest: 'over nieuwe advertenties.',
    lead:
      "We laten weten wanneer huisjes en kamers goedkoper zijn. We schrijven als er iets te melden is.",
    benefits: [
      {
        title: 'Echte partnerprijzen',
        body: 'Live tarieven op het moment dat u klikt. Geen verzonnen percentages.',
      },
      {
        title: 'Last-minute prijsdalingen',
        body: 'Hutnachten onder de bodemprijs, laatste plekken in skiweken, husky-slots buiten het hoogseizoen.',
      },
      {
        title: 'Zomer en middernachtzon',
        body: 'Het venster van 32 dagen vanaf 6.6, een ander seizoen, andere advertenties.',
      },
      {
        title: 'Alleen als het ertoe doet',
        body: 'Een overzicht, geen vloedgolf. Uitschrijflink in elke e-mail.',
      },
    ],
    placeholder: 'Uw e-mailadres',
    cta: 'Meld je aan voor de lijst',
    sending: 'Versturen…',
    okTitle: 'Bevestig nu nog uw aanmelding.',
    okBody: 'We hebben u een e-mail gestuurd. Open die en klik op de link.',
    fineprint: 'U kunt zich op elk moment afmelden.',
    error: 'Inschrijven lukt nu niet. Probeer het zo opnieuw.',
  },
  hotelsPage: {
    eyebrow: 'Hotels & hutten',
    h1Italic: 'Lapland-hotels',
    h1: 'live prijzen, vannacht.',
    sub:
      "Glazen iglo's in de noorderlichtgordel, hotels aan de piste in Levi, wildernislodges in Ylläs, gezinshotels in Rovaniemi. Vergelijk de actuele tarieven voor vanavond.",
    seoTitle: "Vrije kamers en huisjes in Lapland, last minute",
    seoDesc:
      "Hotels en verhuurders van huisjes in Fins Lapland plaatsen hier vrije nachten, bijvoorbeeld na een annulering. U boekt rechtstreeks bij de accommodatie.",
    bottomTitle: 'Ziet u uw bestemming niet?',
    bottomLead: 'Zoek elke plaats in Lapland direct op Trip.com.',
    bottomCta: 'Alle Lapland-hotels bekijken →',
  },
  activitiesPage: {
    eyebrow: 'Activiteiten',
    h1Italic: 'Lapland-activiteiten',
    h1: 'realtime beschikbaarheid.',
    sub:
      "Husky-safari's, noorderlicht-jachten, sneeuwscooter-expedities, bezoeken aan rendierboerderijen, ijsvissen. Live beschikbaarheid op GetYourGuide, geen valse timers, geen verzonnen percentages.",
    seoTitle: "Lastminute-excursies in Lapland. Vrije plekken",
    seoDesc:
      "Vrije plekken op excursies in Fins Lapland. U ziet de vertrektijd, de duur en de prijs voordat u boekt. De tijden komen uit de kalender van de organisator.",
    bottomTitle: 'Blader door de volledige Lapland-catalogus',
    bottomLead: '900+ tours, dagtrips en meerdaagse avonturen op GetYourGuide.',
    bottomCta: 'Alle Lapland-activiteiten →',
  },
  flightsPage: {
    introTitle: 'Naar welke luchthaven vliegt u?',
    introP1: 'Kies de luchthaven op basis van waar u overnacht. Vlieg naar Rovaniemi als u in de stad blijft. Kittilä ligt het dichtst bij Levi en Ylläs, Ivalo bij Saariselkä en Inari en Kuusamo bij Ruka.',
    introP2: 'Een goedkope vlucht naar de verkeerde luchthaven kan twee uur rijden betekenen. Controleer de afstand tot uw hotel voordat u een ticket koopt.',
    eyebrow: 'Vluchten',
    h1Italic: 'Vluchten naar Lapland',
    h1: 'live Trip.com-tarieven.',
    sub:
      "Kies een luchthaven om vluchten vanaf Helsinki en prijzen op Trip.com te zien.",
    seoTitle: 'Vluchten naar Lapland, Trip.com-deals vanuit Helsinki',
    seoDesc:
      'Live Trip.com-vluchtprijzen: Helsinki naar Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) en Kemi.',
    bottomTitle: 'Reist u van buiten Finland?',
    bottomLead: 'Zoek op Trip.com een vlucht vanaf uw eigen stad.',
    bottomCta: 'Open de vluchtzoeker van Trip.com →',
  },
  carsPage: {
    introTitle: 'Wat voor auto hebt u nodig?',
    introP1: 'Voor de hoofdwegen is een kleine auto genoeg. Vierwielaandrijving helpt op een weg naar een huisje die niet is geruimd. In de winter moet de auto winterbanden hebben. Controleer dat in uw boeking.',
    introP2: 'U kunt de auto ophalen in Rovaniemi, Kittilä, Ivalo of Kuusamo. Vaak kunt u hem op een andere luchthaven inleveren, maar dat kost extra.',
    eyebrow: 'Autoverhuur',
    h1Italic: "Winterklare auto's",
    h1: 'live partnerprijzen.',
    sub:
      "Kies een luchthaven en vergelijk auto’s op DiscoverCars.",
    seoTitle: 'Lapland-autoverhuur: spijkerbanden, 4x4, luchthaven',
    seoDesc:
      "Vergelijk autohuur op de luchthavens van Rovaniemi, Kittilä, Ivalo en Kuusamo (Ruka) bij DiscoverCars en zie de prijzen voor uw reisdata.",
    bottomTitle: 'Wilt u de auto ergens anders inleveren?',
    bottomLead: 'Kies in de zoekopdracht een andere inleverplek. Daar kan een toeslag voor gelden, dus bekijk de prijs voordat u boekt.',
    bottomCta: 'Open DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Stel uw reis zelf samen',
    introP1: 'We verkopen geen kant-en-klare pakketten. U boekt de vlucht, de accommodatie en de excursies apart. Zo ziet u wat elk onderdeel kost.',
    introP2: 'Vier tot zeven nachten is een goede duur. U hebt tijd voor twee of drie excursies en meerdere avonden voor het noorderlicht. Boek eerst de accommodatie en daarna de vlucht.',
    eyebrow: 'Pakketten',
    h1Italic: 'Stel uw eigen',
    h1: 'Lapland-reis samen.',
    sub:
      "Kies accommodatie, vlucht en excursies. U boekt elk onderdeel rechtstreeks bij de partner.",
    seoTitle: 'Lapland-pakketten: noorderlichtweek, gezinsuitjes, weekenden',
    seoDesc:
      'Meerdaagse Lapland-reisideeën: noorderlicht-week in Saariselkä, gezinsuitje in Rovaniemi, weekenduitjes. Elk onderdeel apart geboekt tegen het live tarief.',
    curatedTitle: 'Ideeën voor uw reis',
    pairTitle: 'Meer voor uw reis',
    pairLead: 'Dit boeken veel mensen voor een reis van 4–7 nachten.',
  },
  summerPage: {
    introTitle: 'Waarom in de zomer komen?',
    introP1: 'Op de poolcirkel gaat de zon van 6 juni tot en met 7 juli niet onder. U kunt om negen uur ’s avonds gaan wandelen en in het licht terugkomen. Er zijn meer huisjes vrij dan in de winter.',
    introP2: 'Eind augustus zijn er weinig muggen, en begin september komen de herfstkleuren. Neem in juni en juli een slaapmasker mee.',
    eyebrow: 'Middernachtzon · 6 juni – 7 juli',
    h1Italic: 'De zomer in Lapland',
    h1: 'betekent middernachtzon.',
    sub:
      "De zon gaat niet onder. Je kunt wandelen, zwemmen en kanoën.",
    seoTitle: 'Zomer in Lapland: overnachten onder de middernachtzon en wandelen',
    seoDesc:
      'Op de poolcirkel gaat de zon 32 dagen niet onder (6.6–7.7). Middernachtzonreizen, wandelingen in Pallas-Yllästunturi en huisjes aan het meer.',
    offersTitle: 'Accommodaties en excursies voor de zomer',
    offersFallback: "Er zijn nog geen zomeradvertenties.",
    reasonsTitle: 'Drie redenen om in de zomer te komen',
    reasons: [
      {
        title: 'Er zijn huisjes vrij',
        body: "De skigebieden zijn gesloten, dus er zijn minder toeristen.",
      },
      {
        title: 'Ruimte op de paden',
        body: 'U kunt wandelen op dezelfde fjelden waar in de winter wordt geskied.',
      },
      {
        title: 'Ook ’s nachts is het licht',
        body: 'U kunt om middernacht wandelen en ’s nachts zwemmen.',
      },
    ],
    cta: 'Zoek een zomerweek →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Vluchten vanaf Helsinki",
      "title": "De goedkoopste vluchten naar Lapland op dit moment",
      "lead": "Het laagste tarief naar elke luchthaven in Lapland en het goedkoopste vertrek binnen de komende 14 dagen. Elke rij opent precies dat tarief.",
      "soon": "Komende 14 dagen",
      "anyDate": "Goedkoopste datum",
      "oneWay": "enkele reis",
      "roundTrip": "retour",
      "from": "vanaf",
      "checked": "Tarieven gecontroleerd om {time}",
      "all": "Alle vluchtaanbiedingen"
    },
    "cabins": {
      "eyebrow": "Lomarengas · dagelijks bijgewerkt",
      "title": "Hutten in Lapland en Ruka",
      "lead": "Hutten in Levi, Ylläs, Saariselkä en elders in Lapland, plus Ruka. Open een hut om de vrije data en de prijs voor uw data bij Lomarengas te zien.",
      "weekFrom": "week vanaf",
      "guests": "pers.",
      "lastMinute": "Last-minute hutten in Lapland",
      "lastMinuteLead": "Lomarengas geeft korting op aankomsten die nog maar een paar dagen weg zijn. Deze link opent dat filter voor Lapland.",
      "view": "Hut bekijken",
      "updated": "Feed ververst op {date}",
      "perWeek": "/week",
      "bedrooms": "slaapkamers",
      "starsLabel": "Lomarengas-kwaliteit",
      "priceAt": "Prijs bij Lomarengas",
      "sortSmall": "Kleinste",
      "sortLarge": "Grootste",
      "colSmall": "Kleinste eerst",
      "colLarge": "Grootste eerst"
    },
    "cars": {
      "titleGuide": "Welke auto past bij uw Laplandreis?",
      "lead": "Kies een luchthaven en een autoformaat. U ziet de vrije auto’s en prijzen op DiscoverCars.",
      "priceAt": "Prijs bij DiscoverCars",
      "orSimilar": "of vergelijkbaar",
      "classNames": [
        "Mini",
        "Economy",
        "Compact",
        "Middenklasse",
        "Stationwagen",
        "SUV"
      ],
      "uses": [
        "De stad in met z'n tweeën",
        "Stellen met weinig bagage",
        "De veilige allrounder",
        "Meer comfort voor de kilometers",
        "Ruimte voor ski's en spullen",
        "Winterwegen en gezinnen"
      ],
      "airport": "Luchthaven",
      "seats": "zitplaatsen"
    },
    "activities": {
      "eyebrow": "GetYourGuide · live beschikbaarheid",
      "title": "Tours die u nog kunt boeken",
      "lead": "Prijzen en vrije plaatsen komen rechtstreeks van GetYourGuide. De meeste tours zijn tot 24 uur van tevoren te annuleren.",
      "browse": "Alle Lapland-tours op GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "LaplandVibes-lezers · stand {date}",
      "title": "De meest bekeken tours van onze lezers",
      "lead": "Dit zijn de GetYourGuide-tours die lezers van de LaplandVibes-sites de afgelopen {days} dagen het vaakst hebben aangeklikt. De selectie is gebaseerd op onze eigen kliktelling. Prijzen, beoordelingen en vrije data komen rechtstreeks van GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Vannacht",
      "title": "Een bed voor vannacht in",
      "lead": "Elke knop opent de zoekopdracht van de partner voor vannacht, dus wat u ziet is wat nog vrij is.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "bijgesneden"
    },
    "sheet": {
      "kicker": "Vluchten · Hotels · Hutten · Huurauto’s",
      "h2": "Lapland vandaag",
      "lead": "Op deze pagina zie je vluchten, kamers, huisjes en auto's. Elke rij brengt je direct naar de advertentie.",
      "note": "Prijzen kunnen veranderen. U betaalt de prijs die u op de site van de partner ziet. De foto’s zijn van Lomarengas en de vluchtprijzen van Travelpayouts."
    },
    "list": {
      "sortBy": "Sorteren",
      "sortPrice": "Prijs",
      "sortDate": "Datum",
      "sortStars": "Sterren",
      "colCheapest": "Goedkoopste eerst",
      "colSoonest": "Eerste vertrek eerst",
      "colBestStars": "Best beoordeeld eerst",
      "showAll": "Alle {n} tonen",
      "openFare": "Dit tarief openen",
      "openSearch": "Prijzen bekijken",
      "seenAt": "{source}, gelezen op {d}",
      "photoCredit": "Foto’s: {source}",
      "empty": "Nu even niets te tonen."
    },
    "chart": {
      "h2": "Wanneer zijn vluchten naar Lapland het goedkoopst?",
      "lead": "U ziet de goedkoopste vlucht vanaf Helsinki voor elke dag, drie maanden lang. Prijzen gelezen op {d}.",
      "cheapest": "Goedkoopste dag {d}: {p}",
      "priciest": "Duurste dag {d}: {p}",
      "empty": "Voor deze luchthaven zijn er nog geen prijzen.",
      "note": "Als er bij een dag geen balk staat, hebben we geen prijs gevonden. Er kunnen toch nog plaatsen zijn.",
      "airport": "Luchthaven",
      "single": "{m}: slechts één vertrekdag heeft een tarief in de cache ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Goed om te weten',
    title: 'Lapland-aanbiedingen: antwoord op uw vragen.',
    lead: 'Eerlijke antwoorden over wanneer u gaat, wanneer u boekt en wat u kunt verwachten. Geen verzonnen prijzen, geen nep-urgentie.',
    items: [
      {
        q: 'Wanneer is de goedkoopste tijd om Lapland te bezoeken?',
        a: 'Het late voorjaar en de zomer, grofweg van mei tot en met augustus, zijn het rustigst en het voordeligst. Het noorderlichtseizoen is voorbij en de skigebieden zijn gesloten, zodat hutten aan het meer die in februari volgeboekt waren nu leegstaan. Binnen de winter zijn de tussenseizoensweken (half maart tot half april) goedkoper dan de pieken rond Kerst en de februarivakantie, met volop sneeuw en langere dagen.',
      },
      {
        q: 'Hoe ver van tevoren moet ik een Lapland-reis boeken?',
        a: 'Dat hangt van het seizoen af. Kerst en Oud en Nieuw zijn het krapst: glazen iglo’s en gezinskamers in het Kerstmandorp zitten vaak al eind augustus vol. Het noorderlichtseizoen (ongeveer november tot maart) is rustiger, maar populaire weekenden zitten vroeg vol. Voor lente, zomer en herfst is maanden vooruitboeken zelden nodig. Vluchten vanuit Helsinki zijn doorgaans het goedkoopst als u enkele weken van tevoren boekt, buiten de pieken van Kerst, Pasen en de februarivakantie.',
      },
      {
        q: 'Zijn last-minute Lapland-aanbiedingen de moeite waard?',
        a: 'Vaak wel, buiten de paar piekperiodes. Wanneer een hut, een husky-plek of een noorderlichttocht vlak voor de datum nog plekken over heeft, geven partners die vrij tegen de live prijs, en noorderlicht- en huskytochten nemen vaak tot ongeveer 24 uur van tevoren nog boekingen aan. De uitzonderingen zijn Kerst, Oud en Nieuw, Pasen en de februarivakantie, wanneer de vraag hoog is en wachten zelden helpt.',
      },
      {
        q: 'Wat zit er in een typisch Lapland-pakket?',
        a: 'Dat verschilt per aanbieder, dus lees altijd wat is inbegrepen. Een veelvoorkomend pakket combineert enkele overnachtingen met een of twee activiteiten, een husky-safari, een noorderlichttocht of een sneeuwscootertocht, en soms luchthaventransfers. Op LaplandDeals verkopen wij geen vaste pakketten: wij stellen de bouwstenen samen (vluchten, verblijven, activiteiten, autohuur) en u boekt elk afzonderlijk tegen de live prijs van de partner, zonder bemiddelingskosten.',
      },
      {
        q: 'Hoe vind ik echte kortingen voor Lapland?',
        a: 'Vergelijk de live prijs van de partner met het gewone tarief van de accommodatie of aanbieder, in plaats van te vertrouwen op een opvallend percentage. Reis in het tussenseizoen of in de zomer, verblijf wat buiten de drukste oorden en boek activiteiten rechtstreeks via betrouwbare platforms. Elke prijs op LaplandDeals linkt direct naar het actuele tarief van de partner, wij verzinnen nooit percentages en tonen geen valse aftelklokken.',
      },
    ],
  },
  related: {
    eyebrow: 'Waarheen daarna',
    title: 'Meer uit het #LaplandVibes-netwerk.',
    lead: 'Zustersites die dieper ingaan op één onderdeel van een Lapland-reis. Elke link opent in een nieuw tabblad.',
    links: [
      { anchor: 'hotelaanbiedingen & pakketten', blurb: 'Glazen iglo’s, noorderlichtsuites en gezinsresorts door heel Fins Lapland.' },
      { anchor: 'aanbiedingen voor activiteiten & safari’s', blurb: 'Husky-safari’s, noorderlichttochten, sneeuwscootertochten en rendierboerderijen met live beschikbaarheid.' },
      { anchor: 'all-inclusive rondreizen', blurb: 'Meerdaagse begeleide routes die verblijven, transfers en activiteiten samenbrengen.' },
    ],
  },
};

export default nl
