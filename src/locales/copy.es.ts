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
    titleItalic: 'Atrape las ofertas',
    titleRest: 'antes de que desaparezcan.',
    lead:
      'Precios de última hora de Laponia, descensos de fin de temporada en cabañas y ventanas de sol de medianoche que de otro modo se perdería.',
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
        body: 'La ventana de 32 días desde el 6 de junio, otra estación, otras ofertas.',
      },
      {
        title: 'Solo cuando importa',
        body: 'Un resumen, no un torrente. Enlace de baja en cada envío.',
      },
    ],
    placeholder: 'Su dirección de correo',
    cta: 'Recibir las ofertas',
    sending: 'Enviando…',
    okTitle: 'Ya casi.',
    okBody: 'Confirme su suscripción desde el correo que acabamos de enviarle.',
    fineprint: 'Solo cuando hay algo que merece la pena. Baja en un clic. Nunca compartimos su dirección.',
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
    introTitle: 'A qué aeropuerto de Laponia conviene volar realmente',
    introP1: 'Desde Helsinki hay cuatro puertas prácticas, y la correcta la decide dónde duerme, no el precio del billete. Rovaniemi sirve a la propia ciudad, a Ounasvaara y a la carretera del este. Kittilä es el traslado corto a Levi y Ylläs. Ivalo cubre Saariselkä e Inari, el extremo norte. Kuusamo es el de Ruka.',
    introP2: 'El vuelo en sí dura alrededor de hora y media, así que un billete más barato al aeropuerto equivocado puede costarle dos horas de carretera al otro lado. Las tarifas se consultan en directo al socio en lugar de almacenarse, y las rutas las operan Finnair y Norwegian.',
    eyebrow: 'Vuelos',
    h1Italic: 'Vuelos a Laponia',
    h1: 'tarifas reales de Trip.com.',
    sub:
      'De Helsinki a cada puerta de entrada a Laponia, con datos prellenados. Pulse para ver tarifas reales de Finnair y Norwegian.',
    seoTitle: 'Vuelos a Laponia, Ofertas de Trip.com desde Helsinki',
    seoDesc:
      'Precios reales de vuelos en Trip.com: Helsinki a Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) y Kemi. Tarifas directas de Finnair y Norwegian.',
    bottomTitle: '¿Viaja desde fuera de Finlandia?',
    bottomLead: 'Busque cualquier origen a cualquier aeropuerto de Laponia en Trip.com.',
    bottomCta: 'Abrir la búsqueda de vuelos en Trip.com →',
  },
  carsPage: {
    introTitle: 'Qué necesita de verdad un coche de alquiler en Laponia',
    introP1: 'Dos cosas deciden si un coche sirve aquí arriba, y ninguna es el logotipo del capó: los neumáticos y la altura libre al suelo. Los coches de invierno de los aeropuertos de Laponia vienen preparados para las condiciones, con clavos donde el proveedor lo indica, así que la elección relevante es el tamaño. Un coche pequeño basta en las carreteras principales entre pueblos; un 4x4 justifica su precio en las secundarias sin quitanieves y en los accesos a las cabañas.',
    introP2: 'La recogida es en Rovaniemi, Kittilä, Ivalo y Kuusamo, lo que cubre todas las puertas de la página de vuelos, y el alquiler de sólo ida funciona entre la mayoría de aeropuertos finlandeses si quiere entrar y salir por ciudades distintas. Los precios llegan en directo del socio: ve la tarifa de hoy, no una captura antigua.',
    eyebrow: 'Alquiler de coches',
    h1Italic: 'Coches listos para el invierno',
    h1: 'precios reales del socio.',
    sub:
      'Neumáticos con clavos, 4x4, autonomía libre para perseguir auroras. Recogida en todos los aeropuertos de Laponia, compare en DiscoverCars.',
    seoTitle: 'Alquiler de coches en Laponia, Neumáticos con clavos, 4x4',
    seoDesc:
      'Compare el alquiler de coches en los aeropuertos de Rovaniemi, Kittilä, Ivalo y Kuusamo (Ruka) en DiscoverCars y vea los precios para sus fechas.',
    bottomTitle: '¿Recogida en Helsinki o devolución en otro lugar?',
    bottomLead: 'En DiscoverCars usted elige el aeropuerto de recogida, también Helsinki, y en la búsqueda puede indicar otro lugar de devolución. Un alquiler de solo ida puede tener un cargo por devolución. Compruébelo en la oferta antes de reservar.',
    bottomCta: 'Abrir DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Por qué no vendemos un paquete cerrado',
    introP1: 'Un paquete de una semana en Laponia agrupa un vuelo, un hotel y dos actividades detrás de un solo precio. Nosotros listamos las mismas piezas por separado: el vuelo, el alojamiento, el día de huskies, la noche de auroras. Usted reserva cada una a la tarifa en vivo del socio, y así ve lo que cuesta cada parte.',
    introP2: 'La mayoría de los viajes se asientan entre cuatro y siete noches, suficiente para dos o tres actividades grandes más el margen meteorológico que exige la caza de auroras. Construya desde el alojamiento hacia fuera: la cama decide qué aeropuerto encaja y qué actividades quedan a mano, no al revés.',
    eyebrow: 'Paquetes',
    h1Italic: 'Construya su propio',
    h1: 'viaje a Laponia.',
    sub:
      'No vendemos paquetes cerrados. Curamos los bloques, vuelos, alojamientos, días de husky, cacerías de auroras, y usted reserva cada uno a la tarifa real del socio. Sin comisión de intermediario.',
    seoTitle: 'Paquetes en Laponia, Semana de auroras y escapadas',
    seoDesc:
      'Ideas de viaje de varios días a Laponia: semana de auroras en Saariselkä, escapadas familiares en Rovaniemi y de fin de semana. Cada parte por separado.',
    curatedTitle: 'Ideas de viaje seleccionadas',
    pairTitle: 'Combine esto con su estancia',
    pairLead: 'Los bloques que la mayoría de los viajeros añaden a un viaje de 4-7 noches por Laponia.',
  },
  summerPage: {
    introTitle: 'Por qué merece la pena ir en verano',
    introP1: 'Durante 32 días, del 6 de junio al 7 de julio, el sol no se pone en el extremo norte, y eso cambia lo que es un día, no sólo su aspecto. Puede empezar una caminata a las nueve de la noche y volver con luz. La demanda se desploma en mayo, cuando acaba la temporada de auroras y paran los remontes: las mismas cabañas junto al lago que estaban llenas en febrero tienen semanas libres.',
    introP2: 'Finales de agosto es la otra ventana: el senderismo está en su mejor momento, los mosquitos se han ido y el ruska tiñe los fjälls antes de la primera nieve. Lleve un antifaz y tome la luz como el motivo para venir, no como algo que hay que sortear.',
    eyebrow: 'Sol de medianoche · 6 jun – 7 jul',
    h1Italic: 'El verano en Laponia',
    h1: 'es la oferta secreta.',
    sub:
      '32 días sin que el sol se ponga. Cabañas junto al lago a una fracción de las tarifas de diciembre. El senderismo alcanza su mejor momento a finales de agosto, aire limpio, sin mosquitos, oro de ruska.',
    seoTitle: 'Ofertas de verano en Laponia, Sol de medianoche',
    seoDesc:
      '32 días sin que el sol se ponga en la Laponia finlandesa (6 jun – 7 jul). Cabañas con sol de medianoche, senderismo en Pallas-Yllästunturi y estancias al lago.',
    offersTitle: 'Ofertas de verano, precios reales del socio',
    offersFallback: 'Las ofertas de verano están en preparación, vuelva pronto.',
    reasonsTitle: 'Tres razones honestas por las que el verano es más barato',
    reasons: [
      {
        title: 'La demanda baja en mayo',
        body: 'La temporada de auroras termina, las estaciones de esquí cierran. Las cabañas que en febrero estaban llenas tienen semanas libres.',
      },
      {
        title: 'Laponia está abierta de par en par',
        body: 'Los mismos montes, los mismos lagos, la misma naturaleza.',
      },
      {
        title: 'La luz del día no acaba',
        body: 'Camina a medianoche. Nada a las 2 de la madrugada. Tiene más día por día.',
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
      "lead": "Elija su aeropuerto y la clase que mejor se adapte a su viaje. El botón abre el comparador de DiscoverCars para ese aeropuerto: introduzca allí sus fechas y verá qué coches quedan disponibles y cuánto cuestan.",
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
      "lead": "Todo para su viaje a Laponia en una sola página: los vuelos más baratos desde Helsinki, una cama para esta noche, cabañas en toda Laponia y coche de alquiler en el aeropuerto. Cada fila abre exactamente esa oferta.",
      "note": "Los precios se leen de los feeds y páginas de los socios y cambian sin aviso; la página del socio tiene la última palabra. Fotos: Lomarengas. Tarifas y marcas de aerolíneas: Travelpayouts."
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
      "lead": "La tarifa más baja desde Helsinki para cada día de salida de los próximos tres meses. Leído {d}; las tarifas cambian cada hora.",
      "cheapest": "Día más barato {d}: {p}",
      "priciest": "Día más caro {d}: {p}",
      "empty": "Aún no hay tarifas en caché para este aeropuerto.",
      "note": "Un día sin barra solo significa que no se encontró tarifa, no que esté agotado.",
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
