import type { SectionCopy } from './types'

const it: SectionCopy = {
  nav: {
    hotels: 'Hotel',
    activities: 'Attività',
    flights: 'Voli',
    cars: 'Autonoleggio',
    packages: 'Pacchetti',
    summer: 'Estate',
    tonightsCta: 'Offerte stanotte',
  },
  hero: {
    eyebrow: 'Last minute · Offerte convenienti · Stagione delle aurore',
    h1Line1Italic: 'Offerte last minute',
    h1Line1Bold: '',
    h1Line2: 'economiche in Lapponia.',
    lead:
      'Camere d\'albergo che si liberano, posti invenduti nei safari con gli husky e in motoslitta, pacchetti economici e baite libere, tutto in un unico posto. Un clic La porta dritto al prezzo attuale del partner.',
    primary: 'Offerte hotel per stasera',
    secondary: 'Tour aurora economici',
    eyebrowSummer: 'Last minute · Offerte convenienti · Sole di mezzanotte',
    leadSummer:
      'La stagione più economica dell\'anno: baite sotto il sole di mezzanotte a meno dei prezzi invernali, posti liberi nelle attività, voli per Rovaniemi e auto estive. Un clic La porta dritto al prezzo attuale del partner.',
    secondarySummer: 'Offerte sole di mezzanotte',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Quanto costa oggi andare in\u00A0Lapponia?',
    lead: 'Un volo, una baita, un letto per stanotte e un’auto in aeroporto: scelga e vedrà i dati di oggi.',
    listLabel: 'Le voci di un viaggio in Lapponia oggi',
    flight: 'Volo per Rovaniemi',
    cabin: 'Baita',
    tonight: 'Hotel per stanotte',
    car: 'Auto a noleggio',
    cabinCount: '{n} baite',
    photo: 'Foto',
    photoAlt: 'Le rive innevate delle rapide di Myllykoski e il vecchio mulino a Kuusamo',
    soonFare: 'Partenza nei prossimi 14 giorni',
    tonightStay: 'Arrivo oggi, partenza domani',
    tonightPrice: 'Camere libere e prezzi: {partner}',
    tonightCta: 'Vedi i prezzi per stanotte',
    carPickup: 'Ritiro in aeroporto. Sceglie le date su DiscoverCars, dove vedrà le auto disponibili e i relativi prezzi.',
    others: 'Altre opzioni',
    empty: 'Al momento non siamo riusciti a recuperare i prezzi di oggi.',
    emptyCta: 'Hotel in Lapponia sul sito del partner',
  },
  sections: {
    pickEyebrow: 'Selezione della redazione',
    pickTitle: 'Selezionate con cura per la stagione che verrà.',
    pickLead:
      "Posti che vale la pena consigliare a un amico.",
    pickCta: 'Tutti gli hotel',

    categoriesEyebrow: 'Sfoglia per categoria',
    categoriesTitle: 'Trovi l\'offerta Lapponia che fa per Lei.',

    lastMinEyebrow: 'Finestra last-minute',
    lastMinTitle: 'Parte nelle prossime due settimane?',
    lastMinLead:
      "Notti in baita, posti per i safari con gli husky e cacce all'aurora che spesso hanno aperture last-minute. Disponibilità partner in tempo reale, aggiornata ad ogni clic.",

    summerEyebrow: 'Sole di mezzanotte · 6 giugno – 7 luglio',
    summerTitle: "L'estate in Lapponia è l'offerta nascosta.",
    summerLead:
      "32 giorni in cui il sole non tramonta. Baite sul lago a una frazione delle tariffe di dicembre. Trekking al culmine a fine agosto, aria pulita, niente zanzare, ruska dorato.",
    summerCta: "Sfoglia l'estate",

    everythingEyebrow: 'Tutto',
    everythingTitle: 'Il catalogo di oggi.',
  },
  tiles: [
    { label: 'Hotel & baite', hint: 'Igloo di vetro · A bordo pista · Lodge nella natura' },
    { label: 'Attività', hint: 'Husky · Aurora · Motoslitta · Renne' },
    { label: 'Voli', hint: 'Da Helsinki a Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Autonoleggio', hint: '4x4 · Gomme chiodate · Ritiro in aeroporto' },
    { label: 'Pacchetti', hint: 'Settimana aurora · Famiglie · Weekend' },
    { label: 'Estate', hint: 'Sole di mezzanotte · Trekking · Baite sul lago' },
  ],
  card: {
    livePrices: 'Prenota su',
    seeDeals: 'Vedi offerte',
    browse: 'Esplora',
    flags: {
      'last-minute': 'Last minute',
      'end-of-season': 'Fine stagione',
      summer: 'Sole di mezzanotte',
      package: 'Più giorni',
      'editor-pick': 'Scelta della redazione',
    },
  },
  trust: [
    {
      title: 'Selezione onesta',
      body: 'Tariffe partner in tempo reale. Mai percentuali inventate o falsi conti alla rovescia.',
    },
    {
      title: 'Rivisto dai locali',
      body: 'Selezionato da persone che viaggiano e scrivono dalla Lapponia finlandese.',
    },
    {
      title: 'Parte di #LaplandVibes',
      body: 'Oltre 27 siti della rete. Un solo ecosistema, una sola fonte.',
    },
  ],
  newsletter: {
    kicker: 'La newsletter #LaplandVibes',
    titleItalic: 'Cogli le offerte',
    titleRest: 'prima che spariscano.',
    lead:
      "Prezzi last-minute della Lapponia, ribassi di fine stagione sulle baite e finestre del sole di mezzanotte che altrimenti perderebbe.",
    benefits: [
      {
        title: 'Tariffe partner reali',
        body: 'Tariffe in tempo reale al momento del clic. Nessuna percentuale inventata.',
      },
      {
        title: 'Ribassi last-minute',
        body: 'Notti in baita sotto soglia, settimane di sci che si riempiono, slot husky fuori stagione.',
      },
      {
        title: 'Estate e sole di mezzanotte',
        body: 'La finestra di 32 giorni dal 6 giugno, stagione diversa, offerte diverse.',
      },
      {
        title: 'Solo quando conta',
        body: 'Un riepilogo, non un torrente. Link di disiscrizione in ogni invio.',
      },
    ],
    placeholder: 'Il Suo indirizzo e-mail',
    cta: 'Ricevi le offerte',
    sending: 'Invio in corso…',
    okTitle: 'Ci siamo quasi.',
    okBody: 'Conferma l\'iscrizione dall\'e-mail che Le abbiamo appena inviato.',
    fineprint: 'Solo quando c\'è davvero qualcosa che vale la pena segnalare. Disiscrizione in un clic. Non condividiamo mai il Suo indirizzo.',
    error: 'Impossibile iscrivere ora. Riprovi tra poco.',
  },
  hotelsPage: {
    eyebrow: 'Hotel & baite',
    h1Italic: 'Hotel in Lapponia',
    h1: 'tariffe in tempo reale, stanotte.',
    sub:
      "Igloo di vetro sotto la fascia aurorale, hotel a bordo pista a Levi, lodge nella natura a Ylläs, hotel per famiglie a Rovaniemi. Confronti le tariffe di stanotte in tempo reale.",
    seoTitle: "Offerte hotel e baite in Lapponia. Camere libere",
    seoDesc:
      "Hotel e proprietari di baite nella Lapponia finlandese pubblicano qui le notti disponibili a prezzo ridotto. Si prenota direttamente con la struttura.",
    bottomTitle: 'Non trova la Sua destinazione?',
    bottomLead: 'Cerchi qualsiasi località della Lapponia direttamente su Trip.com.',
    bottomCta: 'Sfoglia tutti gli hotel della Lapponia →',
  },
  activitiesPage: {
    eyebrow: 'Attività',
    h1Italic: 'Attività in Lapponia',
    h1: 'disponibilità in tempo reale.',
    sub:
      "Safari con husky, cacce all'aurora, spedizioni in motoslitta, visite a fattorie di renne, pesca sul ghiaccio. Disponibilità in tempo reale su GetYourGuide, niente timer falsi, niente percentuali inventate.",
    seoTitle: "Escursioni last minute in Lapponia. Posti liberi",
    seoDesc:
      "Gli organizzatori della Lapponia finlandese pubblicano qui i posti liberi a prezzo ridotto. Orario di partenza, durata e prezzo si vedono prima di prenotare.",
    bottomTitle: 'Sfogli il catalogo completo della Lapponia',
    bottomLead: '900+ tour, escursioni giornaliere e avventure di più giorni su GetYourGuide.',
    bottomCta: 'Tutte le attività in Lapponia →',
  },
  flightsPage: {
    introTitle: 'Su quale aeroporto della Lapponia conviene davvero atterrare',
    introP1: 'Da Helsinki ci sono quattro porte pratiche, e quella giusta la decide dove dorme, non il prezzo del biglietto. Rovaniemi serve la città stessa, l\'Ounasvaara e la strada dell\'est. Kittilä è il transfer breve per Levi e Ylläs. Ivalo copre Saariselkä e Inari, l\'estremo nord. Kuusamo è quello per Ruka.',
    introP2: 'Il volo dura circa un\'ora e mezza, quindi un biglietto più economico sull\'aeroporto sbagliato può costarle due ore di strada dall\'altra parte. Le tariffe sono richiamate in tempo reale dal partner invece che archiviate, e le rotte sono operate da Finnair e Norwegian.',
    eyebrow: 'Voli',
    h1Italic: 'Voli per la Lapponia',
    h1: 'tariffe Trip.com in tempo reale.',
    sub:
      "Helsinki verso ogni porta della Lapponia, già compilati e con date. Clicchi per le tariffe reali di Finnair e Norwegian.",
    seoTitle: 'Voli per la Lapponia, Offerte Trip.com da Helsinki',
    seoDesc:
      'Tariffe voli Trip.com in tempo reale: Helsinki per Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) e Kemi. Voli diretti Finnair e Norwegian.',
    bottomTitle: 'Parte da fuori della Finlandia?',
    bottomLead: 'Cerchi qualsiasi origine verso qualsiasi aeroporto della Lapponia su Trip.com.',
    bottomCta: 'Apri la ricerca voli Trip.com →',
  },
  carsPage: {
    introTitle: 'Che cosa deve avere davvero un\'auto a noleggio in Lapponia',
    introP1: 'Due cose decidono se un\'auto regge quassù, e nessuna è il marchio sul cofano: gomme e altezza da terra. Le auto invernali dagli aeroporti della Lapponia arrivano attrezzate per le condizioni, chiodate dove l\'operatore lo indica, quindi la scelta che conta è la taglia. Una piccola basta sulle strade principali fra i paesi; un 4x4 si ripaga sulle secondarie non spalate e sugli accessi alle baite.',
    introP2: 'Il ritiro è a Rovaniemi, Kittilä, Ivalo e Kuusamo, il che copre tutte le porte della pagina voli, e il noleggio di sola andata funziona fra la maggior parte degli aeroporti finlandesi se vuole arrivare e ripartire da città diverse. I prezzi arrivano in tempo reale dal partner: vede la tariffa di oggi, non una vecchia schermata.',
    eyebrow: 'Autonoleggio',
    h1Italic: 'Auto pronte per l\'inverno',
    h1: 'tariffe partner in tempo reale.',
    sub:
      "Gomme chiodate, 4x4, chilometraggio libero per inseguire l'aurora. Ritiro in ogni aeroporto della Lapponia, confronti su DiscoverCars.",
    seoTitle: 'Offerte autonoleggio Lapponia, Gomme chiodate, 4x4',
    seoDesc:
      "Confronti l'autonoleggio negli aeroporti di Rovaniemi, Kittilä, Ivalo e Kuusamo (Ruka) su DiscoverCars e veda i prezzi per le Sue date.",
    bottomTitle: 'Ritiro a Helsinki o riconsegna in altra città?',
    bottomLead: 'Su DiscoverCars sceglie Lei l\'aeroporto di ritiro, anche Helsinki, e nella ricerca può indicare un altro luogo di riconsegna. Un noleggio di sola andata può comportare un supplemento: lo verifichi nell\'offerta prima di prenotare.',
    bottomCta: 'Apri DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Perché non vendiamo un pacchetto chiuso',
    introP1: 'Una settimana in Lapponia venduta come pacchetto mette volo, hotel e due attività dietro un unico prezzo. Noi elenchiamo gli stessi mattoni separatamente: il volo, il soggiorno, la giornata con gli husky, la serata aurora. Lei prenota ciascuno alla tariffa in tempo reale del partner, e così vede quanto costa ogni parte.',
    introP2: 'La maggior parte dei viaggi si assesta fra quattro e sette notti, abbastanza per due o tre attività grandi più il margine meteo che la caccia all\'aurora richiede. Costruisca partendo dall\'alloggio: è il letto a decidere quale aeroporto ha senso e quali attività sono a portata, non il contrario.',
    eyebrow: 'Pacchetti',
    h1Italic: 'Componga il Suo',
    h1: 'viaggio in Lapponia.',
    sub:
      "Non vendiamo pacchetti chiusi. Selezioniamo i moduli, voli, alloggio, giornata husky, tour aurora, e Lei li prenota separatamente alle tariffe partner in tempo reale. Nessuna provvigione di intermediario.",
    seoTitle: 'Offerte pacchetti Lapponia, Settimana aurora, weekend',
    seoDesc:
      'Ispirazioni di itinerario di più giorni in Lapponia: settimana aurora a Saariselkä, vacanza in famiglia a Rovaniemi, weekend. Ogni elemento si prenota a parte.',
    curatedTitle: 'Ispirazioni di itinerario selezionate',
    pairTitle: 'Da abbinare al Suo alloggio',
    pairLead: 'I moduli che la maggior parte dei viaggiatori aggiunge a un soggiorno di 4-7 notti in Lapponia.',
  },
  summerPage: {
    introTitle: 'Le ragioni per andarci d\'estate',
    introP1: 'Per 32 giorni, dal 6 giugno al 7 luglio, il sole non tramonta nell\'estremo nord, e questo cambia che cosa sia una giornata, non solo il suo aspetto. Può partire per un\'escursione alle nove di sera e rientrare con la luce. A maggio la domanda crolla, quando finisce la stagione dell\'aurora e gli impianti si fermano: le stesse baite sul lago piene a febbraio hanno settimane libere.',
    introP2: 'Fine agosto è l\'altra finestra: il trekking dà il meglio, le zanzare se ne sono andate e il ruska colora i fjäll prima della prima neve. Porti una mascherina per dormire e consideri la luce il motivo per venire, non un ostacolo da aggirare.',
    eyebrow: 'Sole di mezzanotte · 6 giugno – 7 luglio',
    h1Italic: "L'estate in Lapponia",
    h1: "è l'offerta nascosta.",
    sub:
      "32 giorni in cui il sole non tramonta. Baite sul lago a una frazione delle tariffe di dicembre. Trekking al culmine a fine agosto, aria pulita, niente zanzare, ruska dorato.",
    seoTitle: 'Offerte estate Lapponia, Sole di mezzanotte e trekking',
    seoDesc:
      '32 giorni di sole di mezzanotte in Lapponia finlandese (6 giugno – 7 luglio). Baite, trekking nel parco Pallas-Yllästunturi e alloggi estivi sul lago.',
    offersTitle: 'Offerte estate, tariffe partner in tempo reale',
    offersFallback: "Stiamo selezionando le offerte estive, torni a trovarci.",
    reasonsTitle: 'Tre veri motivi per cui l\'estate costa meno',
    reasons: [
      {
        title: 'La domanda cala a maggio',
        body: "Finisce la stagione dell'aurora, chiudono gli impianti sciistici. Baite piene a febbraio si liberano per intere settimane.",
      },
      {
        title: 'Tutta la Lapponia è Sua',
        body: 'Le stesse colline, gli stessi laghi, la stessa natura selvaggia.',
      },
      {
        title: 'Luce infinita',
        body: 'Può fare trekking a mezzanotte, nuotare alle 2 del mattino. Ogni giornata si allunga.',
      },
    ],
    cta: 'Cerca una settimana estiva →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Voli da Helsinki",
      "title": "I voli più economici per la Lapponia in questo momento",
      "lead": "La tariffa più bassa per ogni aeroporto della Lapponia e la partenza più economica nei prossimi 14 giorni. Ogni riga apre esattamente quella tariffa.",
      "soon": "Prossimi 14 giorni",
      "anyDate": "Data più economica",
      "oneWay": "solo andata",
      "roundTrip": "andata e ritorno",
      "from": "da",
      "checked": "Tariffe verificate alle {time}",
      "all": "Tutte le offerte voli"
    },
    "cabins": {
      "eyebrow": "Lomarengas · aggiornato ogni giorno",
      "title": "Baite in Lapponia e a Ruka",
      "lead": "Baite a Levi, Ylläs, Saariselkä e altrove in Lapponia, oltre che a Ruka. Apra una baita per vedere le date libere e il prezzo per le Sue date su Lomarengas.",
      "weekFrom": "settimana da",
      "guests": "pers.",
      "lastMinute": "Baite last-minute in Lapponia",
      "lastMinuteLead": "Lomarengas sconta gli arrivi a pochi giorni di distanza. Questo link apre quel filtro per la Lapponia.",
      "view": "Vedi la baita",
      "updated": "Feed aggiornato il {date}",
      "perWeek": "/settimana",
      "bedrooms": "camere",
      "starsLabel": "qualità Lomarengas",
      "priceAt": "Prezzo su Lomarengas",
      "sortSmall": "Più piccole",
      "sortLarge": "Più grandi",
      "colSmall": "Prima le più piccole",
      "colLarge": "Prima le più grandi"
    },
    "cars": {
      "titleGuide": "Quale auto per il Suo viaggio in Lapponia?",
      "lead": "Scelga l'aeroporto e la classe adatta al Suo viaggio. Il pulsante apre il confronto prezzi di DiscoverCars per quell'aeroporto: inserisca lì le date e vedrà quali auto sono disponibili e quanto costano.",
      "priceAt": "Prezzo su DiscoverCars",
      "orSimilar": "o simile",
      "classNames": [
        "Mini",
        "Economy",
        "Compatta",
        "Media",
        "Station wagon",
        "SUV"
      ],
      "uses": [
        "Città in due",
        "Coppie con bagaglio leggero",
        "La scelta sicura",
        "Più comfort sui chilometri",
        "Spazio per sci e attrezzatura",
        "Strade invernali e famiglie"
      ],
      "airport": "Aeroporto",
      "seats": "posti"
    },
    "activities": {
      "eyebrow": "GetYourGuide · disponibilità in tempo reale",
      "title": "Tour ancora prenotabili",
      "lead": "Prezzi e posti liberi arrivano direttamente da GetYourGuide. La maggior parte dei tour si può cancellare fino a 24 ore prima.",
      "browse": "Tutti i tour della Lapponia su GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "Lettori di LaplandVibes · dati al {date}",
      "title": "I tour più visti dai nostri lettori",
      "lead": "Questi sono i tour di GetYourGuide che i lettori dei siti LaplandVibes hanno aperto più spesso negli ultimi {days} giorni. La selezione si basa sul nostro conteggio dei clic. Prezzi, recensioni e date libere arrivano direttamente da GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Stanotte",
      "title": "Un letto per stanotte a",
      "lead": "Ogni pulsante apre la ricerca del partner per stanotte, quindi ciò che vede è ciò che è ancora libero.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "ritagliata"
    },
    "sheet": {
      "kicker": "Voli · Hotel · Baite · Auto",
      "h2": "La Lapponia oggi",
      "lead": "Tutto per il viaggio in Lapponia in una sola pagina: i voli più economici da Helsinki, un letto per stanotte, baite in tutta la Lapponia e l’auto a noleggio in aeroporto. Ogni riga apre esattamente quell’offerta.",
      "note": "I prezzi sono letti dai feed e dalle pagine dei partner e cambiano senza preavviso; la pagina del partner ha l’ultima parola. Foto: Lomarengas. Tariffe e loghi delle compagnie: Travelpayouts."
    },
    "list": {
      "sortBy": "Ordina",
      "sortPrice": "Prezzo",
      "sortDate": "Data",
      "sortStars": "Stelle",
      "colCheapest": "Più economici prima",
      "colSoonest": "Partenza più vicina prima",
      "colBestStars": "Meglio valutati prima",
      "showAll": "Mostra tutti ({n})",
      "openFare": "Apri questa tariffa",
      "openSearch": "Apri questa ricerca",
      "seenAt": "{source}, letto il {d}",
      "photoCredit": "Foto: {source}",
      "empty": "Niente da mostrare al momento."
    },
    "chart": {
      "h2": "Quando i voli per la Lapponia costano meno?",
      "lead": "La tariffa più bassa da Helsinki per ogni giorno di partenza dei prossimi tre mesi. Letto il {d}; le tariffe cambiano di ora in ora.",
      "cheapest": "Giorno più economico {d}: {p}",
      "priciest": "Giorno più caro {d}: {p}",
      "empty": "Nessuna tariffa in cache per questo aeroporto, per ora.",
      "note": "Un giorno senza barra significa solo che non è stata trovata una tariffa, non che sia esaurito.",
      "airport": "Aeroporto",
      "single": "{m}: solo un giorno di partenza ha una tariffa in cache ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Buono a sapersi',
    title: 'Offerte in Lapponia, le Sue domande, le nostre risposte.',
    lead: 'Risposte oneste su quando partire, quando prenotare e cosa aspettarsi. Nessun prezzo inventato, nessuna falsa urgenza.',
    items: [
      {
        q: 'Qual è il periodo più economico per visitare la Lapponia?',
        a: 'La tarda primavera e l’estate, all’incirca da maggio ad agosto, sono il periodo più tranquillo ed economico. La stagione dell’aurora è finita e gli impianti sciistici sono chiusi, così le baite in riva al lago che a febbraio erano al completo restano vuote. All’interno dell’inverno, le settimane di media stagione (da metà marzo a metà aprile) costano meno dei picchi di Natale e delle vacanze di febbraio, con neve abbondante e giornate più lunghe.',
      },
      {
        q: 'Con quanto anticipo conviene prenotare un viaggio in Lapponia?',
        a: 'Dipende dalla stagione. Natale e Capodanno sono i periodi più tirati: gli igloo di vetro e le camere familiari del Villaggio di Babbo Natale spesso esauriscono già a fine agosto. La stagione dell’aurora (all’incirca da novembre a marzo) è più tranquilla, ma i weekend più richiesti si riempiono presto. Primavera, estate e autunno raramente richiedono mesi di anticipo. I voli da Helsinki sono di solito più economici se prenotati con qualche settimana di margine, al di fuori dei picchi di Natale, Pasqua e delle vacanze di febbraio.',
      },
      {
        q: 'Vale la pena approfittare delle offerte last-minute per la Lapponia?',
        a: 'Spesso sì, al di fuori dei pochi periodi di picco. Quando una baita, un posto in slitta trainata dagli husky o una caccia all’aurora hanno spazio invenduto a ridosso della data, i partner lo rilasciano alla tariffa in tempo reale, e le escursioni di aurora e husky accettano spesso prenotazioni fino a circa 24 ore prima. Le eccezioni sono Natale, Capodanno, Pasqua e le vacanze scolastiche di febbraio, quando la domanda è alta e aspettare raramente aiuta.',
      },
      {
        q: 'Cosa include un tipico pacchetto per la Lapponia?',
        a: 'Varia da operatore a operatore, quindi leggi sempre cosa è incluso. Un pacchetto comune abbina alcune notti di soggiorno a una o due attività, un safari con gli husky, una caccia all’aurora o un’escursione in motoslitta, e a volte i trasferimenti dall’aeroporto. Su LaplandDeals non vendiamo pacchetti chiusi: selezioniamo gli elementi (voli, soggiorni, attività, noleggio auto) e tu prenoti ciascuno alla tariffa in tempo reale del partner, senza commissioni di intermediazione.',
      },
      {
        q: 'Come si trovano sconti autentici per la Lapponia?',
        a: 'Confronta la tariffa in tempo reale del partner con il prezzo abituale della struttura o dell’operatore, invece di fidarti di una percentuale in evidenza. Viaggia in media stagione o in estate, soggiorna un po’ fuori dai centri più affollati e prenota le attività direttamente su piattaforme affidabili. Ogni prezzo su LaplandDeals rimanda direttamente alla tariffa attuale del partner: non inventiamo mai percentuali né mostriamo conti alla rovescia falsi.',
      },
    ],
  },
  related: {
    eyebrow: 'Dove andare poi',
    title: 'Altro dalla rete #LaplandVibes.',
    lead: 'Siti gemelli che approfondiscono un aspetto del viaggio in Lapponia. Ognuno si apre in una nuova scheda.',
    links: [
      { anchor: 'offerte hotel e pacchetti', blurb: 'Igloo di vetro, suite sotto l’aurora boreale e resort per famiglie in tutta la Lapponia finlandese.' },
      { anchor: 'offerte su attività e safari', blurb: 'Safari con gli husky, cacce all’aurora, escursioni in motoslitta e fattorie di renne con disponibilità in tempo reale.' },
      { anchor: 'pacchetti tour tutto incluso', blurb: 'Itinerari guidati di più giorni che uniscono soggiorni, trasferimenti e attività.' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// DUTCH (Nederlands, beleefdheidsvorm "u")
// ─────────────────────────────────────────────────────────────────────────────

export default it
