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
    titleItalic: 'Fånga erbjudandena',
    titleRest: 'innan de är borta.',
    lead:
      'Sista minuten-priser i Lappland, stugor som släpps i slutet av säsongen och midnattssolsfönster du annars skulle missa.',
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
        body: 'Det 32 dagar långa fönstret från 6 juni, annan säsong, andra erbjudanden.',
      },
      {
        title: 'Bara när det är viktigt',
        body: 'En sammanfattning när det finns riktiga erbjudanden, inte en störtflod. Avprenumerationslänk i varje utskick.',
      },
    ],
    placeholder: 'Din e-postadress',
    cta: 'Få erbjudandena',
    sending: 'Skickar…',
    okTitle: 'Nästan klart.',
    okBody: 'Bekräfta din prenumeration i mejlet vi just skickade.',
    fineprint: 'Bara när det finns något värt att flagga för. Avprenumerera med ett klick. Vi delar aldrig din adress.',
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
    introTitle: 'Vilken flygplats i Lappland du faktiskt bör flyga till',
    introP1: 'Det finns fyra praktiska portar från Helsingfors, och den rätta avgörs av var du sover, inte av biljettpriset. Rovaniemi betjänar staden själv, Ounasvaara och den östliga vägen. Kittilä är den korta transfern till Levi och Ylläs. Ivalo täcker Saariselkä och Enare, längst i norr. Kuusamo är den för Ruka.',
    introP2: 'Själva flygningen tar runt en och en halv timme, så ett billigare pris till fel flygplats kan kosta dig två timmar landsväg i andra änden. Priserna hämtas live från partnern i stället för att lagras, och rutterna flygs av Finnair och Norwegian.',
    eyebrow: 'Flyg',
    h1Italic: 'Flyg till Lappland',
    h1: 'Trip.com-priser i realtid.',
    sub:
      'Helsingfors till varje port till Lappland, förifyllt och daterat. Klicka vidare till Finnairs och Norwegians riktiga priser.',
    seoTitle: 'Flyg till Lappland: Trip.com-priser i realtid',
    seoDesc:
      'Trip.com-flygpriser i realtid: Helsingfors till Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) och Kemi. Direktflyg med Finnair och Norwegian, förifyllda.',
    bottomTitle: 'Reser du från utanför Finland?',
    bottomLead: 'Sök vilken avreseort som helst till valfri flygplats i Lappland på Trip.com.',
    bottomCta: 'Öppna Trip.com flygsök →',
  },
  carsPage: {
    introTitle: 'Vad en hyrbil i Lappland faktiskt måste ha',
    introP1: 'Två saker avgör om en bil fungerar här uppe, och ingen av dem är märket på huven: däcken och markfrigången. Vinterbilar från flygplatserna i Lappland är utrustade för förhållandena, dubbade där uthyraren anger det, så det meningsfulla valet är storleken. En liten bil räcker på huvudvägarna mellan orterna; en fyrhjulsdriven tjänar in sitt pris på oplogade sidovägar och stuginfarter.',
    introP2: 'Upphämtning sker i Rovaniemi, Kittilä, Ivalo och Kuusamo, vilket täcker alla portar på flygsidan, och enkelresa mellan de flesta finska flygplatser går att ordna om du vill flyga in och ut från olika orter. Priserna hämtas live från partnern, så det du ser är dagens pris och inte en gammal skärmbild.',
    eyebrow: 'Biluthyrning',
    h1Italic: 'Vintersäkra bilar',
    h1: 'partnerns priser i realtid.',
    sub:
      'Dubbdäck, fyrhjulsdrift, räckvidd nog för norrskensjakt. Upphämtning på varje flygplats i Lappland, jämför hos DiscoverCars.',
    seoTitle: 'Biluthyrning i Lappland: dubbdäck, fyrhjulsdrift, flygplats',
    seoDesc:
      'Jämför biluthyrning på flygplatserna i Rovaniemi, Kittilä, Ivalo och Kuusamo (Ruka) hos DiscoverCars och se priserna för dina datum.',
    bottomTitle: 'Upphämtning i Helsingfors eller enkelresa?',
    bottomLead: 'Hos DiscoverCars väljer du själv upphämtningsflygplats, även Helsingfors, och i sökningen kan du ange en annan återlämningsplats. En enkelresa kan kosta en avgift för återlämning, så kontrollera den i erbjudandet innan du bokar.',
    bottomCta: 'Öppna DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Varför vi inte säljer ett färdigt paket',
    introP1: 'En paketerad Lapplandsvecka buntar ihop flyg, hotell och två aktiviteter bakom ett pris. Vi listar samma byggstenar var för sig: flyget, boendet, hunddagen, norrskenskvällen. Du bokar var och en till partnerns livepris, så att du ser vad varje del kostar.',
    introP2: 'De flesta resor landar på fyra till sju nätter, vilket räcker till två eller tre stora aktiviteter plus den vädermarginal som norrskensjakt kräver. Bygg utifrån boendet: sängen avgör vilken flygplats som är rätt och vilka aktiviteter som ligger inom räckhåll, inte tvärtom. När du bokar flyg, boende och utflykter var för sig direkt hos arrangören ser du tydliga avbokningsvillkor för varje del.',
    eyebrow: 'Paket',
    h1Italic: 'Bygg din egen',
    h1: 'Lapplandsresa.',
    sub:
      'Vi säljer inga färdiga paket. Vi väljer ut byggstenarna, flyg, boende, huskydagar, norrskensturer, och du bokar varje del till partnerns pris i realtid. Ingen mellanhandsavgift.',
    seoTitle: 'Paketerbjudanden i Lappland: norrsken, familj, weekend',
    seoDesc:
      'Idéer för flerdagarsresor i Lappland: norrskensvecka i Saariselkä, familjeresor i Rovaniemi, weekendresor.',
    curatedTitle: 'Utvalda reseidéer',
    pairTitle: 'Kombinera dessa med ditt boende',
    pairLead: 'Byggstenarna som de flesta resenärer staplar till en 4–7 nätters Lapplandsresa.',
  },
  summerPage: {
    introTitle: 'Argumenten för att åka på sommaren',
    introP1: 'Under 32 dagar, från 6 juni till 7 juli, går solen inte ner i nordligaste Lappland, och det förändrar vad en dag är och inte bara hur den ser ut. Du kan starta en vandring klockan nio på kvällen och komma tillbaka i dagsljus. Efterfrågan faller i maj när norrskenssäsongen tar slut och liftarna stannar, så samma sjönära stugor som var fullbokade i februari har tomma veckor.',
    introP2: 'Slutet av augusti är det andra fönstret: vandringen är som bäst, myggen är borta, och ruskan färgar fjällen före första snön. Ta med en sovmask och se ljuset som skälet att åka, inte som ett problem att hantera.',
    eyebrow: 'Midnattssol · 6 juni – 7 juli',
    h1Italic: 'Sommaren i Lappland',
    h1: 'är det dolda fyndet.',
    sub:
      'I 32 dygn går solen aldrig ner. Stugor vid sjön för en bråkdel av decemberpriserna. Vandringen kulminerar i slutet av augusti, ren luft, inga myggor, guldgul ruska.',
    seoTitle: 'Sommarerbjudanden i Lappland: midnattssol och vandring',
    seoDesc:
      'I 32 dygn går solen aldrig ner i finska Lappland (6 juni – 7 juli). Stugor vid sjön för en bråkdel av vinterpriserna och vandring i Pallas-Yllästunturi.',
    offersTitle: 'Sommarerbjudanden, partnerns priser i realtid',
    offersFallback: 'Sommarerbjudanden håller på att väljas ut, kom tillbaka snart.',
    reasonsTitle: 'Tre ärliga skäl till att sommaren är billigare',
    reasons: [
      {
        title: 'Efterfrågan sjunker i maj',
        body: 'Norrskenssäsongen tar slut, skidorterna stänger. Stugor som var fullbokade i februari har tomma veckor.',
      },
      {
        title: 'Lappland står vidöppet',
        body: 'Samma fjäll, samma sjöar, samma vildmark.',
      },
      {
        title: 'Dagsljuset är oändligt',
        body: 'Du vandrar vid midnatt. Du badar klockan 2 på natten. Du får en längre dag att resa på.',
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
      "lead": "Välj flygplats och den bilklass som passar din resa. Knappen öppnar DiscoverCars prisjämförelse för flygplatsen. Fyll i dina datum där, så ser du vilka bilar som är lediga och vad de kostar.",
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
      "lead": "Allt för resan till Lappland på en sida: de billigaste flygen från Helsingfors, en säng för i natt, stugor i hela Lappland och hyrbil på flygplatsen. Varje rad öppnar just det erbjudandet.",
      "note": "Priserna läses från partnernas flöden och sidor och ändras utan förvarning; partnerns sida har sista ordet. Bilder: Lomarengas. Flygpriser och flygbolagens märken: Travelpayouts."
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
      "lead": "Det lägsta priset från Helsingfors för varje avresedag de kommande tre månaderna. Läst {d}; priserna ändras varje timme.",
      "cheapest": "Billigaste dagen {d}: {p}",
      "priciest": "Dyraste dagen {d}: {p}",
      "empty": "Inga cachade priser för den här flygplatsen ännu.",
      "note": "En dag utan stapel betyder bara att inget pris hittades, inte att den är slutsåld.",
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
