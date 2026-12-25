import type { SectionCopy } from './types'

const fi: SectionCopy = {
  nav: {
    hotels: 'Hotellit',
    activities: 'Aktiviteetit',
    flights: 'Lennot',
    cars: 'Autot',
    packages: 'Matkapaketit',
    summer: 'Kesä',
    tonightsCta: 'Tämän illan tarjoukset',
  },
  hero: {
    eyebrow: 'Last minute · Vapautuneet paikat · Revontulikausi',
    h1Line1Italic: 'Halvat viime hetken',
    h1Line1Bold: '',
    h1Line2: 'diilit Lappiin.',
    lead:
      'Vapautuneet hotelliyöt, täyttymättömät husky- ja kelkkaretket, edulliset paketit ja vapaat mökit yhdessä paikassa. Klikkaus vie kumppanin sivulle, jossa näet ja varaat ajantasaisen hinnan.',
    primary: 'Illan hotellidiilit',
    secondary: 'Halvat revontuliretket',
    eyebrowSummer: 'Last minute · Vapautuneet paikat · Yötön yö',
    leadSummer:
      'Vuoden halvin kausi: yöttömän yön mökit talvihintoja halvemmalla, vapaat retkipaikat, lennot Rovaniemelle ja kesän vuokra-autot. Klikkaus vie kumppanin sivulle, jossa näet ja varaat ajantasaisen hinnan.',
    secondarySummer: 'Yötön yö -diilit',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Mitä Lapin-matka maksaa tänään?',
    lead: 'Lento, mökki, yöpaikka tälle yölle ja auto kentältä: valitse, niin näet tämän päivän tiedon.',
    listLabel: 'Lapin-matkan osat tänään',
    flight: 'Lento Rovaniemelle',
    cabin: 'Mökki',
    tonight: 'Hotelli tänä yönä',
    car: 'Vuokra-auto',
    cabinCount: '{n} mökkiä',
    photo: 'Kuva',
    photoAlt: 'Myllykosken lumiset rannat ja vanha mylly Kuusamossa',
    soonFare: 'Lähtö 14 päivän sisällä',
    tonightStay: 'Tulo tänään, lähtö huomenna',
    tonightPrice: 'Vapaat huoneet ja hinnat: {partner}',
    tonightCta: 'Katso tämän yön hinnat',
    carPickup: 'Nouto lentoasemalta. Päivät valitset DiscoverCarsissa, ja siellä näet vapaat autot ja hinnat.',
    others: 'Muut vaihtoehdot',
    empty: 'Tämän päivän hintoja ei juuri nyt saatu luettua.',
    emptyCta: 'Lapin hotellit kumppanin sivulla',
  },
  sections: {
    pickEyebrow: 'Toimituksen poiminta',
    pickTitle: 'Käsin valittu tulevalle kaudelle.',
    pickLead:
      'Paikat, joihin lähettäisimme ystävämme.',
    pickCta: 'Kaikki hotellit',

    categoriesEyebrow: 'Selaa kategorian mukaan',
    categoriesTitle: 'Etsi tarjous omaan matkaasi.',

    lastMinEyebrow: 'Last-minute -ikkuna',
    lastMinTitle: 'Lähdössä parin viikon sisällä?',
    lastMinLead:
      'Mökkiöitä, huskypaikkoja ja revontulisafareita, joissa on usein vapaita paikkoja viime hetkellä. Vapaat paikat ja hinnan näet suoraan kumppanilta.',

    summerEyebrow: 'Yötön yö · 6.6.–7.7.',
    summerTitle: 'Lapin kesä on salainen tarjous.',
    summerLead:
      'Aurinko ei laske 32 vuorokauteen. Järvenrantamökit murto-osalla joulukuun hinnoista. Vaeltaminen parhaimmillaan elokuun lopussa, puhdas ilma, ei hyttysiä, ruskan kulta.',
    summerCta: 'Selaa kesää',

    everythingEyebrow: 'Kaikki',
    everythingTitle: 'Tämän päivän valikoima.',
  },
  tiles: [
    { label: 'Hotellit & mökit', hint: 'Lasi-iglut · Rinneläheiset · Erämaalodget' },
    { label: 'Aktiviteetit', hint: 'Husky · Revontulet · Moottorikelkka · Porot' },
    { label: 'Lennot', hint: 'Helsinki–Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Autovuokraus', hint: '4WD · Talvirenkaat · Lentokenttänouto' },
    { label: 'Matkapaketit', hint: 'Revontuliviikko · Perheloma · Viikonloppureissu' },
    { label: 'Kesä', hint: 'Yötön yö · Vaellus · Järvenrantamökit' },
  ],
  card: {
    livePrices: 'Varauspalvelu',
    seeDeals: 'Katso tarjoukset',
    browse: 'Selaa',
    flags: {
      'last-minute': 'Viime hetki',
      'end-of-season': 'Kauden loppu',
      summer: 'Yötön yö',
      package: 'Monipäiväinen',
      'editor-pick': 'Toimituksen valinta',
    },
  },
  trust: [
    {
      title: 'Ei keksittyjä alennuksia',
      body: 'Näet hinnan kumppanin omalla sivulla.',
    },
    {
      title: 'Tehty Suomessa',
      body: 'Kirjoitamme tekstit Suomessa. Lähteet ovat näkyvillä.',
    },
    {
      title: 'Osa #LaplandVibes-verkostoa',
      body: 'Yli 25 sivustoa Lapista.',
    },
  ],
  newsletter: {
    kicker: '#LaplandVibes-uutiskirje',
    titleItalic: 'Saat tiedon',
    titleRest: 'uusista ilmoituksista.',
    lead:
      'Kerromme, milloin mökit ja huoneet ovat halvempia. Lähetämme kirjeen, kun on kerrottavaa.',
    benefits: [
      {
        title: 'Aidot kumppanihinnat',
        body: 'Hinnan näet kumppanilta kun klikkaat. Ei keksittyjä prosentteja.',
      },
      {
        title: 'Last-minute-pudotukset',
        body: 'Mökkiöitä pohjahinnan alle, hiihtoviikkojen täyttöjä, hiljaisen kauden huskypaikkoja.',
      },
      {
        title: 'Kesä & yötön yö',
        body: '32 vuorokauden ikkuna 6.6. alkaen, eri kausi, eri ilmoitukset.',
      },
      {
        title: 'Vain kun on asiaa',
        body: 'Kooste, ei tulvaa. Peruutuslinkki jokaisessa lähetyksessä.',
      },
    ],
    placeholder: 'Sähköpostiosoitteesi',
    cta: 'Liity listalle',
    sending: 'Lähetetään…',
    okTitle: 'Vahvista vielä tilaus.',
    okBody: 'Lähetimme sinulle viestin. Avaa se ja paina linkkiä.',
    fineprint: 'Voit perua tilauksen milloin vain.',
    error: 'Tilaaminen ei onnistunut juuri nyt. Yritä hetken päästä uudelleen.',
  },
  hotelsPage: {
    eyebrow: 'Hotellit & mökit',
    h1Italic: 'Lapin hotellit',
    h1: 'vapaat huoneet tänä iltana.',
    sub:
      'Lasi-iglut revontulivyöhykkeellä, rinneläheiset kohteet Levillä, erämaalodget Ylläksellä, perhehotellit Rovaniemellä. Vertaile tämän illan hintoja reaaliajassa.',
    seoTitle: "Vapaat huoneet ja mökit Lapissa viime hetkellä",
    seoDesc:
      "Majoittajat ilmoittavat tänne itse vapaat huoneensa ja mökkinsä, kun varaus peruuntuu tai yö jää tyhjäksi. Varaat suoraan majoituspaikasta.",
    bottomTitle: 'Eikö kohdetta löytynyt?',
    bottomLead: 'Hae mitä tahansa Lapin paikkakuntaa suoraan Sembosta.',
    bottomCta: 'Selaa kaikkia Lapin hotelleja →',
  },
  activitiesPage: {
    eyebrow: 'Aktiviteetit',
    h1Italic: 'Lapin aktiviteetit',
    h1: 'reaaliaikainen saatavuus.',
    sub:
      'Huskysafarit, revontulisafarit, moottorikelkkaretket, porotilavierailut, pilkkiminen. Live-saatavuus GetYourGuidessa, ei valeajastimia, ei keksittyjä prosentteja.',
    seoTitle: "Viime hetken retket Lapissa. Vapaat paikat",
    seoDesc:
      "Vapaat retkipaikat Lapissa. Näet lähtöajan, keston ja hinnan ennen kuin varaat. Lähdöt tulevat suoraan järjestäjien varauskalentereista.",
    bottomTitle: 'Selaa koko Lapin valikoimaa',
    bottomLead: '900+ retkeä, päiväreissua ja monipäiväistä seikkailua GetYourGuidessa.',
    bottomCta: 'Kaikki Lapin aktiviteetit →',
  },
  flightsPage: {
    introTitle: 'Mille lentoasemalle lennät?',
    introP1: 'Valitse lentoasema sen mukaan, missä yövyt. Rovaniemelle lennät, jos jäät kaupunkiin. Kittilä on lähin Leville ja Ylläkselle, Ivalo Saariselälle ja Inariin ja Kuusamo Rukalle.',
    introP2: 'Halpa lento väärälle kentälle voi tarkoittaa kahden tunnin ajomatkaa. Tarkista matka hotellille ennen kuin ostat lipun.',
    eyebrow: 'Lennot',
    h1Italic: 'Lennot Lappiin',
    h1: 'Trip.comin hinnat livenä.',
    sub:
      'Valitse lentoasema, niin näet lennot Helsingistä ja hinnat Trip.comissa.',
    seoTitle: 'Lennot Lappiin, Trip.comin live-tarjoukset Helsingistä',
    seoDesc:
      'Trip.comin hinnat suoraan: Helsinki–Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) ja Kemi. Suorat Finnair- ja Norwegian-lennot valmiiksi täytettyinä.',
    bottomTitle: 'Matkustatko Suomen ulkopuolelta?',
    bottomLead: 'Hae lento omasta kaupungistasi Trip.comissa.',
    bottomCta: 'Avaa Trip.comin lentohaku →',
  },
  carsPage: {
    introTitle: 'Millaisen auton tarvitset?',
    introP1: 'Pieni auto riittää pääteille. Neliveto auttaa, jos ajat auraamattomalle mökkitielle. Talvella autossa on oltava talvirenkaat. Tarkista ne varauksesta.',
    introP2: 'Auton voit noutaa Rovaniemeltä, Kittilästä, Ivalosta tai Kuusamosta. Usein sen voi palauttaa toiselle lentoasemalle, mutta siitä maksetaan erikseen.',
    eyebrow: 'Autovuokraus',
    h1Italic: 'Vuokra-autot',
    h1: 'Lapin lentoasemilta.',
    sub:
      'Valitse lentoasema ja vertaa autoja DiscoverCarsissa.',
    seoTitle: 'Lapin autovuokraus: nastarenkaat, neliveto, kenttänouto',
    seoDesc:
      'Vertaile autovuokrausta Rovaniemen, Kittilän, Ivalon ja Kuusamon (Ruka) lentoasemilla DiscoverCarsissa ja katso hinnat matkasi päiville.',
    bottomTitle: 'Haluatko palauttaa auton muualle?',
    bottomLead: 'Valitse haussa toinen palautuspaikka. Siitä voi tulla palautusmaksu, joten katso hinta ennen varausta.',
    bottomCta: 'Avaa DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Kokoa matka itse',
    introP1: 'Emme myy valmiita paketteja. Varaat lennon, majoituksen ja retket erikseen. Näin näet, mitä jokainen maksaa.',
    introP2: 'Neljästä seitsemään yötä on hyvä pituus. Ehdit kahdelle tai kolmelle retkelle, ja revontulille jää monta iltaa. Varaa majoitus ensin ja lento sen mukaan.',
    eyebrow: 'Matkapaketit',
    h1Italic: 'Rakenna oma',
    h1: 'Lapin reissusi.',
    sub:
      'Valitse majoitus, lento ja retket. Varaat jokaisen suoraan kumppanilta.',
    seoTitle: 'Lapin matkapaketit, revontuliviikko, perheloma, viikonloppu',
    seoDesc:
      'Monipäiväisiä Lapin matkaideoita: revontuliviikko Saariselällä, perheloma Rovaniemellä, viikonloppukarkureissut. Jokainen varataan erikseen kumppanin hinnalla.',
    curatedTitle: 'Ideoita matkaan',
    pairTitle: 'Lisää matkaan',
    pairLead: 'Näitä moni varaa 4–7 yön matkalle.',
  },
  summerPage: {
    introTitle: 'Miksi tulla kesällä?',
    introP1: 'Napapiirillä aurinko ei laske 6.6.–7.7. Voit lähteä kävelylle yhdeksältä illalla ja palata valoisassa. Mökkejä on enemmän vapaana kuin talvella.',
    introP2: 'Elokuun lopussa hyttysiä on vähän, ja syyskuun alussa on ruska. Ota unimaski kesä- ja heinäkuussa.',
    eyebrow: 'Yötön yö · 6.6.–7.7.',
    h1Italic: 'Lapin kesä on',
    h1: 'yötön yö.',
    sub:
      'Aurinko ei laske. Voit vaeltaa, uida ja meloa.',
    seoTitle: 'Lapin kesä: yöttömän yön majoitukset ja vaellus',
    seoDesc:
      'Napapiirillä aurinko ei laske 32 vuorokauteen (6.6.–7.7.). Yöttömän yön retket, Pallas-Yllästunturin vaellukset ja järvenrantamökit.',
    offersTitle: 'Majoitusta ja retkiä kesäksi',
    offersFallback: 'Kesän ilmoituksia ei ole vielä.',
    reasonsTitle: 'Kolme syytä tulla kesällä',
    reasons: [
      {
        title: 'Mökkejä on vapaana',
        body: 'Hiihtokeskukset ovat kiinni, joten matkailijoita on vähemmän.',
      },
      {
        title: 'Poluilla on tilaa',
        body: 'Voit vaeltaa samoissa tuntureissa, joissa talvella hiihdetään.',
      },
      {
        title: 'Yölläkin on valoisaa',
        body: 'Voit vaeltaa keskiyöllä ja uida yöllä.',
      },
    ],
    cta: 'Etsi kesäviikko →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Lennot Helsingistä",
      "title": "Halvimmat lennot Lappiin juuri nyt",
      "lead": "Halvin lento jokaiselle Lapin kentälle ja halvin lähtö seuraavan 14 päivän aikana. Rivi avaa juuri sen hinnan.",
      "soon": "Seuraavat 14 päivää",
      "anyDate": "Halvin päivä",
      "oneWay": "yhteen suuntaan",
      "roundTrip": "meno-paluu",
      "from": "alk.",
      "checked": "Hinnat tarkistettu {time}",
      "all": "Kaikki lentotarjoukset"
    },
    "cabins": {
      "eyebrow": "Lomarengas · päivittyy joka päivä",
      "title": "Mökit Lapissa ja Rukalla",
      "lead": "Mökkejä Levillä, Ylläksellä, Saariselällä, Rukalla ja muualla Lapissa. Avaa mökki, niin näet vapaat päivät ja hinnan.",
      "weekFrom": "viikko alk.",
      "guests": "hlö",
      "lastMinute": "Äkkilähdöt Lapin mökkeihin",
      "lastMinuteLead": "Lomarengas myy lähipäivien vapaita mökkejä halvemmalla. Tästä näet Lapin mökit.",
      "view": "Katso mökki",
      "updated": "Syöte päivitetty {date}",
      "perWeek": "/viikko",
      "bedrooms": "mh",
      "starsLabel": "Lomarengas-laatuluokka",
      "priceAt": "Hinta Lomarenkaalla",
      "sortSmall": "Pienet",
      "sortLarge": "Isot",
      "colSmall": "Pienimmät ensin",
      "colLarge": "Suurimmat ensin"
    },
    "cars": {
      "titleGuide": "Millainen auto sopii Lapin-matkallesi?",
      "lead": "Valitse lentoasema ja auton koko. Näet vapaat autot ja hinnat DiscoverCarsissa.",
      "priceAt": "Hinta DiscoverCarsissa",
      "orSimilar": "tai vastaava",
      "classNames": [
        "Pikkuauto",
        "Economy",
        "Compact",
        "Keskikoko",
        "Farmari",
        "SUV"
      ],
      "uses": [
        "Kaupunkiajoon kahdelle",
        "Pariskunnalle kevyin laukuin",
        "Varma yleisvalinta",
        "Mukavuutta kilometreille",
        "Tilaa suksille ja varusteille",
        "Talviteille ja perheelle"
      ],
      "airport": "Lentokenttä",
      "seats": "paikkaa"
    },
    "activities": {
      "eyebrow": "GetYourGuide · vapaat paikat livenä",
      "title": "Retket, joihin mahtuu vielä",
      "lead": "Hinnat ja vapaat paikat tulevat suoraan GetYourGuidesta. Useimmat retket voi perua 24 tuntia ennen lähtöä.",
      "browse": "Kaikki Lapin retket GetYourGuidessa"
    },
    "topViewed": {
      "eyebrow": "LaplandVibes-lukijat · tilanne {date}",
      "title": "Lukijoiden katsotuimmat retket",
      "lead": "Näitä GetYourGuiden retkiä LaplandVibes-sivustojen lukijat ovat käyneet katsomassa eniten viimeisen {days} päivän aikana. Valinta perustuu omaan klikkitilastoomme. Hinnat, arviot ja vapaat päivät tulevat suoraan GetYourGuidesta."
    },
    "tonight": {
      "eyebrow": "Tänä yönä",
      "title": "Yöpaikka tälle yölle",
      "lead": "Nappi avaa kumppanin haun tälle yölle, joten näet vain sen mitä on vielä vapaana.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "rajattu"
    },
    "sheet": {
      "kicker": "Lennot · hotellit · mökit · autot",
      "h2": "Tänään Lapissa",
      "lead": "Tältä sivulta näet lennot, huoneet, mökit ja autot. Rivistä pääset suoraan ilmoitukseen.",
      "note": "Hinnat voivat muuttua. Maksat sen hinnan, jonka näet kumppanin sivulla. Kuvat ovat Lomarenkaan ja lentohinnat Travelpayoutsin."
    },
    "list": {
      "sortBy": "Järjestä",
      "sortPrice": "Hinta",
      "sortDate": "Päivä",
      "sortStars": "Tähdet",
      "colCheapest": "Halvin ensin",
      "colSoonest": "Lähin lähtö ensin",
      "colBestStars": "Parhaat tähdet ensin",
      "showAll": "Näytä kaikki {n}",
      "openFare": "Avaa tämä hinta",
      "openSearch": "Avaa tämä haku",
      "seenAt": "{source}, luettu {d}",
      "photoCredit": "Kuvat: {source}",
      "empty": "Ei näytettävää juuri nyt."
    },
    "chart": {
      "h2": "Milloin lennot Lappiin ovat halvimmillaan?",
      "lead": "Näet halvimman lennon Helsingistä jokaiselle päivälle kolmen kuukauden ajalta. Hinnat luettiin {d}.",
      "cheapest": "Halvin päivä {d}: {p}",
      "priciest": "Kallein päivä {d}: {p}",
      "empty": "Tälle lentoasemalle ei ole vielä hintoja.",
      "note": "Jos päivältä puuttuu palkki, emme löytäneet hintaa. Lennolla voi silti olla paikkoja.",
      "airport": "Lentokenttä",
      "single": "{m}: välimuistissa on hinta vain yhdelle lähtöpäivälle ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Hyvä tietää',
    title: 'Lapin tarjoukset, vastauksia kysymyksiisi.',
    lead: 'Rehellisiä vastauksia ajoituksesta, varausajoista ja siitä, mitä on odotettavissa. Ei keksittyjä hintoja, ei tekokiirettä.',
    items: [
      {
        q: 'Milloin on halvinta matkustaa Lappiin?',
        a: 'Kevätkesä ja kesä, suunnilleen toukokuusta elokuuhun, ovat hiljaisinta ja edullisinta aikaa. Revontulikausi on ohi ja hiihtokeskukset ovat kiinni, joten helmikuussa loppuunvaratut järvenrantamökit ovat tyhjillään. Talven sisällä välikausiviikot (maaliskuun puolivälistä huhtikuun puoliväliin) ovat halvempia kuin joulun ja helmikuun loman huiput, ja silti tarjolla on täysi lumi ja pidemmät valoisat päivät.',
      },
      {
        q: 'Kuinka paljon etukäteen Lapin matka kannattaa varata?',
        a: 'Se riippuu kaudesta. Joulu ja uusivuosi ovat tiukimmat: lasi-iglut ja Joulupukin Pajakylän perhehuoneet sulkeutuvat varauksilta usein jo elokuun lopulla. Revontulikausi (suunnilleen marraskuusta maaliskuuhun) on rauhallisempi, mutta suositut viikonloput täyttyvät aikaisin. Kevät, kesä ja syksy eivät yleensä vaadi kuukausien varoaikaa. Lennot Helsingistä ovat tyypillisesti edullisimmillaan muutama viikko etukäteen varattuna, pois lukien joulun, pääsiäisen ja helmikuun loman huiput.',
      },
      {
        q: 'Kannattaako Lapin last-minute-tarjouksia hyödyntää?',
        a: 'Usein kyllä, muutamaa ruuhka-aikaa lukuun ottamatta. Kun mökissä, huskypaikassa tai revontulisafarissa on myymätöntä tilaa lähellä päivämäärää, kumppanit vapauttavat sen live-hintaan, ja revontuli- ja huskyretket ottavat usein varauksia vielä noin 24 tuntia ennen lähtöä. Poikkeuksia ovat joulu, uusivuosi, pääsiäinen ja helmikuun koululoma, jolloin kysyntä on korkea eikä odottamisesta yleensä ole hyötyä.',
      },
      {
        q: 'Mitä tyypilliseen Lapin matkapakettiin kuuluu?',
        a: 'Se vaihtelee toimijoittain, joten lue aina, mitä hintaan sisältyy. Yleinen kokonaisuus yhdistää muutaman yön majoituksen yhteen tai kahteen aktiviteettiin (huskysafari, revontulisafari tai moottorikelkkaretki), ja joskus mukana on lentokenttäkuljetuksia. LaplandDealsissa emme myy valmiita pakettimatkoja: kuratoimme palaset (lennot, majoitukset, aktiviteetit, autovuokraus), ja sinä varaat jokaisen kumppanin live-hintaan ilman välityspalkkiota.',
      },
      {
        q: 'Miten löydän aitoja Lapin alennuksia?',
        a: 'Vertaa kumppanin live-hintaa kohteen tai toimijan normaaliin hintaan sen sijaan, että luottaisit otsikon prosenttilukuun. Matkusta väli- tai kesäkaudella, majoitu hieman vilkkaimpien keskusten ulkopuolelle ja varaa aktiviteetit suoraan luotettavilta alustoilta. Jokainen LaplandDealsin hinta linkkaa suoraan kumppanin senhetkiseen hintaan, emme keksi prosentteja emmekä pyöritä valeajastimia.',
      },
    ],
  },
  related: {
    eyebrow: 'Minne seuraavaksi',
    title: 'Lisää #LaplandVibes-verkostosta.',
    lead: 'Sisarsivustoja, jotka syventyvät yhteen Lapin matkan osa-alueeseen. Jokainen avautuu uuteen välilehteen.',
    links: [
      { anchor: 'hotellitarjoukset ja matkapaketit', blurb: 'Lasi-igluja, revontulisviittejä ja perhehotelleja eri puolilla Suomen Lappia.' },
      { anchor: 'aktiviteetti- ja safaritarjoukset', blurb: 'Huskysafarit, revontulisafarit, moottorikelkkaretket ja porotilat live-saatavuudella.' },
      { anchor: 'all inclusive -kiertomatkat', blurb: 'Monipäiväisiä opastettuja matkaohjelmia, jotka yhdistävät majoitukset, kuljetukset ja aktiviteetit.' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// DEUTSCH, Siezen, Angebot/Rabatt/Last-Minute/Frühbucher/Sparen-Vokabular
// ─────────────────────────────────────────────────────────────────────────────

export default fi
