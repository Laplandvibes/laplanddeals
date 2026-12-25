import type { SectionCopy } from './types'

const es: SectionCopy = {
  nav: {
    hotels: 'Hoteles',
    activities: 'Actividades',
    flights: 'Vuelos',
    cars: 'Coches',
    packages: 'Paquetes',
    summer: 'Verano',
    tonightsCta: 'Ofertas de esta noche',
  },
  hero: {
    eyebrow: 'Last minute · Ofertas baratas · Temporada de auroras',
    h1Line1Italic: 'Ofertas last minute',
    h1Line1Bold: '',
    h1Line2: 'baratas en Laponia.',
    lead:
      'Habitaciones de hotel que se liberan, plazas libres en safaris de huskies y motos de nieve, paquetes baratos y cabañas disponibles, todo en un solo sitio. Un clic le lleva directo al precio actual del socio.',
    primary: 'Ofertas de hotel para esta noche',
    secondary: 'Tours de auroras baratos',
    eyebrowSummer: 'Last minute · Ofertas baratas · Sol de medianoche',
    leadSummer:
      'La temporada más barata del año: cabañas bajo el sol de medianoche por menos que en invierno, plazas libres en actividades, vuelos a Rovaniemi y coches de verano. Un clic le lleva directo al precio actual del socio.',
    secondarySummer: 'Ofertas de sol de medianoche',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: '¿Cuánto cuesta hoy un viaje a\u00A0Laponia?',
    lead: 'Un vuelo, una cabaña, una cama esta noche y un coche en el aeropuerto: elija y verá los datos de hoy.',
    listLabel: 'Las partidas de un viaje a Laponia hoy',
    flight: 'Vuelo a Rovaniemi',
    cabin: 'Cabaña',
    tonight: 'Hotel esta noche',
    car: 'Coche de alquiler',
    cabinCount: '{n} cabañas',
    photo: 'Foto',
    photoAlt: 'Orillas nevadas de los rápidos de Myllykoski y el viejo molino en Kuusamo',
    soonFare: 'Salida en los próximos 14 días',
    tonightStay: 'Entrada hoy, salida mañana',
    tonightPrice: 'Habitaciones libres y precios: {partner}',
    tonightCta: 'Ver los precios de esta noche',
    carPickup: 'Recogida en el aeropuerto. Las fechas las elige en DiscoverCars, donde verá los coches disponibles y sus precios.',
    others: 'Otras opciones',
    empty: 'Ahora mismo no hemos podido consultar los precios de hoy.',
    emptyCta: 'Hoteles en Laponia en la web del socio',
  },
  sections: {
    pickEyebrow: 'Selección editorial',
    pickTitle: 'Cuidadosamente seleccionado para la temporada que viene.',
    pickLead:
      'Lugares que merecen una recomendación a un amigo.',
    pickCta: 'Todos los hoteles',

    categoriesEyebrow: 'Explorar por categoría',
    categoriesTitle: 'Encuentre su tipo de oferta de Laponia.',

    lastMinEyebrow: 'Ventana de última hora',
    lastMinTitle: '¿Viaja en las próximas dos semanas?',
    lastMinLead:
      'Noches de cabaña, plazas de husky y cazas de auroras que suelen tener huecos de última hora. Disponibilidad real del socio, actualizada con cada clic.',

    summerEyebrow: 'Sol de medianoche · 6 jun – 7 jul',
    summerTitle: 'El verano en Laponia es la oferta secreta.',
    summerLead:
      '32 días sin que el sol se ponga. Cabañas junto al lago a una fracción de las tarifas de diciembre. El senderismo alcanza su mejor momento a finales de agosto, aire limpio, sin mosquitos, oro de ruska.',
    summerCta: 'Explorar verano',

    everythingEyebrow: 'Todo',
    everythingTitle: 'El catálogo de hoy.',
  },
  tiles: [
    { label: 'Hoteles y cabañas', hint: 'Iglús de cristal · Junto a las pistas · Lodges en plena naturaleza' },
    { label: 'Actividades', hint: 'Husky · Auroras · Motonieve · Renos' },
    { label: 'Vuelos', hint: 'Helsinki a Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Alquiler de coches', hint: '4x4 · Neumáticos con clavos · Recogida en aeropuerto' },
    { label: 'Paquetes', hint: 'Semana de auroras · Escapadas familiares · Fines de semana' },
    { label: 'Verano', hint: 'Sol de medianoche · Senderismo · Cabañas junto al lago' },
  ],
  card: {
    livePrices: 'Reserva en',
    seeDeals: 'Ver ofertas',
    browse: 'Explorar',
    flags: {
      'last-minute': 'Última hora',
      'end-of-season': 'Fin de temporada',
      summer: 'Sol de medianoche',
      package: 'Varios días',
      'editor-pick': 'Selección del editor',
    },
  },
  trust: [
    {
      title: 'Selección honesta',
      body: 'Precios reales del socio. Nunca porcentajes inventados ni cuentas atrás falsas.',
    },
    {
      title: 'Revisado por locales',
      body: 'Seleccionado por personas que viajan y escriben desde la Laponia finlandesa.',
    },
    {
      title: 'Parte de #LaplandVibes',
      body: 'Más de 27 sitios hermanos. Un ecosistema, una sola fuente de verdad.',
    },
  ],
  newsletter: {
    kicker: 'El boletín de #LaplandVibes',
    titleItalic: 'Entérese',
    titleRest: 'de nuevos anuncios.',
    lead:
      'Le contamos cuándo son más baratas las cabañas y las habitaciones. Escribimos cuando hay novedades.',
    benefits: [
      {
        title: 'Precios reales de los socios',
        body: 'Tarifas en directo al hacer clic. Sin porcentajes inventados.',
      },
      {
        title: 'Descensos de última hora',
        body: 'Noches de cabaña bajo mínimos, semanas de esquí con huecos, plazas de husky fuera de temporada.',
      },
      {
        title: 'Verano y sol de medianoche',
        body: 'La ventana de 32 días desde el 6.6, otra estación, otros anuncios.',
      },
      {
        title: 'Solo cuando importa',
        body: 'Un resumen, no un aluvión. Enlace para darse de baja en cada envío.',
      },
    ],
    placeholder: 'Su dirección de correo',
    cta: 'Unirse a la lista',
    sending: 'Enviando…',
    okTitle: 'Ahora confirme la suscripción.',
    okBody: 'Le hemos enviado un correo. Ábralo y haga clic en el enlace.',
    fineprint: 'Puede darse de baja en cualquier momento.',
    error: 'No se ha podido suscribir ahora mismo. Inténtelo de nuevo en un momento.',
  },
  hotelsPage: {
    eyebrow: 'Hoteles y cabañas',
    h1Italic: 'Hoteles de Laponia',
    h1: 'precios reales, esta noche.',
    sub:
      'Iglús de cristal bajo el cinturón de auroras, alojamientos junto a las pistas en Levi, lodges salvajes en Ylläs, hoteles familiares en Rovaniemi. Compare las tarifas de esta noche en tiempo real.',
    seoTitle: "Habitaciones y cabañas libres en Laponia a última hora",
    seoDesc:
      "Hoteles y propietarios de cabañas de la Laponia finlandesa publican aquí sus noches libres cuando hay una cancelación. Se reserva directamente con ellos.",
    bottomTitle: '¿No ve su destino?',
    bottomLead: 'Busque cualquier pueblo de Laponia directamente en Trip.com.',
    bottomCta: 'Ver todos los hoteles de Laponia →',
  },
  activitiesPage: {
    eyebrow: 'Actividades',
    h1Italic: 'Actividades en Laponia',
    h1: 'disponibilidad en tiempo real.',
    sub:
      'Safaris en husky, cacerías de auroras, expediciones en motonieve, visitas a granjas de renos, pesca en hielo. Disponibilidad real en GetYourGuide, sin temporizadores falsos, sin porcentajes inventados.',
    seoTitle: "Excursiones de última hora en Laponia. Plazas libres",
    seoDesc:
      "Plazas libres en excursiones de la Laponia finlandesa. Verá la hora de salida, la duración y el precio antes de reservar, según el calendario del organizador.",
    bottomTitle: 'Explore el catálogo completo de Laponia',
    bottomLead: 'Más de 900 tours, excursiones de un día y aventuras de varios días en GetYourGuide.',
    bottomCta: 'Todas las actividades de Laponia →',
  },
  flightsPage: {
    introTitle: '¿A qué aeropuerto volar?',
    introP1: 'Elija el aeropuerto según dónde duerma. Vuele a Rovaniemi si se queda en la ciudad. Kittilä es el más cercano a Levi e Ylläs, Ivalo a Saariselkä e Inari, y Kuusamo a Ruka.',
    introP2: 'Un vuelo barato al aeropuerto equivocado puede suponer dos horas en coche. Compruebe la distancia al hotel antes de comprar el billete.',
    eyebrow: 'Vuelos',
    h1Italic: 'Vuelos a Laponia',
    h1: 'tarifas reales de Trip.com.',
    sub:
      'Elija un aeropuerto y verá los vuelos desde Helsinki y los precios en Trip.com.',
    seoTitle: 'Vuelos a Laponia, Ofertas de Trip.com desde Helsinki',
    seoDesc:
      'Precios reales de vuelos en Trip.com: Helsinki a Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) y Kemi. Tarifas directas de Finnair y Norwegian.',
    bottomTitle: '¿Viaja desde fuera de Finlandia?',
    bottomLead: 'Busque un vuelo desde su ciudad en Trip.com.',
    bottomCta: 'Abrir la búsqueda de vuelos en Trip.com →',
  },
  carsPage: {
    introTitle: '¿Qué coche necesita?',
    introP1: 'Un coche pequeño basta para las carreteras principales. La tracción a las cuatro ruedas ayuda en caminos de cabañas sin despejar. En invierno el coche debe llevar neumáticos de invierno. Compruébelo en la reserva.',
    introP2: 'Puede recoger el coche en Rovaniemi, Kittilä, Ivalo o Kuusamo. A menudo se puede devolver en otro aeropuerto, pero se paga aparte.',
    eyebrow: 'Alquiler de coches',
    h1Italic: 'Coches listos para el invierno',
    h1: 'precios reales del socio.',
    sub:
      'Elija un aeropuerto y compare coches en DiscoverCars.',
    seoTitle: 'Alquiler de coches en Laponia, Neumáticos con clavos, 4x4',
    seoDesc:
      'Compare el alquiler de coches en los aeropuertos de Rovaniemi, Kittilä, Ivalo y Kuusamo (Ruka) en DiscoverCars y vea los precios para sus fechas.',
    bottomTitle: '¿Quiere devolver el coche en otro lugar?',
    bottomLead: 'Elija otro lugar de devolución en la búsqueda. Puede haber un cargo, así que mire el precio antes de reservar.',
    bottomCta: 'Abrir DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Prepare el viaje a su manera',
    introP1: 'No vendemos paquetes cerrados. El vuelo, el alojamiento y las excursiones se reservan por separado. Así ve cuánto cuesta cada cosa.',
    introP2: 'De cuatro a siete noches es una buena duración. Da tiempo a dos o tres excursiones y quedan varias noches para las auroras boreales. Reserve primero el alojamiento y después el vuelo.',
    eyebrow: 'Paquetes',
    h1Italic: 'Construya su propio',
    h1: 'viaje a Laponia.',
    sub:
      'Elija alojamiento, vuelo y excursiones. Cada cosa se reserva directamente con el socio.',
    seoTitle: 'Paquetes en Laponia, Semana de auroras y escapadas',
    seoDesc:
      'Ideas de viaje de varios días a Laponia: semana de auroras en Saariselkä, escapadas familiares en Rovaniemi y de fin de semana. Cada parte por separado.',
    curatedTitle: 'Ideas para el viaje',
    pairTitle: 'Más para su viaje',
    pairLead: 'Mucha gente reserva esto para un viaje de 4–7 noches.',
  },
  summerPage: {
    introTitle: '¿Por qué venir en verano?',
    introP1: 'En el círculo polar el sol no se pone del 6 de junio al 7 de julio. Puede salir a pasear a las nueve de la noche y volver con luz de día. Hay más cabañas libres que en invierno.',
    introP2: 'A finales de agosto hay pocos mosquitos, y a principios de septiembre llegan los colores de otoño. Lleve un antifaz para dormir en junio y julio.',
    eyebrow: 'Sol de medianoche · 6 jun – 7 jul',
    h1Italic: 'El verano en Laponia',
    h1: 'significa el sol de medianoche.',
    sub:
      'El sol no se pone. Puedes hacer senderismo, nadar y remar.',
    seoTitle: 'Verano en Laponia: alojamiento bajo el sol de medianoche y senderismo',
    seoDesc:
      'En el círculo polar ártico el sol no se pone durante 32 días (6.6–7.7). Excursiones al sol de medianoche, rutas por Pallas-Yllästunturi y cabañas junto a lagos.',
    offersTitle: 'Alojamiento y excursiones para el verano',
    offersFallback: 'Todavía no hay anuncios de verano.',
    reasonsTitle: 'Tres razones para venir en verano',
    reasons: [
      {
        title: 'Hay cabañas libres',
        body: 'Las estaciones de esquí están cerradas, así que hay menos visitantes.',
      },
      {
        title: 'Hay sitio en los senderos',
        body: 'Puede caminar por los mismos fjälls donde se esquía en invierno.',
      },
      {
        title: 'También hay luz de noche',
        body: 'Puede caminar a medianoche y nadar de noche.',
      },
    ],
    cta: 'Encontrar una semana de verano →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Vuelos desde Helsinki",
      "title": "Los vuelos más baratos a Laponia ahora mismo",
      "lead": "La tarifa más baja a cada aeropuerto de Laponia y la salida más barata en los próximos 14 días. Cada fila abre exactamente esa tarifa.",
      "soon": "Próximos 14 días",
      "anyDate": "Fecha más barata",
      "oneWay": "solo ida",
      "roundTrip": "ida y vuelta",
      "from": "desde",
      "checked": "Tarifas comprobadas a las {time}",
      "all": "Todas las ofertas de vuelos"
    },
    "cabins": {
      "eyebrow": "Lomarengas · actualizado a diario",
      "title": "Cabañas en Laponia y Ruka",
      "lead": "Cabañas en Levi, Ylläs, Saariselkä y otros lugares de Laponia, además de Ruka. Abra una cabaña para ver las fechas libres y el precio para sus fechas en Lomarengas.",
      "weekFrom": "semana desde",
      "guests": "pers.",
      "lastMinute": "Cabañas de última hora en Laponia",
      "lastMinuteLead": "Lomarengas rebaja las llegadas que están a solo unos días. Este enlace abre ese filtro para Laponia.",
      "view": "Ver cabaña",
      "updated": "Feed actualizado el {date}",
      "perWeek": "/semana",
      "bedrooms": "dormitorios",
      "starsLabel": "calidad Lomarengas",
      "priceAt": "Precio en Lomarengas",
      "sortSmall": "Más pequeñas",
      "sortLarge": "Más grandes",
      "colSmall": "Más pequeñas primero",
      "colLarge": "Más grandes primero"
    },
    "cars": {
      "titleGuide": "¿Qué coche le conviene para su viaje a Laponia?",
      "lead": "Elija un aeropuerto y el tamaño del coche. Ve los coches libres y los precios en DiscoverCars.",
      "priceAt": "Precio en DiscoverCars",
      "orSimilar": "o similar",
      "classNames": [
        "Mini",
        "Economy",
        "Compacto",
        "Medio",
        "Familiar",
        "SUV"
      ],
      "uses": [
        "Ciudad para dos",
        "Parejas con poco equipaje",
        "La opción versátil y segura",
        "Más confort para los kilómetros",
        "Espacio para esquís y equipo",
        "Carreteras invernales y familias"
      ],
      "airport": "Aeropuerto",
      "seats": "plazas"
    },
    "activities": {
      "eyebrow": "GetYourGuide · disponibilidad en vivo",
      "title": "Tours que aún se pueden reservar",
      "lead": "Los precios y las plazas libres vienen directamente de GetYourGuide. La mayoría de los tours se pueden cancelar hasta 24 horas antes.",
      "browse": "Todos los tours de Laponia en GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "Lectores de LaplandVibes · datos al {date}",
      "title": "Los tours más vistos por nuestros lectores",
      "lead": "Estos son los tours de GetYourGuide que los lectores de los sitios de LaplandVibes abrieron con más frecuencia en los últimos {days} días. La selección se basa en nuestro propio recuento de clics. Los precios, las opiniones y las fechas libres vienen directamente de GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Esta noche",
      "title": "Una cama esta noche en",
      "lead": "Cada botón abre la búsqueda del socio para esta noche, así que lo que aparece es lo que sigue libre.",
      "places": [
        "Levi",
        "Rovaniemi",
        "Saariselkä",
        "Ylläs",
        "Ruka",
        "Inari"
      ],
      "cropped": "recortada"
    },
    "sheet": {
      "kicker": "Vuelos · Hoteles · Cabañas · Coches",
      "h2": "Laponia hoy",
      "lead": "En esta página ves vuelos, habitaciones, cabañas y coches. Cada fila te lleva directamente al anuncio.",
      "note": "Los precios pueden cambiar. Paga el precio que ve en la web del socio. Las fotos son de Lomarengas y los precios de los vuelos, de Travelpayouts."
    },
    "list": {
      "sortBy": "Ordenar",
      "sortPrice": "Precio",
      "sortDate": "Fecha",
      "sortStars": "Estrellas",
      "colCheapest": "Más baratos primero",
      "colSoonest": "Salida más próxima primero",
      "colBestStars": "Mejor valorados primero",
      "showAll": "Ver todos ({n})",
      "openFare": "Abrir esta tarifa",
      "openSearch": "Abrir esta búsqueda",
      "seenAt": "{source}, leído {d}",
      "photoCredit": "Fotos: {source}",
      "empty": "Nada que mostrar ahora mismo."
    },
    "chart": {
      "h2": "¿Cuándo son más baratos los vuelos a Laponia?",
      "lead": "Ve el vuelo más barato desde Helsinki para cada día durante tres meses. Precios leídos el {d}.",
      "cheapest": "Día más barato {d}: {p}",
      "priciest": "Día más caro {d}: {p}",
      "empty": "Todavía no hay precios para este aeropuerto.",
      "note": "Si a un día le falta la barra, no encontramos precio. Aun así puede haber plazas en el vuelo.",
      "airport": "Aeropuerto",
      "single": "{m}: solo un día de salida tiene tarifa en caché ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Conviene saber',
    title: 'Ofertas de Laponia: sus preguntas, respondidas',
    lead: 'Respuestas honestas sobre cuándo viajar, cuándo reservar y qué esperar. Sin precios inventados ni urgencia fingida.',
    items: [
      {
        q: '¿Cuándo es más barato viajar a Laponia?',
        a: 'El final de la primavera y el verano, aproximadamente de mayo a agosto, son la época más tranquila y económica. La temporada de auroras ha terminado y las estaciones de esquí han cerrado, así que las cabañas junto al lago que se agotaban en febrero quedan vacías. Dentro del invierno, las semanas de temporada media (de mediados de marzo a mediados de abril) son más baratas que los picos de Navidad y de las vacaciones de febrero, con nieve abundante y más horas de luz.',
      },
      {
        q: '¿Con cuánta antelación conviene reservar un viaje a Laponia?',
        a: 'Depende de la temporada. Navidad y Año Nuevo son lo más ajustado: los iglús de cristal y las habitaciones familiares de la Aldea de Papá Noel suelen agotarse a finales de agosto. La temporada de auroras (de noviembre a marzo aproximadamente) es más tranquila, pero los fines de semana populares se llenan pronto. Primavera, verano y otoño rara vez requieren meses de antelación. Los vuelos desde Helsinki suelen salir más baratos reservando con algunas semanas de margen, fuera de los picos de Navidad, Semana Santa y las vacaciones de febrero.',
      },
      {
        q: '¿Merecen la pena las ofertas de última hora en Laponia?',
        a: 'A menudo sí, fuera de los pocos periodos de máxima demanda. Cuando una cabaña, una plaza de husky o una caza de auroras tiene espacio sin vender cerca de la fecha, los socios lo liberan al precio en tiempo real, y las excursiones de auroras y de huskies suelen admitir reservas hasta unas 24 horas antes. Las excepciones son Navidad, Año Nuevo, Semana Santa y las vacaciones escolares de febrero, cuando la demanda es alta y esperar rara vez ayuda.',
      },
      {
        q: '¿Qué incluye un paquete típico de Laponia?',
        a: 'Varía según el operador, así que lea siempre lo que incluye. Un paquete habitual combina algunas noches de alojamiento con una o dos actividades, un safari en husky, una caza de auroras o una excursión en moto de nieve, y a veces traslados al aeropuerto. En LaplandDeals no vendemos paquetes cerrados: seleccionamos las piezas (vuelos, alojamientos, actividades, alquiler de coche) y usted reserva cada una al precio en tiempo real del socio, sin comisión de intermediario.',
      },
      {
        q: '¿Cómo encontrar descuentos auténticos en Laponia?',
        a: 'Compare el precio en tiempo real del socio con la tarifa habitual del alojamiento o el operador, en lugar de fiarte de un porcentaje llamativo. Viaja en temporada media o en verano, alójate algo apartado de los centros más concurridos y reserva las actividades directamente en plataformas de confianza. Cada precio en LaplandDeals enlaza directamente con la tarifa actual del socio: nunca inventamos porcentajes ni mostramos cuentas atrás falsas.',
      },
    ],
  },
  related: {
    eyebrow: 'Adónde ir después',
    title: 'Más de la red #LaplandVibes.',
    lead: 'Sitios hermanos que profundizan en un aspecto del viaje a Laponia. Cada uno se abre en una pestaña nueva.',
    links: [
      { anchor: 'ofertas de hoteles y paquetes', blurb: 'Iglús de cristal, suites con auroras boreales y resorts familiares por toda la Laponia finlandesa.' },
      { anchor: 'ofertas en actividades y safaris', blurb: 'Safaris en husky, cazas de auroras, excursiones en moto de nieve y granjas de renos con disponibilidad en tiempo real.' },
      { anchor: 'circuitos todo incluido', blurb: 'Itinerarios guiados de varios días que combinan alojamientos, traslados y actividades.' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// PORTUGUÊS BRASILEIRO (tratamento "você")
// ─────────────────────────────────────────────────────────────────────────────

export default es
