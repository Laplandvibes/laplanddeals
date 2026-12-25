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
    titleItalic: 'Scopra',
    titleRest: 'sui nuovi annunci.',
    lead:
      "Le diciamo quando baite e camere costano meno. Scriviamo quando c’è qualcosa da raccontare.",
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
        body: 'La finestra di 32 giorni dal 6.6, un\'altra stagione, altri annunci.',
      },
      {
        title: 'Solo quando conta',
        body: 'Un riepilogo, non una valanga. Link per disiscriversi in ogni invio.',
      },
    ],
    placeholder: 'Il Suo indirizzo e-mail',
    cta: 'Iscriviti alla lista',
    sending: 'Invio in corso…',
    okTitle: 'Ora confermi l’iscrizione.',
    okBody: 'Le abbiamo inviato un’e-mail. La apra e clicchi sul link.',
    fineprint: 'Può annullare l’iscrizione in qualsiasi momento.',
    error: 'Impossibile iscrivere ora. Riprovi tra poco.',
  },
  hotelsPage: {
    eyebrow: 'Hotel & baite',
    h1Italic: 'Hotel in Lapponia',
    h1: 'tariffe in tempo reale, stanotte.',
    sub:
      "Igloo di vetro sotto la fascia aurorale, hotel a bordo pista a Levi, lodge nella natura a Ylläs, hotel per famiglie a Rovaniemi. Confronti le tariffe di stanotte in tempo reale.",
    seoTitle: "Camere e baite libere in Lapponia, last minute",
    seoDesc:
      "Hotel e proprietari di baite della Lapponia finlandese pubblicano qui le notti libere dopo una cancellazione. Si prenota direttamente con la struttura.",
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
      "Posti liberi per escursioni nella Lapponia finlandese. Orario, durata e prezzo si vedono prima di prenotare e arrivano dal calendario dell’organizzatore.",
    bottomTitle: 'Sfogli il catalogo completo della Lapponia',
    bottomLead: '900+ tour, escursioni giornaliere e avventure di più giorni su GetYourGuide.',
    bottomCta: 'Tutte le attività in Lapponia →',
  },
  flightsPage: {
    introTitle: 'In quale aeroporto atterrare?',
    introP1: 'Scelga l’aeroporto in base a dove dorme. Voli a Rovaniemi se resta in città. Kittilä è il più vicino a Levi e Ylläs, Ivalo a Saariselkä e Inari, e Kuusamo a Ruka.',
    introP2: 'Un volo economico per l’aeroporto sbagliato può significare due ore di auto. Controlli la distanza dall’hotel prima di comprare il biglietto.',
    eyebrow: 'Voli',
    h1Italic: 'Voli per la Lapponia',
    h1: 'tariffe Trip.com in tempo reale.',
    sub:
      "Scelga un aeroporto per vedere i voli da Helsinki e i prezzi su Trip.com.",
    seoTitle: 'Voli per la Lapponia, Offerte Trip.com da Helsinki',
    seoDesc:
      'Tariffe voli Trip.com in tempo reale: Helsinki per Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) e Kemi. Voli diretti Finnair e Norwegian.',
    bottomTitle: 'Parte da fuori della Finlandia?',
    bottomLead: 'Cerchi un volo dalla Sua città su Trip.com.',
    bottomCta: 'Apri la ricerca voli Trip.com →',
  },
  carsPage: {
    introTitle: 'Di quale auto ha bisogno?',
    introP1: 'Per le strade principali basta un’auto piccola. La trazione integrale aiuta su una strada per le baite non sgomberata dalla neve. In inverno l’auto deve avere gli pneumatici invernali. Lo controlli nella prenotazione.',
    introP2: 'Può ritirare l’auto a Rovaniemi, Kittilä, Ivalo o Kuusamo. Spesso si può riconsegnare in un altro aeroporto, ma si paga a parte.',
    eyebrow: 'Autonoleggio',
    h1Italic: 'Auto pronte per l\'inverno',
    h1: 'tariffe partner in tempo reale.',
    sub:
      "Scelga un aeroporto e confronti le auto su DiscoverCars.",
    seoTitle: 'Offerte autonoleggio Lapponia, Gomme chiodate, 4x4',
    seoDesc:
      "Confronti l'autonoleggio negli aeroporti di Rovaniemi, Kittilä, Ivalo e Kuusamo (Ruka) su DiscoverCars e veda i prezzi per le Sue date.",
    bottomTitle: 'Vuole riconsegnare l’auto altrove?',
    bottomLead: 'Scelga un altro luogo di riconsegna nella ricerca. Può esserci un costo, quindi guardi il prezzo prima di prenotare.',
    bottomCta: 'Apri DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Componga il viaggio da sé',
    introP1: 'Non vendiamo pacchetti pronti. Volo, alloggio ed escursioni si prenotano separatamente. Così vede quanto costa ogni cosa.',
    introP2: 'Da quattro a sette notti è una buona durata. C’è tempo per due o tre escursioni e restano molte sere per l’aurora boreale. Prenoti prima l’alloggio e poi il volo.',
    eyebrow: 'Pacchetti',
    h1Italic: 'Componga il Suo',
    h1: 'viaggio in Lapponia.',
    sub:
      "Scelga alloggio, volo ed escursioni. Ogni cosa si prenota direttamente con il partner.",
    seoTitle: 'Offerte pacchetti Lapponia, Settimana aurora, weekend',
    seoDesc:
      'Ispirazioni di itinerario di più giorni in Lapponia: settimana aurora a Saariselkä, vacanza in famiglia a Rovaniemi, weekend. Ogni elemento si prenota a parte.',
    curatedTitle: 'Idee per il viaggio',
    pairTitle: 'Altro per il viaggio',
    pairLead: 'Molti prenotano queste cose per un viaggio di 4–7 notti.',
  },
  summerPage: {
    introTitle: 'Perché venire in estate?',
    introP1: 'Al Circolo Polare Artico il sole non tramonta dal 6 giugno al 7 luglio. Può uscire a passeggiare alle nove di sera e tornare con la luce. Ci sono più baite libere che in inverno.',
    introP2: 'A fine agosto ci sono poche zanzare, e a inizio settembre arrivano i colori dell’autunno. A giugno e luglio porti una mascherina per dormire.',
    eyebrow: 'Sole di mezzanotte · 6 giugno – 7 luglio',
    h1Italic: "L'estate in Lapponia",
    h1: "significa il sole di mezzanotte.",
    sub:
      "Il sole non tramonta. Puoi fare escursioni, nuotare e pagaiare.",
    seoTitle: 'Estate in Lapponia: alloggi sotto il sole di mezzanotte e trekking',
    seoDesc:
      'Al circolo polare artico il sole non tramonta per 32 giorni (6.6–7.7). Escursioni al sole di mezzanotte, trekking nel Pallas-Yllästunturi e case in riva al lago.',
    offersTitle: 'Alloggi ed escursioni per l’estate',
    offersFallback: "Non ci sono ancora annunci estivi.",
    reasonsTitle: 'Tre motivi per venire in estate',
    reasons: [
      {
        title: 'Ci sono baite libere',
        body: "Le stazioni sciistiche sono chiuse, quindi i visitatori sono meno.",
      },
      {
        title: 'C’è spazio sui sentieri',
        body: 'Può camminare sugli stessi fjäll dove in inverno si scia.',
      },
      {
        title: 'C’è luce anche di notte',
        body: 'Può camminare a mezzanotte e nuotare di notte.',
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
      "lead": "Scelga l’aeroporto e la grandezza dell’auto. Vede le auto libere e i prezzi su DiscoverCars.",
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
      "lead": "In questa pagina vedi voli, camere, case e auto. Ogni riga porta direttamente all'annuncio.",
      "note": "I prezzi possono cambiare. Paga il prezzo che vede sul sito del partner. Le foto sono di Lomarengas e i prezzi dei voli di Travelpayouts."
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
      "lead": "Vede il volo più economico da Helsinki per ogni giorno, per tre mesi. Prezzi letti il {d}.",
      "cheapest": "Giorno più economico {d}: {p}",
      "priciest": "Giorno più caro {d}: {p}",
      "empty": "Per questo aeroporto non ci sono ancora prezzi.",
      "note": "Se in un giorno manca la barra, non abbiamo trovato un prezzo. Sul volo possono comunque esserci posti.",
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
