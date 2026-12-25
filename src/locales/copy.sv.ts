import type { SectionCopy } from './types'

// SWEDISH (sv) — du-form, plain natural Swedish, no filler.
// Prices "189 €", decimal comma, lowercase months, Finnish place names verbatim
// (Levi/Ylläs/Saariselkä/Rovaniemi/Inari), Helsingfors exonym.

const sv: SectionCopy = {
  nav: {
    hotels: 'Hotell',
    activities: 'Aktiviteter',
    flights: 'Flyg',
    cars: 'Bilar',
    packages: 'Paket',
    summer: 'Sommar',
    tonightsCta: 'Kvällens erbjudanden',
  },
  hero: {
    eyebrow: 'Last minute · Billiga erbjudanden · Norrskenssäsong',
    h1Line1Italic: 'Billiga sista minuten-',
    h1Line1Bold: '',
    h1Line2: 'erbjudanden i Lappland.',
    lead:
      'Lediga hotellnätter, osålda platser på husky- och skoterturer, billiga paket och lediga stugor, allt på ett ställe. Ett klick tar dig direkt till partnerns aktuella pris.',
    primary: 'Kvällens hotellerbjudanden',
    secondary: 'Billiga norrskensturer',
    eyebrowSummer: 'Last minute · Billiga erbjudanden · Midnattssol',
    leadSummer:
      'Årets billigaste säsong: stugor i midnattssol under vinterpriser, lediga aktivitetsplatser, flyg till Rovaniemi och biluthyrning för sommaren. Ett klick tar dig direkt till partnerns aktuella pris.',
    secondarySummer: 'Erbjudanden i midnattssol',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Vad kostar en Lapplandsresa i\u00A0dag?',
    lead: 'Flyg, stuga, ett rum i natt och hyrbil på flygplatsen: välj något så ser du dagens siffror.',
    listLabel: 'Delarna i en Lapplandsresa i dag',
    flight: 'Flyg till Rovaniemi',
    cabin: 'Stuga',
    tonight: 'Hotell i natt',
    car: 'Hyrbil',
    cabinCount: '{n} stugor',
    photo: 'Foto',
    photoAlt: 'Snöiga stränder vid forsen Myllykoski och den gamla kvarnen i Kuusamo',
    soonFare: 'Avgång inom 14 dagar',
    tonightStay: 'Incheckning i dag, utcheckning i morgon',
    tonightPrice: 'Lediga rum och priser hos {partner}',
    tonightCta: 'Se priserna för i natt',
    carPickup: 'Du hämtar bilen på flygplatsen. Datumen väljer du hos DiscoverCars, och där ser du vilka bilar som är lediga och vad de kostar.',
    others: 'Andra alternativ',
    empty: 'Dagens priser gick inte att hämta just nu.',
    emptyCta: 'Hotell i Lappland hos partnern',
  },
  sections: {
    pickEyebrow: 'Redaktionens val',
    pickTitle: 'Lugnt utvald för säsongen som kommer.',
    pickLead:
      'Ställen värda att tipsa en vän om.',
    pickCta: 'Alla hotell',

    categoriesEyebrow: 'Bläddra efter kategori',
    categoriesTitle: 'Hitta din typ av Lappland-erbjudande.',

    lastMinEyebrow: 'Fönster för sista minuten',
    lastMinTitle: 'Reser du inom de närmaste två veckorna?',
    lastMinLead:
      'Stugnätter, huskyplatser och norrskensturer som ofta har platser kvar i sista stund. Partnerns tillgänglighet i realtid, uppdaterad vid varje klick.',

    summerEyebrow: 'Midnattssol · 6 juni – 7 juli',
    summerTitle: 'Sommaren i Lappland är det dolda fyndet.',
    summerLead:
      'I 32 dygn går solen aldrig ner. Stugor vid sjön för en bråkdel av decemberpriserna. Vandringen kulminerar i slutet av augusti, ren luft, inga myggor, guldgul ruska.',
    summerCta: 'Bläddra bland sommaren',

    everythingEyebrow: 'Allt',
    everythingTitle: 'Dagens katalog.',
  },
  tiles: [
    { label: 'Hotell & stugor', hint: 'Glasigloor · Vid backen · Vildmarkslodger' },
    { label: 'Aktiviteter', hint: 'Husky · Norrsken · Skoter · Ren' },
    { label: 'Flyg', hint: 'Helsingfors till Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Biluthyrning', hint: 'Fyrhjulsdrift · Dubbdäck · Upphämtning på flygplatsen' },
    { label: 'Paket', hint: 'Norrskensvecka · Familjeresor · Weekendresor' },
    { label: 'Sommar', hint: 'Midnattssol · Vandring · Stugor vid sjön' },
  ],
  card: {
    livePrices: 'Boka via',
    seeDeals: 'Se erbjudanden',
    browse: 'Bläddra',
    flags: {
      'last-minute': 'Sista minuten',
      'end-of-season': 'Slutet av säsongen',
      summer: 'Midnattssol',
      package: 'Flera dagar',
      'editor-pick': 'Redaktionens val',
    },
  },
  trust: [
    {
      title: 'Ärlig kuratering',
      body: 'Partnerns priser i realtid. Aldrig påhittad procent eller falska nedräkningar.',
    },
    {
      title: 'Granskat av lokalbor',
      body: 'Utvalt av människor som reser och skriver från finska Lappland.',
    },
    {
      title: 'En del av #LaplandVibes',
      body: '27+ systersajter. Ett ekosystem, en enda källa att lita på.',
    },
  ],
  newsletter: {
    kicker: 'Nyhetsbrevet #LaplandVibes',
    titleItalic: 'Få veta mer',
    titleRest: 'om nya annonser.',
    lead:
      'Vi berättar när stugor och rum är billigare. Vi skriver när det finns något att berätta.',
    benefits: [
      {
        title: 'Partnerns riktiga priser',
        body: 'Priser i realtid som hämtas i samma stund du klickar. Ingen påhittad procent.',
      },
      {
        title: 'Släpp i sista stund',
        body: 'Stugnätter under golvpris, skidveckor som fylls, huskyplatser utanför högsäsong.',
      },
      {
        title: 'Sommar & midnattssol',
        body: '32-dagarsfönster från 6.6, olika säsong, olika annonser.',
      },
      {
        title: 'Bara när det är viktigt',
        body: 'En sammanfattning, ingen flod. Avregistreringslänk i varje utskick.',
      },
    ],
    placeholder: 'Din e-postadress',
    cta: 'Gå med i listan',
    sending: 'Skickar…',
    okTitle: 'Bekräfta prenumerationen nu.',
    okBody: 'Vi har skickat ett mejl till dig. Öppna det och klicka på länken.',
    fineprint: 'Du kan avsluta prenumerationen när som helst.',
    error: 'Kunde inte prenumerera just nu. Försök igen om en stund.',
  },
  hotelsPage: {
    eyebrow: 'Hotell & stugor',
    h1Italic: 'Lapplands hotell',
    h1: 'priser i realtid, i kväll.',
    sub:
      'Glasigloor i norrskensbältet, boende vid backen i Levi, vildmarkslodger i Ylläs, familjehotell i Rovaniemi. Jämför kvällens priser i realtid.',
    seoTitle: "Lediga rum och stugor i Lappland i sista minuten",
    seoDesc:
      "Hotell och stugägare i finska Lappland lägger själva ut lediga nätter här när någon avbokar eller en natt står tom. Du bokar direkt hos boendet.",
    bottomTitle: 'Ser du inte ditt resmål?',
    bottomLead: 'Sök orter i Lappland direkt på Sembo.',
    bottomCta: 'Bläddra bland alla hotell i Lappland →',
  },
  activitiesPage: {
    eyebrow: 'Aktiviteter',
    h1Italic: 'Aktiviteter i Lappland',
    h1: 'tillgänglighet i realtid.',
    sub:
      'Huskysafarier, norrskensturer, skoterexpeditioner, besök på rengårdar, pimpelfiske. Tillgänglighet i realtid på GetYourGuide, inga falska nedräkningar, ingen påhittad procent.',
    seoTitle: "Sista minuten-turer i Lappland. Lediga platser",
    seoDesc:
      "Lediga platser på turer i finska Lappland. Du ser avgångstid, längd och pris innan du bokar. Avgångarna hämtas från arrangörernas kalendrar.",
    bottomTitle: 'Bläddra i hela Lappland-katalogen',
    bottomLead: '900+ turer, dagsturer och flerdagarsäventyr på GetYourGuide.',
    bottomCta: 'Alla aktiviteter i Lappland →',
  },
  flightsPage: {
    introTitle: 'Vilken flygplats ska du flyga till?',
    introP1: 'Välj flygplats efter var du ska bo. Flyg till Rovaniemi om du stannar i staden. Kittilä ligger närmast Levi och Ylläs, Ivalo närmast Saariselkä och Enare och Kuusamo närmast Ruka.',
    introP2: 'Ett billigt flyg till fel flygplats kan betyda två timmar i bil. Kontrollera avståndet till hotellet innan du köper biljetten.',
    eyebrow: 'Flyg',
    h1Italic: 'Flyg till Lappland',
    h1: 'Trip.com-priser i realtid.',
    sub:
      'Välj flygplats, så ser du flyg från Helsingfors och priser på Trip.com.',
    seoTitle: 'Flyg till Lappland: Trip.com-priser i realtid',
    seoDesc:
      'Trip.com-flygpriser i realtid: Helsingfors till Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) och Kemi. Direktflyg med Finnair och Norwegian, förifyllda.',
    bottomTitle: 'Reser du från utanför Finland?',
    bottomLead: 'Sök flyg från din egen stad på Trip.com.',
    bottomCta: 'Öppna Trip.com flygsök →',
  },
  carsPage: {
    introTitle: 'Vilken bil behöver du?',
    introP1: 'En liten bil räcker på huvudvägarna. Fyrhjulsdrift hjälper om du kör på en oplogad stugväg. På vintern måste bilen ha vinterdäck. Kontrollera det i bokningen.',
    introP2: 'Du kan hämta bilen i Rovaniemi, Kittilä, Ivalo eller Kuusamo. Ofta kan du lämna den på en annan flygplats, men det kostar extra.',
    eyebrow: 'Biluthyrning',
    h1Italic: 'Vintersäkra bilar',
    h1: 'partnerns priser i realtid.',
    sub:
      'Välj flygplats och jämför bilar på DiscoverCars.',
    seoTitle: 'Biluthyrning i Lappland: dubbdäck, fyrhjulsdrift, flygplats',
    seoDesc:
      'Jämför biluthyrning på flygplatserna i Rovaniemi, Kittilä, Ivalo och Kuusamo (Ruka) hos DiscoverCars och se priserna för dina datum.',
    bottomTitle: 'Vill du lämna bilen någon annanstans?',
    bottomLead: 'Välj en annan återlämningsplats i sökningen. Det kan tillkomma en avgift, så se priset innan du bokar.',
    bottomCta: 'Öppna DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Sätt ihop resan själv',
    introP1: 'Vi säljer inga färdiga paket. Du bokar flyg, boende och turer var för sig. Då ser du vad varje del kostar.',
    introP2: 'Fyra till sju nätter är en bra längd. Du hinner med två eller tre turer och har många kvällar för norrskenet. Boka boendet först och flyget efter det.',
    eyebrow: 'Paket',
    h1Italic: 'Bygg din egen',
    h1: 'Lapplandsresa.',
    sub:
      'Välj boende, flyg och turer. Du bokar varje del direkt hos partnern.',
    seoTitle: 'Paketerbjudanden i Lappland: norrsken, familj, weekend',
    seoDesc:
      'Idéer för flerdagarsresor i Lappland: norrskensvecka i Saariselkä, familjeresor i Rovaniemi, weekendresor.',
    curatedTitle: 'Idéer för resan',
    pairTitle: 'Mer till resan',
    pairLead: 'Det här bokar många till en resa på 4–7 nätter.',
  },
  summerPage: {
    introTitle: 'Varför komma på sommaren?',
    introP1: 'Vid polcirkeln går solen inte ner från 6 juni till 7 juli. Du kan ta en promenad klockan nio på kvällen och komma tillbaka i dagsljus. Fler stugor är lediga än på vintern.',
    introP2: 'I slutet av augusti är myggen få, och i början av september kommer höstfärgerna. Ta med en sovmask i juni och juli.',
    eyebrow: 'Midnattssol · 6 juni – 7 juli',
    h1Italic: 'Sommaren i Lappland',
    h1: 'betyder midnattssol.',
    sub:
      'Solen går inte ner. Du kan vandra, bada och paddla.',
    seoTitle: 'Lapplands sommar: boende under midnattssolen och vandring',
    seoDesc:
      'Vid polcirkeln går solen inte ner under 32 dygn (6.6–7.7). Midnattsolresor, vandringar i Pallas-Yllästunturi och sjönära stugor.',
    offersTitle: 'Boende och turer för sommaren',
    offersFallback: 'Det finns inga sommarannonser ännu.',
    reasonsTitle: 'Tre skäl att komma på sommaren',
    reasons: [
      {
        title: 'Det finns lediga stugor',
        body: 'Skidanläggningarna är stängda, så turisterna är färre.',
      },
      {
        title: 'Gott om plats på lederna',
        body: 'Du kan vandra på samma fjäll där man åker skidor på vintern.',
      },
      {
        title: 'Ljust även på natten',
        body: 'Du kan vandra vid midnatt och bada på natten.',
      },
    ],
    cta: 'Hitta en sommarvecka →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Flyg från Helsingfors",
      "title": "Billigaste flygen till Lappland just nu",
      "lead": "Det lägsta priset till varje flygplats i Lappland och den billigaste avgången inom de närmaste 14 dagarna. Varje rad öppnar exakt det priset.",
      "soon": "Närmaste 14 dagarna",
      "anyDate": "Billigaste datum",
      "oneWay": "enkel resa",
      "roundTrip": "tur och retur",
      "from": "från",
      "checked": "Priser kontrollerade {time}",
      "all": "Alla flygerbjudanden"
    },
    "cabins": {
      "eyebrow": "Lomarengas · uppdateras varje dag",
      "title": "Stugor i Lappland och Ruka",
      "lead": "Stugor i Levi, Ylläs, Saariselkä och på andra håll i Lappland, plus Ruka. Öppna en stuga för att se lediga datum och priset för dina datum hos Lomarengas.",
      "weekFrom": "vecka från",
      "guests": "pers.",
      "lastMinute": "Sista minuten-stugor i Lappland",
      "lastMinuteLead": "Lomarengas sänker priset på ankomster som bara är några dagar bort. Länken öppnar det filtret för Lappland.",
      "view": "Visa stugan",
      "updated": "Flödet uppdaterat {date}",
      "perWeek": "/vecka",
      "bedrooms": "sovrum",
      "starsLabel": "Lomarengas-kvalitet",
      "priceAt": "Pris hos Lomarengas",
      "sortSmall": "Minsta",
      "sortLarge": "Största",
      "colSmall": "Minsta först",
      "colLarge": "Största först"
    },
    "cars": {
      "titleGuide": "Vilken bil passar din Lapplandsresa?",
      "lead": "Välj flygplats och bilstorlek. Du ser lediga bilar och priser på DiscoverCars.",
      "priceAt": "Pris hos DiscoverCars",
      "orSimilar": "eller liknande",
      "classNames": [
        "Minibil",
        "Economy",
        "Kompakt",
        "Mellanklass",
        "Kombi",
        "SUV"
      ],
      "uses": [
        "Stadskörning för två",
        "Par med lätt packning",
        "Det trygga allroundvalet",
        "Mer komfort för milen",
        "Plats för skidor och packning",
        "Vintervägar och familjer"
      ],
      "airport": "Flygplats",
      "seats": "platser"
    },
    "activities": {
      "eyebrow": "GetYourGuide · tillgänglighet i realtid",
      "title": "Turer som fortfarande går att boka",
      "lead": "Priser och lediga platser kommer direkt från GetYourGuide. De flesta turer kan avbokas upp till 24 timmar innan.",
      "browse": "Alla turer i Lappland på GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "LaplandVibes läsare · per {date}",
      "title": "Turerna våra läsare tittar mest på",
      "lead": "Det här är de GetYourGuide-turer som läsarna på LaplandVibes-sajterna har klickat på mest de senaste {days} dagarna. Urvalet bygger på vår egen klickräkning. Priser, omdömen och lediga datum kommer direkt från GetYourGuide."
    },
    "tonight": {
      "eyebrow": "I natt",
      "title": "Ett rum i natt i",
      "lead": "Varje knapp öppnar partnerns sökning för i natt, så det som visas är det som fortfarande är ledigt.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "beskuren"
    },
    "sheet": {
      "kicker": "Flyg · Hotell · Stugor · Hyrbilar",
      "h2": "Lappland i dag",
      "lead": "På den här sidan ser du flyg, rum, stugor och bilar. Varje rad leder direkt till annonsen.",
      "note": "Priserna kan ändras. Du betalar det pris som du ser på partnerns sida. Bilderna kommer från Lomarengas och flygpriserna från Travelpayouts."
    },
    "list": {
      "sortBy": "Sortera",
      "sortPrice": "Pris",
      "sortDate": "Datum",
      "sortStars": "Stjärnor",
      "colCheapest": "Billigast först",
      "colSoonest": "Närmast avgång först",
      "colBestStars": "Bäst betyg först",
      "showAll": "Visa alla {n}",
      "openFare": "Öppna det här priset",
      "openSearch": "Öppna sökningen",
      "seenAt": "{source}, läst {d}",
      "photoCredit": "Bilder: {source}",
      "empty": "Inget att visa just nu."
    },
    "chart": {
      "h2": "När är flygen till Lappland billigast?",
      "lead": "Se det billigaste flyget från Helsingfors för varje dag under tre månader. Priserna lästes {d}.",
      "cheapest": "Billigaste dagen {d}: {p}",
      "priciest": "Dyraste dagen {d}: {p}",
      "empty": "Det finns inga priser för den här flygplatsen ännu.",
      "note": "Om en dag saknar stapel hittade vi inget pris. Det kan ändå finnas platser på flyget.",
      "airport": "Flygplats",
      "single": "{m}: bara en avresedag har ett pris i cachen ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Bra att veta',
    title: 'Lapplandserbjudanden: svar på dina frågor.',
    lead: 'Ärliga svar om tajming, bokningsfönster och vad du kan vänta dig. Inga påhittade priser, ingen falsk brådska.',
    items: [
      {
        q: 'När är det billigast att besöka Lappland?',
        a: 'Sen vår och sommar, ungefär maj till augusti, är lugnast och mest prisvärda. Norrskenssäsongen är slut och skidorterna har stängt, så stugor vid sjön som var slutsålda i februari står tomma. Inom vintern är mellansäsongsveckorna (mitten av mars till mitten av april) billigare än topparna vid jul och sportlovet, samtidigt som snötäcket är som djupast och dagarna längre.',
      },
      {
        q: 'Hur långt i förväg bör jag boka en Lapplandsresa?',
        a: 'Det beror på säsongen. Jul och nyår är svårast att få plats på: glasigloor och familjerum i Jultomtens by är ofta fullbokade i slutet av augusti. Norrskenssäsongen (ungefär november till mars) är lugnare, men populära helger fylls tidigt. Vår, sommar och höst kräver sällan flera månaders framförhållning. Flyg från Helsingfors är oftast billigast om du bokar några veckor i förväg, utanför topparna vid jul, påsk och sportlovet.',
      },
      {
        q: 'Är sista minuten-erbjudanden i Lappland värda det?',
        a: 'Ofta, ja, utanför de få topparna. När en stuga, huskyplats eller norrskenstur har osålda platser nära datumet släpper partnern dem till priset i realtid, och norrskens- och huskyturer tar ofta emot bokningar fram till cirka 24 timmar innan. Undantagen är jul, nyår, påsk och sportlovet, när efterfrågan är hög och det sällan lönar sig att vänta.',
      },
      {
        q: 'Vad ingår i ett typiskt Lappland-paket?',
        a: 'Det varierar mellan arrangörer, så läs alltid vad som ingår. Ett vanligt paket kombinerar några nätters boende med en eller två aktiviteter, en huskysafari, en norrskenstur eller en skotertur, och ibland flygplatstransfer. På LaplandDeals säljer vi inga färdiga paket; vi väljer ut byggstenarna (flyg, boende, aktiviteter, biluthyrning) så att du bokar varje del till partnerns pris i realtid utan mellanhandsavgift.',
      },
      {
        q: 'Hur hittar jag äkta rabatter i Lappland?',
        a: 'Jämför partnerns pris i realtid med boendets eller arrangörens normalpris i stället för att lita på en procentsiffra i rubriken. Res under mellansäsong eller sommar, bo en bit utanför de mest populära orterna och boka aktiviteter direkt via pålitliga plattformar. Varje pris på LaplandDeals länkar direkt till partnerns aktuella pris, vi hittar aldrig på procent eller kör falska nedräkningar.',
      },
    ],
  },
  related: {
    eyebrow: 'Vart härnäst',
    title: 'Mer från nätverket #LaplandVibes.',
    lead: 'Systersajter som går djupare på ett hörn av en Lapplandsresa. Var och en öppnas i en ny flik.',
    links: [
      { anchor: 'hotellerbjudanden & paket', blurb: 'Glasigloor, norrskenssviter och familjeresorter i finska Lappland.' },
      { anchor: 'erbjudanden på aktiviteter & safarier', blurb: 'Huskysafarier, norrskensturer, skoterturer och rengårdar med tillgänglighet i realtid.' },
      { anchor: 'all-inclusive-turpaket', blurb: 'Guidade flerdagarsupplägg som syr ihop boende, transfer och aktiviteter.' },
    ],
  },
}

export default sv
