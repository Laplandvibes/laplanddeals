import type { SectionCopy } from './types'

const fr: SectionCopy = {
  nav: {
    hotels: 'Hôtels',
    activities: 'Activités',
    flights: 'Vols',
    cars: 'Location de voitures',
    packages: 'Forfaits',
    summer: 'Été',
    tonightsCta: 'Offres ce soir',
  },
  hero: {
    eyebrow: 'Last minute · Bons plans · Saison des aurores',
    h1Line1Italic: 'Offres de dernière minute',
    h1Line1Bold: '',
    h1Line2: 'pas chères en Laponie.',
    lead:
      'Chambres d\'hôtel qui se libèrent, places restantes en safari en traîneau à chiens et motoneige, forfaits pas chers et chalets disponibles, le tout au même endroit. Un clic vous amène directement au prix actuel du partenaire.',
    primary: 'Offres d\'hôtel pour ce soir',
    secondary: 'Tours aurores pas chers',
    eyebrowSummer: 'Last minute · Bons plans · Soleil de minuit',
    leadSummer:
      'La saison la moins chère de l\'année : chalets sous le soleil de minuit en dessous des prix d\'hiver, places d\'activités libres, vols pour Rovaniemi et voitures d\'été. Un clic vous amène directement au prix actuel du partenaire.',
    secondarySummer: 'Offres soleil de minuit',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Combien coûte la Laponie\u00A0aujourd’hui\u00A0?',
    lead: 'Un vol, un chalet, un lit pour ce soir, une voiture à l’aéroport\u00A0: les chiffres du jour en un clic.',
    listLabel: 'Les postes d’un voyage en Laponie aujourd’hui',
    flight: 'Vol pour Rovaniemi',
    cabin: 'Chalet',
    tonight: 'Hôtel ce soir',
    car: 'Voiture de location',
    cabinCount: '{n} chalets',
    photo: 'Photo',
    photoAlt: 'Les rives enneigées des rapides de Myllykoski et le vieux moulin, à Kuusamo',
    soonFare: 'Départ dans les 14 prochains jours',
    tonightStay: 'Arrivée aujourd’hui, départ demain',
    tonightPrice: 'Chambres libres et prix\u00A0: {partner}',
    tonightCta: 'Voir les prix pour ce soir',
    carPickup: 'Prise en charge à l’aéroport. Vous choisissez vos dates sur DiscoverCars, qui affiche les voitures disponibles et leur prix.',
    others: 'Autres options',
    empty: 'Nous n’avons pas pu récupérer les prix du jour pour le moment.',
    emptyCta: 'Hôtels en Laponie sur le site du partenaire',
  },
  sections: {
    pickEyebrow: 'Sélection de la rédaction',
    pickTitle: 'Sélectionnés avec soin pour la saison à venir.',
    pickLead:
      "Des adresses que vous recommanderiez à un ami.",
    pickCta: 'Tous les hôtels',

    categoriesEyebrow: 'Parcourir par catégorie',
    categoriesTitle: 'Trouvez votre type d\'offre en Laponie.',

    lastMinEyebrow: 'Fenêtre de dernière minute',
    lastMinTitle: 'Vous partez dans les deux semaines ?',
    lastMinLead:
      "Nuits en chalet, places en safari en traîneau à chiens et chasses aux aurores qui se libèrent souvent à la dernière minute. Disponibilité partenaire en direct, rafraîchie à chaque clic.",

    summerEyebrow: 'Soleil de minuit · 6 juin – 7 juillet',
    summerTitle: "L'été en Laponie, c'est l'offre cachée.",
    summerLead:
      "32 jours sans coucher de soleil. Chalets au bord du lac à une fraction des tarifs de décembre. La randonnée à son apogée fin août, air pur, pas de moustiques, ruska doré.",
    summerCta: "Découvrir l'été",

    everythingEyebrow: 'Tout',
    everythingTitle: 'Le catalogue du jour.',
  },
  tiles: [
    { label: 'Hôtels & chalets', hint: 'Igloos de verre · Pied des pistes · Lodges en pleine nature' },
    { label: 'Activités', hint: 'Husky · Aurore boréale · Motoneige · Renne' },
    { label: 'Vols', hint: 'Helsinki vers Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Location de voitures', hint: '4x4 · Pneus cloutés · Prise en charge à l\'aéroport' },
    { label: 'Forfaits', hint: 'Semaine aurores · Vacances en famille · Escapades de week-end' },
    { label: 'Été', hint: 'Soleil de minuit · Randonnée · Chalets au bord du lac' },
  ],
  card: {
    livePrices: 'Réservation sur',
    seeDeals: 'Voir les offres',
    browse: 'Parcourir',
    flags: {
      'last-minute': 'Dernière minute',
      'end-of-season': 'Fin de saison',
      summer: 'Soleil de minuit',
      package: 'Plusieurs jours',
      'editor-pick': 'Choix de la rédaction',
    },
  },
  trust: [
    {
      title: 'Sélection honnête',
      body: "Tarifs partenaires en direct. Jamais de pourcentages inventés ni de faux comptes à rebours.",
    },
    {
      title: 'Vérifié par des locaux',
      body: 'Sélection réalisée par des personnes qui voyagent et écrivent depuis la Laponie finlandaise.',
    },
    {
      title: 'Membre de #LaplandVibes',
      body: 'Plus de 27 sites du réseau. Un seul écosystème, une seule source.',
    },
  ],
  newsletter: {
    kicker: 'La newsletter #LaplandVibes',
    titleItalic: 'Soyez au courant',
    titleRest: "des nouvelles annonces.",
    lead:
      "Nous vous disons quand les chalets et les chambres sont moins chers. Nous écrivons quand il y a du nouveau.",
    benefits: [
      {
        title: 'Vrais tarifs partenaires',
        body: "Tarifs en direct au moment du clic. Aucun pourcentage inventé.",
      },
      {
        title: 'Baisses de dernière minute',
        body: 'Nuits de chalet sous le plancher, semaines de ski qui se remplissent, créneaux husky hors saison.',
      },
      {
        title: 'Été et soleil de minuit',
        body: 'La fenêtre de 32 jours à partir du 6.6, une autre saison, d\'autres annonces.',
      },
      {
        title: 'Uniquement quand ça compte',
        body: 'Un récapitulatif, pas un déluge. Lien de désinscription dans chaque envoi.',
      },
    ],
    placeholder: 'Votre adresse e-mail',
    cta: 'Rejoindre la liste',
    sending: 'Envoi…',
    okTitle: 'Confirmez maintenant votre inscription.',
    okBody: 'Nous vous avons envoyé un e-mail. Ouvrez-le et cliquez sur le lien.',
    fineprint: 'Vous pouvez vous désabonner à tout moment.',
    error: "Impossible de s'inscrire pour le moment. Veuillez réessayer dans un instant.",
  },
  hotelsPage: {
    eyebrow: 'Hôtels & chalets',
    h1Italic: 'Hôtels en Laponie',
    h1: 'tarifs en direct, ce soir.',
    sub:
      "Igloos de verre sous la ceinture aurorale, hôtels au pied des pistes à Levi, lodges en pleine nature à Ylläs, hôtels familiaux à Rovaniemi. Comparez les tarifs de ce soir en temps réel.",
    seoTitle: "Chambres et chalets disponibles en Laponie, last minute",
    seoDesc:
      "Hôtels et propriétaires de chalets en Laponie finlandaise publient ici leurs nuits libres après une annulation. Vous réservez directement auprès d’eux.",
    bottomTitle: 'Vous ne voyez pas votre destination ?',
    bottomLead: 'Recherchez n\'importe quelle ville de Laponie directement sur Trip.com.',
    bottomCta: 'Voir tous les hôtels de Laponie →',
  },
  activitiesPage: {
    eyebrow: 'Activités',
    h1Italic: 'Activités en Laponie',
    h1: 'disponibilité en temps réel.',
    sub:
      "Safaris en traîneau de huskies, chasses aux aurores, expéditions en motoneige, visites de fermes de rennes, pêche sur glace. Disponibilité en direct sur GetYourGuide, sans faux compte à rebours ni pourcentage inventé.",
    seoTitle: "Excursions de dernière minute en Laponie. Places libres",
    seoDesc:
      "Places libres pour des excursions en Laponie finlandaise. Horaire, durée et prix sont affichés avant la réservation, selon le calendrier de l’organisateur.",
    bottomTitle: 'Parcourir le catalogue complet de la Laponie',
    bottomLead: '900+ excursions, sorties à la journée et aventures de plusieurs jours sur GetYourGuide.',
    bottomCta: 'Toutes les activités de Laponie →',
  },
  flightsPage: {
    introTitle: 'Vers quel aéroport voler ?',
    introP1: 'Choisissez l’aéroport selon l’endroit où vous dormez. Volez vers Rovaniemi si vous restez en ville. Kittilä est le plus proche de Levi et d’Ylläs, Ivalo de Saariselkä et d’Inari, et Kuusamo de Ruka.',
    introP2: 'Un vol pas cher vers le mauvais aéroport peut signifier deux heures de route. Vérifiez la distance jusqu’à votre hôtel avant d’acheter le billet.',
    eyebrow: 'Vols',
    h1Italic: 'Vols pour la Laponie',
    h1: 'tarifs Trip.com en direct.',
    sub:
      "Choisissez un aéroport pour voir les vols depuis Helsinki et les prix sur Trip.com.",
    seoTitle: 'Vols pour la Laponie, Offres Trip.com depuis Helsinki',
    seoDesc:
      "Tarifs vols Trip.com en direct : Helsinki vers Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) et Kemi. Vols directs Finnair et Norwegian, pré-remplis.",
    bottomTitle: 'Vous voyagez depuis hors de Finlande ?',
    bottomLead: "Cherchez un vol depuis votre ville sur Trip.com.",
    bottomCta: 'Ouvrir la recherche de vols Trip.com →',
  },
  carsPage: {
    introTitle: 'De quelle voiture avez-vous besoin ?',
    introP1: 'Une petite voiture suffit pour les routes principales. Quatre roues motrices aident si vous prenez un chemin de chalet non déneigé. En hiver, la voiture doit avoir des pneus hiver. Vérifiez-le dans la réservation.',
    introP2: 'Vous pouvez prendre la voiture à Rovaniemi, Kittilä, Ivalo ou Kuusamo. Vous pouvez souvent la rendre dans un autre aéroport, mais c’est payant.',
    eyebrow: 'Location de voitures',
    h1Italic: 'Voitures prêtes pour l\'hiver',
    h1: 'tarifs partenaires en direct.',
    sub:
      "Choisissez un aéroport et comparez les voitures sur DiscoverCars.",
    seoTitle: 'Location voiture Laponie, Pneus cloutés, 4x4, aéroport',
    seoDesc:
      'Comparez la location de voitures aux aéroports de Rovaniemi, Kittilä, Ivalo et Kuusamo (Ruka) sur DiscoverCars et voyez les prix pour vos dates.',
    bottomTitle: 'Voulez-vous rendre la voiture ailleurs ?',
    bottomLead: 'Choisissez un autre lieu de retour dans la recherche. Il peut y avoir des frais, regardez donc le prix avant de réserver.',
    bottomCta: 'Ouvrir DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Composez vous-même votre voyage',
    introP1: 'Nous ne vendons pas de forfaits tout faits. Vous réservez le vol, l’hébergement et les excursions séparément. Vous voyez ainsi ce que coûte chaque élément.',
    introP2: 'Quatre à sept nuits, c’est une bonne durée. Vous avez le temps de faire deux ou trois excursions et plusieurs soirées pour les aurores boréales. Réservez d’abord l’hébergement, puis le vol.',
    eyebrow: 'Forfaits',
    h1Italic: 'Composez votre',
    h1: 'voyage en Laponie.',
    sub:
      "Choisissez l’hébergement, le vol et les excursions. Vous réservez chaque élément directement auprès du partenaire.",
    seoTitle: 'Offres forfaits Laponie, Aurores, famille, week-end',
    seoDesc:
      "Inspirations d'itinéraires de plusieurs jours en Laponie : semaine aurores à Saariselkä, vacances en famille à Rovaniemi, escapades de week-end.",
    curatedTitle: 'Idées de voyage',
    pairTitle: 'À ajouter à votre voyage',
    pairLead: 'Beaucoup de gens réservent ceci pour un voyage de 4–7 nuits.',
  },
  summerPage: {
    introTitle: 'Pourquoi venir en été ?',
    introP1: 'Au cercle polaire, le soleil ne se couche pas du 6 juin au 7 juillet. Vous pouvez partir vous promener à neuf heures du soir et rentrer en plein jour. Il y a plus de chalets libres qu’en hiver.',
    introP2: 'Fin août, il y a peu de moustiques, et début septembre viennent les couleurs d’automne. Prenez un masque de sommeil en juin et en juillet.',
    eyebrow: 'Soleil de minuit · 6 juin – 7 juillet',
    h1Italic: "L'été en Laponie",
    h1: "signifie le soleil de minuit.",
    sub:
      "Le soleil ne se couche pas. Vous pouvez randonner, nager et pagayer.",
    seoTitle: 'Été en Laponie : hébergements sous le soleil de minuit et randonnée',
    seoDesc:
      'Au cercle polaire, le soleil ne se couche pas pendant 32 jours (6.6–7.7). Sorties soleil de minuit, randonnées dans le Pallas-Yllästunturi et chalets au bord d\'un lac.',
    offersTitle: 'Hébergements et excursions pour l’été',
    offersFallback: 'Il n\'y a pas encore d\'annonces d\'été.',
    reasonsTitle: 'Trois raisons de venir en été',
    reasons: [
      {
        title: 'Des chalets sont libres',
        body: "Les stations de ski sont fermées, il y a donc moins de visiteurs.",
      },
      {
        title: 'De la place sur les sentiers',
        body: 'Vous pouvez randonner sur les mêmes fjelds où l’on skie en hiver.',
      },
      {
        title: 'Il fait clair même la nuit',
        body: 'Vous pouvez randonner à minuit et vous baigner la nuit.',
      },
    ],
    cta: 'Trouver une semaine d\'été →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Vols au départ d’Helsinki",
      "title": "Les vols les moins chers vers la Laponie en ce moment",
      "lead": "Le tarif le plus bas vers chaque aéroport de Laponie, plus le départ le moins cher dans les 14 prochains jours. Chaque ligne ouvre exactement ce tarif.",
      "soon": "14 prochains jours",
      "anyDate": "Date la moins chère",
      "oneWay": "aller simple",
      "roundTrip": "aller-retour",
      "from": "dès",
      "checked": "Tarifs vérifiés à {time}",
      "all": "Toutes les offres de vols"
    },
    "cabins": {
      "eyebrow": "Lomarengas · mis à jour chaque jour",
      "title": "Chalets en Laponie et à Ruka",
      "lead": "Des chalets à Levi, Ylläs, Saariselkä et ailleurs en Laponie, ainsi qu’à Ruka. Ouvrez un chalet pour voir ses dates libres et le prix pour vos dates sur Lomarengas.",
      "weekFrom": "semaine dès",
      "guests": "pers.",
      "lastMinute": "Chalets de dernière minute en Laponie",
      "lastMinuteLead": "Lomarengas réduit les arrivées à quelques jours seulement. Ce lien ouvre ce filtre pour la Laponie.",
      "view": "Voir le chalet",
      "updated": "Flux mis à jour le {date}",
      "perWeek": "/semaine",
      "bedrooms": "chambres",
      "starsLabel": "qualité Lomarengas",
      "priceAt": "Prix sur Lomarengas",
      "sortSmall": "Plus petits",
      "sortLarge": "Plus grands",
      "colSmall": "Les plus petits d’abord",
      "colLarge": "Les plus grands d’abord"
    },
    "cars": {
      "titleGuide": "Quelle voiture pour votre voyage en Laponie ?",
      "lead": "Choisissez un aéroport et une taille de voiture. Vous voyez les voitures libres et les prix sur DiscoverCars.",
      "priceAt": "Prix sur DiscoverCars",
      "orSimilar": "ou similaire",
      "classNames": [
        "Mini",
        "Économique",
        "Compacte",
        "Intermédiaire",
        "Break",
        "SUV"
      ],
      "uses": [
        "La ville à deux",
        "Couples voyageant léger",
        "La valeur sûre",
        "Plus de confort au long cours",
        "De la place pour les skis",
        "Routes d'hiver et familles"
      ],
      "airport": "Aéroport",
      "seats": "places"
    },
    "activities": {
      "eyebrow": "GetYourGuide · disponibilité en direct",
      "title": "Des excursions encore réservables",
      "lead": "Les prix et les places libres viennent directement de GetYourGuide. La plupart des excursions sont annulables jusqu’à 24 heures avant.",
      "browse": "Toutes les excursions en Laponie sur GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "Lecteurs de LaplandVibes · au {date}",
      "title": "Les excursions les plus consultées par nos lecteurs",
      "lead": "Voici les excursions GetYourGuide que les lecteurs des sites LaplandVibes ont le plus consultées ces {days} derniers jours. La sélection repose sur notre propre comptage de clics. Les prix, les avis et les dates disponibles viennent directement de GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Ce soir",
      "title": "Un lit ce soir à",
      "lead": "Chaque bouton ouvre la recherche du partenaire pour ce soir : ce qui s’affiche est ce qui reste libre.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "recadrée"
    },
    "sheet": {
      "kicker": "Vols · Hôtels · Chalets · Voitures",
      "h2": "La Laponie aujourd’hui",
      "lead": "Sur cette page, vous voyez des vols, des chambres, des chalets et des voitures. Chaque ligne mène directement à l'annonce.",
      "note": "Les prix peuvent changer. Vous payez le prix affiché sur le site du partenaire. Les photos viennent de Lomarengas et les prix des vols de Travelpayouts."
    },
    "list": {
      "sortBy": "Trier",
      "sortPrice": "Prix",
      "sortDate": "Date",
      "sortStars": "Étoiles",
      "colCheapest": "Les moins chers d’abord",
      "colSoonest": "Départ le plus proche d’abord",
      "colBestStars": "Les mieux notés d’abord",
      "showAll": "Tout afficher ({n})",
      "openFare": "Ouvrir ce tarif",
      "openSearch": "Ouvrir la recherche",
      "seenAt": "{source}, lu le {d}",
      "photoCredit": "Photos : {source}",
      "empty": "Rien à afficher pour le moment."
    },
    "chart": {
      "h2": "Quand les vols vers la Laponie sont-ils les moins chers ?",
      "lead": "Vous voyez le vol le moins cher au départ d’Helsinki pour chaque jour sur trois mois. Prix lus le {d}.",
      "cheapest": "Jour le moins cher {d} : {p}",
      "priciest": "Jour le plus cher {d} : {p}",
      "empty": "Il n’y a pas encore de prix pour cet aéroport.",
      "note": "S’il manque une barre pour un jour, nous n’avons pas trouvé de prix. Il peut quand même rester des places sur le vol.",
      "airport": "Aéroport",
      "single": "{m} : un seul jour de départ a un tarif en cache ({d} : {p})."
    }
  },
  faq: {
    eyebrow: 'Bon à savoir',
    title: 'Offres en Laponie, vos questions, nos réponses.',
    lead: 'Des réponses honnêtes sur le moment où partir, quand réserver et à quoi vous attendre. Aucun prix inventé, aucune fausse urgence.',
    items: [
      {
        q: 'Quelle est la période la moins chère pour visiter la Laponie ?',
        a: 'La fin du printemps et l’été, de mai à août environ, sont les périodes les plus calmes et les plus abordables. La saison des aurores est terminée et les stations de ski sont fermées, si bien que les chalets au bord du lac, complets en février, restent vides. En hiver, les semaines de moyenne saison (de mi-mars à mi-avril) sont moins chères que les pics de Noël et des vacances de février, avec une neige abondante et des journées plus longues.',
      },
      {
        q: 'Combien de temps à l’avance faut-il réserver un voyage en Laponie ?',
        a: 'Cela dépend de la saison. Noël et le Nouvel An sont les plus tendus : les igloos de verre et les chambres familiales du Village du Père Noël affichent souvent complet dès la fin août. La saison des aurores (de novembre à mars environ) est plus calme, mais les week-ends prisés se remplissent tôt. Le printemps, l’été et l’automne nécessitent rarement plusieurs mois d’anticipation. Les vols au départ d’Helsinki sont généralement les moins chers réservés quelques semaines à l’avance, hors pics de Noël, de Pâques et des vacances de février.',
      },
      {
        q: 'Les offres de dernière minute en Laponie en valent-elles la peine ?',
        a: 'Souvent oui, en dehors des quelques périodes de pointe. Lorsqu’un chalet, une place en traîneau à chiens ou une chasse aux aurores dispose de places invendues à l’approche de la date, les partenaires les libèrent au tarif en temps réel, et les excursions aurores et husky acceptent souvent les réservations jusqu’à environ 24 heures avant. Les exceptions sont Noël, le Nouvel An, Pâques et les vacances scolaires de février, où la demande est forte et où attendre n’aide guère.',
      },
      {
        q: 'Que comprend un forfait typique en Laponie ?',
        a: 'Cela varie selon le prestataire : lisez toujours ce qui est inclus. Un forfait courant associe quelques nuits d’hébergement à une ou deux activités, un safari en traîneau à chiens, une chasse aux aurores ou une excursion en motoneige, et parfois les transferts aéroport. Sur LaplandDeals, nous ne vendons pas de forfaits fermés : nous sélectionnons les éléments (vols, hébergements, activités, location de voiture) et vous réservez chacun au tarif en temps réel du partenaire, sans frais d’intermédiaire.',
      },
      {
        q: 'Comment trouver de vraies réductions en Laponie ?',
        a: 'Comparez le tarif en temps réel du partenaire au prix habituel de l’hébergement ou du prestataire, plutôt que de vous fier à un pourcentage annoncé. Voyagez en moyenne saison ou en été, logez un peu à l’écart des stations les plus fréquentées et réservez les activités directement sur des plateformes de confiance. Chaque prix sur LaplandDeals renvoie directement au tarif actuel du partenaire, nous n’inventons jamais de pourcentages ni de comptes à rebours factices.',
      },
    ],
  },
  related: {
    eyebrow: 'Où aller ensuite',
    title: 'Plus du réseau #LaplandVibes.',
    lead: 'Des sites jumeaux qui approfondissent un aspect du voyage en Laponie. Chacun s’ouvre dans un nouvel onglet.',
    links: [
      { anchor: 'offres d’hôtels et forfaits', blurb: 'Igloos de verre, suites sous les aurores boréales et complexes familiaux dans toute la Laponie finlandaise.' },
      { anchor: 'offres sur les activités et safaris', blurb: 'Safaris en traîneau de huskies, chasses aux aurores, excursions en motoneige et fermes de rennes avec disponibilité en temps réel.' },
      { anchor: 'circuits tout compris', blurb: 'Itinéraires guidés de plusieurs jours qui réunissent hébergements, transferts et activités.' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// ITALIAN (Italiano, forma cortese "Lei")
// ─────────────────────────────────────────────────────────────────────────────

export default fr
