import type { SectionCopy } from './types'

const de: SectionCopy = {
  nav: {
    hotels: 'Hotels',
    activities: 'Aktivitäten',
    flights: 'Flüge',
    cars: 'Mietwagen',
    packages: 'Pakete',
    summer: 'Sommer',
    tonightsCta: 'Angebote heute Abend',
  },
  hero: {
    eyebrow: 'Last Minute · Günstige Deals · Polarlicht-Saison',
    h1Line1Italic: 'Günstige Last-Minute-',
    h1Line1Bold: '',
    h1Line2: 'Angebote für Lappland.',
    lead:
      'Frei gewordene Hotelnächte, unverkaufte Husky- und Schneemobilplätze, günstige Pakete und freie Hütten, alles an einem Ort. Ein Klick führt direkt zum aktuellen Preis des Partners.',
    primary: 'Hotel-Deals heute Abend',
    secondary: 'Günstige Polarlicht-Touren',
    eyebrowSummer: 'Last Minute · Günstige Deals · Mitternachtssonne',
    leadSummer:
      'Die günstigste Saison des Jahres: Hütten unter der Mitternachtssonne, günstiger als im Winter, freie Aktivitätsplätze, Flüge nach Rovaniemi und Sommer-Mietwagen. Ein Klick führt direkt zum aktuellen Preis des Partners.',
    secondarySummer: 'Mitternachtssonnen-Deals',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Was kostet eine Lapplandreise\u00A0heute?',
    lead: 'Flug, Hütte, Hotel für heute Nacht und Mietwagen am Flughafen: Ein Klick zeigt den Stand von heute.',
    listLabel: 'Bausteine einer Lapplandreise heute',
    flight: 'Flug nach Rovaniemi',
    cabin: 'Hütte',
    tonight: 'Hotel heute Nacht',
    car: 'Mietwagen',
    cabinCount: '{n} Hütten',
    photo: 'Foto',
    photoAlt: 'Verschneite Ufer der Stromschnellen von Myllykoski und die alte Mühle in Kuusamo',
    soonFare: 'Abflug in den nächsten 14 Tagen',
    tonightStay: 'Anreise heute, Abreise morgen',
    tonightPrice: 'Freie Zimmer und Preise bei {partner}',
    tonightCta: 'Preise für heute Nacht ansehen',
    carPickup: 'Abholung am Flughafen. Ihre Reisedaten geben Sie bei DiscoverCars ein und sehen dort, welche Autos frei sind und was sie kosten.',
    others: 'Weitere Optionen',
    empty: 'Die heutigen Preise konnten gerade nicht geladen werden.',
    emptyCta: 'Hotels in Lappland beim Partner',
  },
  sections: {
    pickEyebrow: 'Redaktionsempfehlung',
    pickTitle: 'In Ruhe ausgewählt für die kommende Saison.',
    pickLead:
      'Orte, die Sie auch einem Freund empfehlen würden.',
    pickCta: 'Alle Hotels',

    categoriesEyebrow: 'Nach Kategorie',
    categoriesTitle: 'Finden Sie Ihr Lappland-Angebot.',

    lastMinEyebrow: 'Last-Minute-Fenster',
    lastMinTitle: 'Reise in den nächsten zwei Wochen?',
    lastMinLead:
      'Hüttennächte, Husky-Plätze und Polarlicht-Touren mit oft kurzfristiger Verfügbarkeit. Live-Verfügbarkeit des Partners, bei jedem Klick aktualisiert.',

    summerEyebrow: 'Mitternachtssonne · 6.6.–7.7.',
    summerTitle: 'Der Sommer in Lappland ist der Geheimtipp.',
    summerLead:
      '32 Tage geht die Sonne nicht unter. Seehütten zum Bruchteil der Dezemberpreise. Wandern am besten Ende August, klare Luft, keine Mücken, Ruska-Gold.',
    summerCta: 'Sommer ansehen',

    everythingEyebrow: 'Alle Angebote',
    everythingTitle: 'Heutige Auswahl.',
  },
  tiles: [
    { label: 'Hotels & Hütten', hint: 'Glas-Iglus · Pistennah · Wildnis-Lodges' },
    { label: 'Aktivitäten', hint: 'Husky · Polarlicht · Schneemobil · Rentier' },
    { label: 'Flüge', hint: 'Helsinki–Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Mietwagen', hint: 'Allrad · Spikereifen · Abholung am Flughafen' },
    { label: 'Pakete', hint: 'Polarlicht-Woche · Familienauszeit · Wochenende' },
    { label: 'Sommer', hint: 'Mitternachtssonne · Wandern · Seehütten' },
  ],
  card: {
    livePrices: 'Buchung über',
    seeDeals: 'Angebote ansehen',
    browse: 'Ansehen',
    flags: {
      'last-minute': 'Last-Minute',
      'end-of-season': 'Saisonende',
      summer: 'Mitternachtssonne',
      package: 'Mehrtägig',
      'editor-pick': 'Empfehlung der Redaktion',
    },
  },
  trust: [
    {
      title: 'Ehrliche Kuratierung',
      body: 'Live-Partnerpreise. Niemals erfundene Rabatte oder künstliche Countdowns.',
    },
    {
      title: 'Aus Finnland geprüft',
      body: 'Inhalte aus Finnland kuratiert und verfasst. Quellen sichtbar.',
    },
    {
      title: 'Teil von #LaplandVibes',
      body: '27+ Schwesterseiten. Ein Ökosystem, eine verlässliche Quelle.',
    },
  ],
  newsletter: {
    kicker: 'Der #LaplandVibes-Newsletter',
    titleItalic: 'Erfahren Sie',
    titleRest: 'über neue Anzeigen.',
    lead:
      'Wir sagen Ihnen, wann Hütten und Zimmer günstiger sind. Wir schreiben, wenn es etwas zu berichten gibt.',
    benefits: [
      {
        title: 'Echte Partnerpreise',
        body: 'Live-Raten werden beim Klick geladen. Keine erfundenen Prozente.',
      },
      {
        title: 'Last-Minute-Rabatte',
        body: 'Hüttennächte unter dem Sockelpreis, Skiwochen-Restplätze, Husky-Slots außerhalb der Spitze.',
      },
      {
        title: 'Sommer & Mitternachtssonne',
        body: 'Das 32-Tage-Fenster ab 6.6., andere Jahreszeit, andere Anzeigen.',
      },
      {
        title: 'Knappe Zusammenfassung',
        body: 'Eine Zusammenfassung statt einer Flut. Abmeldelink in jeder Sendung.',
      },
    ],
    placeholder: 'Ihre E-Mail-Adresse',
    cta: 'Auf die Liste setzen',
    sending: 'Wird gesendet…',
    okTitle: 'Bitte bestätigen Sie noch Ihr Abo.',
    okBody: 'Wir haben Ihnen eine E-Mail geschickt. Öffnen Sie sie und klicken Sie auf den Link.',
    fineprint: 'Sie können das Abo jederzeit beenden.',
    error: 'Anmeldung gerade nicht möglich. Bitte versuchen Sie es in einem Moment erneut.',
  },
  hotelsPage: {
    eyebrow: 'Hotels & Hütten',
    h1Italic: 'Hotels in Lappland',
    h1: 'Live-Preise für heute Abend.',
    sub:
      'Glas-Iglus im Polarlichtgürtel, pistennahe Häuser in Levi, Wildnis-Lodges in Ylläs, Familienhotels in Rovaniemi. Vergleichen Sie die heutigen Preise in Echtzeit.',
    seoTitle: "Freie Zimmer und Hütten in Lappland, last minute",
    seoDesc:
      "Hotels und Hüttenvermieter in Finnisch-Lappland melden hier freie Nächte, zum Beispiel nach einer Stornierung. Sie buchen direkt bei der Unterkunft.",
    bottomTitle: 'Ihr Reiseziel nicht dabei?',
    bottomLead: 'Suchen Sie Orte in Lappland direkt bei Sembo.',
    bottomCta: 'Alle Hotels in Lappland ansehen →',
  },
  activitiesPage: {
    eyebrow: 'Aktivitäten',
    h1Italic: 'Aktivitäten in Lappland',
    h1: 'Verfügbarkeit in Echtzeit.',
    sub:
      'Husky-Safaris, Polarlichtjagd, Schneemobiltouren, Besuche auf Rentierfarmen, Eisfischen. Live-Verfügbarkeit auf GetYourGuide, keine falschen Timer, keine erfundenen Prozente.',
    seoTitle: "Last-Minute-Touren in Lappland. Freie Plätze",
    seoDesc:
      "Freie Plätze bei Touren in Finnisch-Lappland. Startzeit, Dauer und Preis sehen Sie vor der Buchung. Die Termine stammen aus den Kalendern der Veranstalter.",
    bottomTitle: 'Vollständigen Lappland-Katalog ansehen',
    bottomLead: '900+ Touren, Tagesausflüge und mehrtägige Abenteuer auf GetYourGuide.',
    bottomCta: 'Alle Lappland-Aktivitäten →',
  },
  flightsPage: {
    introTitle: 'Zu welchem Flughafen fliegen Sie?',
    introP1: 'Wählen Sie den Flughafen danach, wo Sie übernachten. Fliegen Sie nach Rovaniemi, wenn Sie in der Stadt bleiben. Kittilä liegt am nächsten an Levi und Ylläs, Ivalo an Saariselkä und Inari und Kuusamo an Ruka.',
    introP2: 'Ein billiger Flug zum falschen Flughafen kann zwei Stunden Autofahrt bedeuten. Prüfen Sie die Entfernung zum Hotel, bevor Sie das Ticket kaufen.',
    eyebrow: 'Flüge',
    h1Italic: 'Flüge nach Lappland',
    h1: 'Live-Preise von Trip.com.',
    sub:
      'Wählen Sie einen Flughafen, dann sehen Sie Flüge ab Helsinki und die Preise auf Trip.com.',
    seoTitle: 'Flüge nach Lappland, Live-Angebote von Trip.com ab Helsinki',
    seoDesc:
      'Live-Flugpreise von Trip.com: Helsinki nach Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) und Kemi.',
    bottomTitle: 'Sie reisen von außerhalb Finnlands an?',
    bottomLead: 'Suchen Sie auf Trip.com einen Flug ab Ihrer eigenen Stadt.',
    bottomCta: 'Trip.com Flugsuche öffnen →',
  },
  carsPage: {
    introTitle: 'Was für ein Auto brauchen Sie?',
    introP1: 'Für Hauptstraßen reicht ein kleines Auto. Allradantrieb hilft, wenn Sie auf einem ungeräumten Weg zur Hütte fahren. Im Winter muss das Auto Winterreifen haben. Prüfen Sie das in der Buchung.',
    introP2: 'Sie können das Auto in Rovaniemi, Kittilä, Ivalo oder Kuusamo abholen. Oft können Sie es an einem anderen Flughafen zurückgeben, das kostet aber extra.',
    eyebrow: 'Mietwagen',
    h1Italic: 'Winterfeste Mietwagen',
    h1: 'Live-Partnerpreise.',
    sub:
      'Wählen Sie einen Flughafen und vergleichen Sie Autos auf DiscoverCars.',
    seoTitle: 'Lappland-Mietwagen: Spikereifen, 4WD, Flughafenabholung',
    seoDesc:
      'Mietwagen an den Flughäfen Rovaniemi, Kittilä, Ivalo und Kuusamo (Ruka) bei DiscoverCars vergleichen, mit den Preisen für Ihre Reisedaten.',
    bottomTitle: 'Möchten Sie das Auto woanders zurückgeben?',
    bottomLead: 'Wählen Sie in der Suche einen anderen Rückgabeort. Dafür kann eine Gebühr anfallen, sehen Sie sich also vor der Buchung den Preis an.',
    bottomCta: 'DiscoverCars öffnen →',
  },
  packagesPage: {
    introTitle: 'Stellen Sie Ihre Reise selbst zusammen',
    introP1: 'Wir verkaufen keine fertigen Pakete. Flug, Unterkunft und Touren buchen Sie einzeln. So sehen Sie, was jedes davon kostet.',
    introP2: 'Vier bis sieben Nächte sind eine gute Länge. Sie schaffen zwei oder drei Touren und haben mehrere Abende für Polarlichter. Buchen Sie zuerst die Unterkunft und danach den Flug.',
    eyebrow: 'Pakete',
    h1Italic: 'Bauen Sie Ihre eigene',
    h1: 'Lappland-Reise.',
    sub:
      'Wählen Sie Unterkunft, Flug und Touren. Sie buchen alles direkt beim Partner.',
    seoTitle: 'Lappland-Reisebausteine: Polarlicht, Familie, Wochenende',
    seoDesc:
      'Mehrtägige Lappland-Reiseideen: Polarlicht-Woche in Saariselkä, Familienauszeit in Rovaniemi, Wochenendtrips. Jeder Baustein zum Live-Tarif des Partners.',
    curatedTitle: 'Ideen für Ihre Reise',
    pairTitle: 'Mehr für Ihre Reise',
    pairLead: 'Das buchen viele für eine Reise von 4–7 Nächten.',
  },
  summerPage: {
    introTitle: 'Warum im Sommer kommen?',
    introP1: 'Am Polarkreis geht die Sonne vom 6. Juni bis 7. Juli nicht unter. Sie können um neun Uhr abends spazieren gehen und im Hellen zurückkommen. Es sind mehr Hütten frei als im Winter.',
    introP2: 'Ende August gibt es wenige Mücken, und Anfang September ist Herbstfärbung. Nehmen Sie im Juni und Juli eine Schlafmaske mit.',
    eyebrow: 'Mitternachtssonne · 6. Juni – 7. Juli',
    h1Italic: 'Der Sommer in Lappland',
    h1: 'bedeutet Mitternachtssonne.',
    sub:
      'Die Sonne geht nicht unter. Sie können wandern, baden und paddeln.',
    seoTitle: 'Lappland im Sommer: Unterkünfte zur Mitternachtssonne und Wandern',
    seoDesc:
      'Am Polarkreis geht die Sonne 32 Tage lang nicht unter (6.6.–7.7.). Touren zur Mitternachtssonne, Wanderungen im Pallas-Yllästunturi und Seehütten.',
    offersTitle: 'Unterkünfte und Touren für den Sommer',
    offersFallback: 'Es gibt noch keine Sommeranzeigen.',
    reasonsTitle: 'Drei Gründe, im Sommer zu kommen',
    reasons: [
      {
        title: 'Hütten sind frei',
        body: 'Die Skigebiete sind geschlossen, deshalb kommen weniger Urlauber.',
      },
      {
        title: 'Platz auf den Wegen',
        body: 'Sie können auf denselben Fjälls wandern, auf denen im Winter Ski gefahren wird.',
      },
      {
        title: 'Auch nachts ist es hell',
        body: 'Sie können um Mitternacht wandern und nachts schwimmen.',
      },
    ],
    cta: 'Sommerwoche finden →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Flüge ab Helsinki",
      "title": "Die günstigsten Flüge nach Lappland, jetzt",
      "lead": "Der günstigste Flug zu jedem Flughafen in Lappland und der günstigste Abflug in den nächsten 14 Tagen. Jede Zeile öffnet genau diesen Tarif.",
      "soon": "Nächste 14 Tage",
      "anyDate": "Günstigster Termin",
      "oneWay": "einfacher Flug",
      "roundTrip": "Hin- und Rückflug",
      "from": "ab",
      "checked": "Preise geprüft {time}",
      "all": "Alle Flugangebote"
    },
    "cabins": {
      "eyebrow": "Lomarengas · täglich aktualisiert",
      "title": "Hütten in Lappland und Ruka",
      "lead": "Hütten in Levi, Ylläs, Saariselkä und anderswo in Lappland, dazu in Ruka. Öffnen Sie eine Hütte, um freie Termine und den Preis für Ihre Daten bei Lomarengas zu sehen.",
      "weekFrom": "Woche ab",
      "guests": "Pers.",
      "lastMinute": "Last-Minute-Hütten in Lappland",
      "lastMinuteLead": "Lomarengas reduziert Anreisen, die nur wenige Tage entfernt liegen. Dieser Link öffnet genau diesen Filter für Lappland.",
      "view": "Hütte ansehen",
      "updated": "Feed aktualisiert {date}",
      "perWeek": "/Woche",
      "bedrooms": "Schlafzimmer",
      "starsLabel": "Lomarengas-Qualität",
      "priceAt": "Preis bei Lomarengas",
      "sortSmall": "Kleinste",
      "sortLarge": "Größte",
      "colSmall": "Kleinste zuerst",
      "colLarge": "Größte zuerst"
    },
    "cars": {
      "titleGuide": "Welches Auto passt zu Ihrer Lapplandreise?",
      "lead": "Wählen Sie Flughafen und Autogröße. Freie Autos und Preise sehen Sie bei DiscoverCars.",
      "priceAt": "Preis bei DiscoverCars",
      "orSimilar": "oder ähnlich",
      "classNames": [
        "Kleinstwagen",
        "Economy",
        "Kompakt",
        "Mittelklasse",
        "Kombi",
        "SUV"
      ],
      "uses": [
        "Stadtfahrten zu zweit",
        "Paare mit leichtem Gepäck",
        "Der sichere Allrounder",
        "Mehr Komfort für die Kilometer",
        "Platz für Ski und Ausrüstung",
        "Winterstraßen und Familien"
      ],
      "airport": "Flughafen",
      "seats": "Sitze"
    },
    "activities": {
      "eyebrow": "GetYourGuide · Verfügbarkeit in Echtzeit",
      "title": "Touren, die Sie noch buchen können",
      "lead": "Preise und freie Plätze kommen direkt von GetYourGuide. Die meisten Touren lassen sich bis 24 Stunden vorher stornieren.",
      "browse": "Alle Lappland-Touren auf GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "LaplandVibes-Leser · Stand {date}",
      "title": "Die meistgeklickten Touren unserer Leser",
      "lead": "Diese GetYourGuide-Touren haben Leser der LaplandVibes-Seiten in den letzten {days} Tagen am häufigsten angeklickt. Die Auswahl beruht auf unserer eigenen Klickzählung. Preise, Bewertungen und freie Termine kommen direkt von GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Heute Nacht",
      "title": "Ein Bett für heute Nacht in",
      "lead": "Jeder Button öffnet die Partnersuche für heute Nacht, Sie sehen also nur, was noch frei ist.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "zugeschnitten"
    },
    "sheet": {
      "kicker": "Flüge · Hotels · Hütten · Mietwagen",
      "h2": "Lappland heute",
      "lead": "Auf dieser Seite sehen Sie Flüge, Zimmer, Hütten und Autos. Jede Zeile führt Sie direkt zur Anzeige.",
      "note": "Preise können sich ändern. Sie zahlen den Preis, den Sie auf der Seite des Partners sehen. Die Fotos sind von Lomarengas und die Flugpreise von Travelpayouts."
    },
    "list": {
      "sortBy": "Sortieren",
      "sortPrice": "Preis",
      "sortDate": "Datum",
      "sortStars": "Sterne",
      "colCheapest": "Günstigste zuerst",
      "colSoonest": "Nächster Abflug zuerst",
      "colBestStars": "Beste Bewertung zuerst",
      "showAll": "Alle {n} anzeigen",
      "openFare": "Diesen Tarif öffnen",
      "openSearch": "Diese Suche öffnen",
      "seenAt": "{source}, gelesen {d}",
      "photoCredit": "Fotos: {source}",
      "empty": "Gerade nichts anzuzeigen."
    },
    "chart": {
      "h2": "Wann sind Flüge nach Lappland am günstigsten?",
      "lead": "Sie sehen den günstigsten Flug ab Helsinki für jeden Tag über drei Monate. Die Preise wurden am {d} gelesen.",
      "cheapest": "Günstigster Tag {d}: {p}",
      "priciest": "Teuerster Tag {d}: {p}",
      "empty": "Für diesen Flughafen gibt es noch keine Preise.",
      "note": "Fehlt an einem Tag der Balken, haben wir keinen Preis gefunden. Auf dem Flug kann es trotzdem Plätze geben.",
      "airport": "Flughafen",
      "single": "{m}: Nur ein Abflugtag hat einen Preis im Cache ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Gut zu wissen',
    title: 'Lappland-Angebote: Antworten auf Ihre Fragen.',
    lead: 'Ehrliche Antworten zu Reisezeit, Buchungsfenstern und dem, was Sie erwartet. Keine erfundenen Preise, keine vorgetäuschte Dringlichkeit.',
    items: [
      {
        q: 'Wann ist die günstigste Reisezeit für Lappland?',
        a: 'Spätfrühling und Sommer, etwa von Mai bis August, sind am ruhigsten und am günstigsten. Die Polarlicht-Saison ist vorbei und die Skigebiete sind geschlossen, sodass Seehütten, die im Februar ausgebucht waren, nun leer stehen. Innerhalb des Winters sind die Nebensaison-Wochen (Mitte März bis Mitte April) günstiger als die Hochsaison zu Weihnachten und in den Februarferien, bei vollem Schnee und längeren Tagen.',
      },
      {
        q: 'Wie weit im Voraus sollte ich eine Lappland-Reise buchen?',
        a: 'Das hängt von der Saison ab. Weihnachten und Neujahr sind am knappsten: Glas-Iglus und Familienzimmer im Weihnachtsmanndorf sind oft schon Ende August ausgebucht. Die Polarlicht-Hochsaison (etwa November bis März) ist entspannter, beliebte Wochenenden füllen sich jedoch früh. Frühling, Sommer und Herbst erfordern selten einen Vorlauf von Monaten. Flüge ab Helsinki sind in der Regel am günstigsten, wenn Sie einige Wochen im Voraus buchen, außerhalb der Hochsaison zu Weihnachten, Ostern und in den Februarferien.',
      },
      {
        q: 'Lohnen sich Last-Minute-Angebote für Lappland?',
        a: 'Oft ja, außerhalb der wenigen Hochsaison-Fenster. Wenn eine Hütte, ein Husky-Platz oder eine Polarlicht-Tour kurz vor dem Termin noch frei ist, geben die Partner sie zum Live-Preis frei, und Polarlicht- und Husky-Touren nehmen häufig noch bis etwa 24 Stunden vorher Buchungen an. Die Ausnahmen sind Weihnachten, Neujahr, Ostern und die Februarferien, wenn die Nachfrage hoch ist und Warten selten hilft.',
      },
      {
        q: 'Was ist in einem typischen Lappland-Paket enthalten?',
        a: 'Das variiert je nach Anbieter, lesen Sie daher stets die enthaltenen Leistungen. Ein gängiges Paket verbindet einige Übernachtungen mit ein bis zwei Aktivitäten, einer Husky-Safari, einer Polarlicht-Tour oder einer Schneemobiltour, und manchmal Flughafentransfers. Bei LaplandDeals verkaufen wir keine festen Pakete: Wir kuratieren die Bausteine (Flüge, Unterkünfte, Aktivitäten, Mietwagen), und Sie buchen jeden einzeln zum Live-Preis des Partners, ohne Vermittlungsgebühr.',
      },
      {
        q: 'Wie finde ich echte Rabatte für Lappland?',
        a: 'Vergleichen Sie den Live-Partnerpreis mit dem regulären Preis der Unterkunft oder des Anbieters, statt einer angekündigten Prozentzahl zu vertrauen. Reisen Sie in der Neben- oder Sommersaison, übernachten Sie etwas außerhalb der belebtesten Orte und buchen Sie Aktivitäten direkt über vertrauenswürdige Plattformen. Jeder Preis bei LaplandDeals verlinkt direkt zum aktuellen Tarif des Partners, wir erfinden keine Prozente und schalten keine gefälschten Countdowns.',
      },
    ],
  },
  related: {
    eyebrow: 'Wohin als Nächstes',
    title: 'Mehr aus dem #LaplandVibes-Netzwerk.',
    lead: 'Schwestersites, die einen Bereich Ihrer Lappland-Reise vertiefen. Jede öffnet sich in einem neuen Tab.',
    links: [
      { anchor: 'Hotelangebote & Pakete', blurb: 'Glas-Iglus, Polarlicht-Suiten und Familienresorts in ganz Finnisch-Lappland.' },
      { anchor: 'Angebote für Aktivitäten & Safaris', blurb: 'Husky-Safaris, Polarlicht-Touren, Schneemobiltouren und Rentierfarmen mit Live-Verfügbarkeit.' },
      { anchor: 'All-inclusive-Rundreisen', blurb: 'Mehrtägige geführte Reiserouten, die Unterkünfte, Transfers und Aktivitäten verbinden.' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// ESPAÑOL (tratamiento de usted)
// ─────────────────────────────────────────────────────────────────────────────

export default de
