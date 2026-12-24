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
    titleItalic: 'Attrapez les offres',
    titleRest: "avant qu'elles ne disparaissent.",
    lead:
      "Tarifs de dernière minute en Laponie, baisses de fin de saison sur les chalets et fenêtres de soleil de minuit que vous risqueriez de manquer.",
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
        body: 'La fenêtre de 32 jours à partir du 6 juin, autre saison, autres offres.',
      },
      {
        title: 'Uniquement quand ça compte',
        body: 'Une synthèse, pas un déluge. Lien de désabonnement dans chaque envoi.',
      },
    ],
    placeholder: 'Votre adresse e-mail',
    cta: 'Recevoir les offres',
    sending: 'Envoi…',
    okTitle: 'Presque fini.',
    okBody: 'Confirmez votre inscription depuis l\'e-mail que nous venons de vous envoyer.',
    fineprint: 'Uniquement lorsqu\'il y a vraiment quelque chose à signaler. Désabonnement en un clic. Nous ne partageons jamais votre adresse.',
    error: "Impossible de s'inscrire pour le moment. Veuillez réessayer dans un instant.",
  },
  hotelsPage: {
    eyebrow: 'Hôtels & chalets',
    h1Italic: 'Hôtels en Laponie',
    h1: 'tarifs en direct, ce soir.',
    sub:
      "Igloos de verre sous la ceinture aurorale, hôtels au pied des pistes à Levi, lodges en pleine nature à Ylläs, hôtels familiaux à Rovaniemi. Comparez les tarifs de ce soir en temps réel.",
    seoTitle: "Hôtels et chalets en Laponie en promo. Nuits disponibles",
    seoDesc:
      "Hôtels et propriétaires de chalets en Laponie finlandaise publient ici leurs nuits disponibles à prix réduit. Vous réservez directement auprès de l’hébergement.",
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
      "Les organisateurs de Laponie finlandaise publient ici leurs places libres à prix réduit. Horaire de départ, durée et prix sont affichés avant la réservation.",
    bottomTitle: 'Parcourir le catalogue complet de la Laponie',
    bottomLead: '900+ excursions, sorties à la journée et aventures de plusieurs jours sur GetYourGuide.',
    bottomCta: 'Toutes les activités de Laponie →',
  },
  flightsPage: {
    introTitle: 'Vers quel aéroport de Laponie voler réellement',
    introP1: 'Depuis Helsinki, il y a quatre portes pratiques, et la bonne se décide par l\'endroit où vous dormez, pas par le prix du billet. Rovaniemi dessert la ville elle-même, l\'Ounasvaara et la route de l\'est. Kittilä est le transfert court vers Levi et Ylläs. Ivalo couvre Saariselkä et Inari, le grand nord. Kuusamo est celui de Ruka.',
    introP2: 'Le vol lui-même dure environ une heure et demie : un billet moins cher vers le mauvais aéroport peut donc vous coûter deux heures de route à l\'arrivée. Les tarifs sont récupérés en direct chez le partenaire plutôt que stockés, et les lignes sont opérées par Finnair et Norwegian.',
    eyebrow: 'Vols',
    h1Italic: 'Vols pour la Laponie',
    h1: 'tarifs Trip.com en direct.',
    sub:
      "Helsinki vers toutes les portes d'entrée de Laponie, pré-remplis et datés. Cliquez pour accéder aux vrais tarifs Finnair et Norwegian.",
    seoTitle: 'Vols pour la Laponie, Offres Trip.com depuis Helsinki',
    seoDesc:
      "Tarifs vols Trip.com en direct : Helsinki vers Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) et Kemi. Vols directs Finnair et Norwegian, pré-remplis.",
    bottomTitle: 'Vous voyagez depuis hors de Finlande ?',
    bottomLead: "Recherchez n'importe quel point de départ vers un aéroport de Laponie sur Trip.com.",
    bottomCta: 'Ouvrir la recherche de vols Trip.com →',
  },
  carsPage: {
    introTitle: 'Ce qu\'une voiture de location doit vraiment avoir en Laponie',
    introP1: 'Deux choses décident si une voiture tient ici, et aucune n\'est le logo sur le capot : les pneus et la garde au sol. Les véhicules d\'hiver loués dans les aéroports de Laponie sont équipés pour les conditions, cloutés là où le loueur le précise ; le vrai choix porte donc sur la taille. Une petite voiture suffit sur les axes entre les villes ; un 4x4 justifie son prix sur les routes secondaires non déneigées et les accès aux chalets.',
    introP2: 'La prise en charge se fait à Rovaniemi, Kittilä, Ivalo et Kuusamo, ce qui couvre toutes les portes de la page vols, et la location en aller simple fonctionne entre la plupart des aéroports finlandais si vous voulez arriver et repartir de villes différentes. Les prix viennent en direct du partenaire : vous voyez le tarif du jour, pas une vieille capture.',
    eyebrow: 'Location de voitures',
    h1Italic: 'Voitures prêtes pour l\'hiver',
    h1: 'tarifs partenaires en direct.',
    sub:
      "Pneus cloutés, 4x4, kilométrage libre pour chasser les aurores. Prise en charge dans tous les aéroports de Laponie, comparez sur DiscoverCars.",
    seoTitle: 'Location voiture Laponie, Pneus cloutés, 4x4, aéroport',
    seoDesc:
      'Comparez la location de voitures aux aéroports de Rovaniemi, Kittilä, Ivalo et Kuusamo (Ruka) sur DiscoverCars et voyez les prix pour vos dates.',
    bottomTitle: 'Prise en charge à Helsinki ou retour en aller simple ?',
    bottomLead: 'Sur DiscoverCars, vous choisissez vous-même l\'aéroport de prise en charge, Helsinki compris, et vous pouvez indiquer un autre lieu de restitution dans la recherche. Une location en aller simple peut entraîner des frais d\'abandon : vérifiez-les dans l\'offre avant de réserver.',
    bottomCta: 'Ouvrir DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Pourquoi nous ne vendons pas de forfait tout compris',
    introP1: 'Une semaine en Laponie vendue en forfait regroupe un vol, un hôtel et deux activités derrière un seul prix. Nous listons les mêmes briques séparément : le vol, l\'hébergement, la journée en traîneau, la soirée aurores. Vous réservez chacune au tarif en direct du partenaire, et vous voyez ainsi ce que coûte chaque élément.',
    introP2: 'La plupart des séjours se stabilisent entre quatre et sept nuits, assez pour deux ou trois grosses activités plus la marge météo qu\'exige la chasse aux aurores. Construisez à partir de l\'hébergement : c\'est le lit qui décide de l\'aéroport pertinent et des activités à portée, pas l\'inverse.',
    eyebrow: 'Forfaits',
    h1Italic: 'Composez votre',
    h1: 'voyage en Laponie.',
    sub:
      "Nous ne vendons pas de forfaits fermés. Nous sélectionnons les briques, vols, hébergement, journée husky, sortie aurore, que vous réservez séparément aux tarifs partenaires du jour. Pas de marge d'intermédiaire.",
    seoTitle: 'Offres forfaits Laponie, Aurores, famille, week-end',
    seoDesc:
      "Inspirations d'itinéraires de plusieurs jours en Laponie : semaine aurores à Saariselkä, vacances en famille à Rovaniemi, escapades de week-end.",
    curatedTitle: 'Inspirations d\'itinéraires sélectionnées',
    pairTitle: 'À combiner avec votre hébergement',
    pairLead: 'Les modules que la plupart des voyageurs ajoutent à un séjour de 4 à 7 nuits en Laponie.',
  },
  summerPage: {
    introTitle: 'Pourquoi venir en été',
    introP1: 'Pendant 32 jours, du 6 juin au 7 juillet, le soleil ne se couche pas dans l\'extrême nord, et cela change ce qu\'est une journée, pas seulement à quoi elle ressemble. Vous pouvez partir en randonnée à neuf heures du soir et rentrer en plein jour. La demande s\'effondre en mai, quand la saison des aurores se termine et que les remontées s\'arrêtent : les mêmes chalets au bord du lac, pleins en février, ont des semaines libres.',
    introP2: 'Fin août est l\'autre fenêtre : la randonnée est au mieux, les moustiques sont partis, et la ruska colore les fjälls avant la première neige. Emportez un masque de nuit et considérez la lumière comme la raison de venir, pas comme un obstacle à contourner.',
    eyebrow: 'Soleil de minuit · 6 juin – 7 juillet',
    h1Italic: "L'été en Laponie",
    h1: "c'est l'offre cachée.",
    sub:
      "32 jours sans coucher de soleil. Chalets au bord du lac à une fraction des tarifs de décembre. La randonnée à son apogée fin août, air pur, pas de moustiques, ruska doré.",
    seoTitle: 'Offres été Laponie, Soleil de minuit & randonnée',
    seoDesc:
      '32 jours de soleil de minuit en Laponie finlandaise (6 juin – 7 juillet). Chalets, randonnée dans le parc Pallas-Yllästunturi et séjours au bord du lac.',
    offersTitle: 'Offres été, tarifs partenaires en direct',
    offersFallback: 'Les offres estivales sont en cours de sélection, revenez bientôt.',
    reasonsTitle: 'Trois vraies raisons pour lesquelles l\'été coûte moins cher',
    reasons: [
      {
        title: 'La demande chute en mai',
        body: "Fin de la saison des aurores, fermeture des stations de ski. Des chalets pleins en février se libèrent à la semaine.",
      },
      {
        title: 'Toute la Laponie est à vous',
        body: 'Mêmes collines, mêmes lacs, mêmes étendues sauvages.',
      },
      {
        title: 'Lumière sans fin',
        body: 'Vous pouvez randonner à minuit, nager à 2 h du matin. Chaque journée s\'étire.',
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
      "lead": "Choisissez votre aéroport et la catégorie adaptée à votre voyage. Le bouton ouvre le comparateur DiscoverCars de cet aéroport : saisissez-y vos dates pour voir les voitures disponibles et leur prix.",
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
      "lead": "Tout votre voyage en Laponie sur une seule page : les vols les moins chers au départ d’Helsinki, un lit pour ce soir, des chalets dans toute la Laponie et une voiture à l’aéroport. Chaque ligne ouvre exactement cette offre.",
      "note": "Les prix sont lus dans les flux et pages des partenaires et changent sans préavis ; la page du partenaire a le dernier mot. Photos : Lomarengas. Tarifs et logos des compagnies : Travelpayouts."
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
      "lead": "Le tarif le plus bas au départ d’Helsinki pour chaque jour de départ des trois prochains mois. Lu le {d} ; les tarifs changent d’heure en heure.",
      "cheapest": "Jour le moins cher {d} : {p}",
      "priciest": "Jour le plus cher {d} : {p}",
      "empty": "Pas encore de tarifs en cache pour cet aéroport.",
      "note": "Un jour sans barre signifie seulement qu’aucun tarif n’a été trouvé ; ce n’est pas un jour complet.",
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
