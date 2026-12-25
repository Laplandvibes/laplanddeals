import type { SectionCopy } from './types'

const ptBR: SectionCopy = {
  nav: {
    hotels: 'Hotéis',
    activities: 'Atividades',
    flights: 'Voos',
    cars: 'Carros',
    packages: 'Pacotes',
    summer: 'Verão',
    tonightsCta: 'Ofertas para hoje à noite',
  },
  hero: {
    eyebrow: 'Last minute · Ofertas baratas · Temporada de auroras',
    h1Line1Italic: 'Ofertas de última hora',
    h1Line1Bold: '',
    h1Line2: 'baratas na Lapônia.',
    lead:
      'Diárias de hotel liberadas, vagas sobrando em safáris de huskies e de snowmobile, pacotes baratos e cabanas livres, tudo num lugar só. Um clique leva direto ao preço atual do parceiro.',
    primary: 'Ofertas de hotel para hoje',
    secondary: 'Passeios de aurora baratos',
    eyebrowSummer: 'Last minute · Ofertas baratas · Sol da meia-noite',
    leadSummer:
      'A temporada mais barata do ano: cabanas sob o sol da meia-noite por menos que no inverno, vagas em atividades, voos para Rovaniemi e carros de verão. Um clique leva direto ao preço atual do parceiro.',
    secondarySummer: 'Ofertas do sol da meia-noite',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: 'Quanto custa hoje uma viagem à\u00A0Lapônia?',
    lead: 'Um voo, uma cabana, uma cama para hoje à noite e um carro no aeroporto: escolha e veja os dados do dia.',
    listLabel: 'Os itens de uma viagem à Lapônia hoje',
    flight: 'Voo para Rovaniemi',
    cabin: 'Cabana',
    tonight: 'Hotel hoje à noite',
    car: 'Aluguel de carro',
    cabinCount: '{n} cabanas',
    photo: 'Foto',
    photoAlt: 'Margens nevadas das corredeiras de Myllykoski e o antigo moinho em Kuusamo',
    soonFare: 'Partida nos próximos 14 dias',
    tonightStay: 'Check-in hoje, check-out amanhã',
    tonightPrice: 'Quartos disponíveis e preços: {partner}',
    tonightCta: 'Ver os preços de hoje à noite',
    carPickup: 'Retirada no aeroporto. Você escolhe as datas na DiscoverCars, que mostra os carros disponíveis e os preços.',
    others: 'Outras opções',
    empty: 'No momento não conseguimos carregar os preços de hoje.',
    emptyCta: 'Hotéis na Lapônia no site do parceiro',
  },
  sections: {
    pickEyebrow: 'Escolhas da redação',
    pickTitle: 'Selecionado com cuidado para a próxima temporada.',
    pickLead:
      'Lugares que valem a recomendação para um amigo.',
    pickCta: 'Todos os hotéis',

    categoriesEyebrow: 'Navegar por categoria',
    categoriesTitle: 'Encontre a oferta da Lapônia certa para você.',

    lastMinEyebrow: 'Janela de última hora',
    lastMinTitle: 'Vai viajar nas próximas duas semanas?',
    lastMinLead:
      'Noites em cabanas, vagas de husky e caça à aurora que costumam ter horários de última hora. Disponibilidade real do parceiro, atualizada a cada clique.',

    summerEyebrow: 'Sol da meia-noite · 6 jun – 7 jul',
    summerTitle: 'Verão na Lapônia é a oferta secreta.',
    summerLead:
      '32 dias em que o sol não se põe. Cabanas à beira do lago por uma fração das tarifas de dezembro. Caminhadas no auge no fim de agosto, ar limpo, sem mosquitos, ouro do ruska.',
    summerCta: 'Ver verão',

    everythingEyebrow: 'Tudo',
    everythingTitle: 'O catálogo de hoje.',
  },
  tiles: [
    { label: 'Hotéis e cabanas', hint: 'Iglus de vidro · Pé na pista · Lodges selvagens' },
    { label: 'Atividades', hint: 'Husky · Aurora · Snowmobile · Renas' },
    { label: 'Voos', hint: 'De Helsinque a Rovaniemi · Kittilä · Ivalo · Kuusamo' },
    { label: 'Aluguel de carro', hint: '4x4 · Pneus com cravos · Retirada no aeroporto' },
    { label: 'Pacotes', hint: 'Semana de aurora · Viagens em família · Fim de semana' },
    { label: 'Verão', hint: 'Sol da meia-noite · Caminhadas · Cabanas à beira do lago' },
  ],
  card: {
    livePrices: 'Reserva via',
    seeDeals: 'Ver ofertas',
    browse: 'Explorar',
    flags: {
      'last-minute': 'Última hora',
      'end-of-season': 'Fim de temporada',
      summer: 'Sol da meia-noite',
      package: 'Vários dias',
      'editor-pick': 'Escolha do editor',
    },
  },
  trust: [
    {
      title: 'Curadoria honesta',
      body: 'Preços reais dos parceiros. Nunca porcentagens inventadas nem contagens regressivas falsas.',
    },
    {
      title: 'Revisado por moradores locais',
      body: 'Selecionado por quem viaja e escreve a partir da Lapônia finlandesa.',
    },
    {
      title: 'Parte do #LaplandVibes',
      body: 'Mais de 27 sites parceiros. Um ecossistema, uma única fonte confiável.',
    },
  ],
  newsletter: {
    kicker: 'O boletim do #LaplandVibes',
    titleItalic: 'Fique sabendo',
    titleRest: 'sobre novos anúncios.',
    lead:
      'Contamos quando cabanas e quartos estão mais baratos. Escrevemos quando há novidades.',
    benefits: [
      {
        title: 'Preços reais dos parceiros',
        body: 'Tarifas em tempo real no momento do clique. Sem porcentagens inventadas.',
      },
      {
        title: 'Promoções de última hora',
        body: 'Noites em cabanas abaixo do mínimo, semanas de esqui se completando, vagas de husky fora do pico.',
      },
      {
        title: 'Verão e sol da meia-noite',
        body: 'A janela de 32 dias a partir de 6.6, outra estação, outros anúncios.',
      },
      {
        title: 'Só quando vale',
        body: 'Um resumo, não uma enxurrada. Link de cancelamento em cada envio.',
      },
    ],
    placeholder: 'Seu endereço de e-mail',
    cta: 'Entrar na lista',
    sending: 'Enviando…',
    okTitle: 'Agora confirme a inscrição.',
    okBody: 'Enviamos um e-mail para você. Abra e clique no link.',
    fineprint: 'Você pode cancelar a inscrição quando quiser.',
    error: 'Não foi possível inscrever agora. Tente novamente daqui a pouco.',
  },
  hotelsPage: {
    eyebrow: 'Hotéis e cabanas',
    h1Italic: 'Hotéis da Lapônia',
    h1: 'preços reais, hoje à noite.',
    sub:
      'Iglus de vidro sob o cinturão de aurora, acomodações ao pé da pista em Levi, lodges no meio da floresta em Ylläs, hotéis para a família em Rovaniemi. Compare as tarifas desta noite em tempo real.',
    seoTitle: "Quartos e cabanas livres na Lapônia de última hora",
    seoDesc:
      "Hotéis e donos de cabanas da Lapônia finlandesa publicam aqui as noites livres quando há um cancelamento. Você reserva diretamente com a hospedagem.",
    bottomTitle: 'Não encontrou seu destino?',
    bottomLead: 'Busque qualquer cidade da Lapônia direto no Trip.com.',
    bottomCta: 'Ver todos os hotéis da Lapônia →',
  },
  activitiesPage: {
    eyebrow: 'Atividades',
    h1Italic: 'Atividades na Lapônia',
    h1: 'disponibilidade em tempo real.',
    sub:
      'Safáris com huskies, caça à aurora, expedições de snowmobile, visitas a fazendas de renas, pesca no gelo. Disponibilidade real no GetYourGuide, sem cronômetros falsos, sem porcentagens inventadas.',
    seoTitle: "Passeios de última hora na Lapônia. Vagas livres",
    seoDesc:
      "Vagas livres em passeios na Lapônia finlandesa. Você vê o horário de saída, a duração e o preço antes de reservar, direto do calendário do operador.",
    bottomTitle: 'Veja o catálogo completo da Lapônia',
    bottomLead: 'Mais de 900 passeios, bate-volta e aventuras de vários dias no GetYourGuide.',
    bottomCta: 'Todas as atividades da Lapônia →',
  },
  flightsPage: {
    introTitle: 'Para qual aeroporto voar?',
    introP1: 'Escolha o aeroporto de acordo com o lugar onde você vai dormir. Voe para Rovaniemi se ficar na cidade. Kittilä é o mais perto de Levi e Ylläs, Ivalo de Saariselkä e Inari, e Kuusamo de Ruka.',
    introP2: 'Um voo barato para o aeroporto errado pode significar duas horas de estrada. Confira a distância até o hotel antes de comprar a passagem.',
    eyebrow: 'Voos',
    h1Italic: 'Voos para a Lapônia',
    h1: 'tarifas reais do Trip.com.',
    sub:
      'Escolha um aeroporto para ver os voos saindo de Helsinque e os preços na Trip.com.',
    seoTitle: 'Voos para a Lapônia, Ofertas do Trip.com de Helsinque',
    seoDesc:
      'Preços de voos em tempo real no Trip.com: Helsinque para Rovaniemi, Kittilä, Ivalo, Kuusamo (Ruka) e Kemi. Tarifas diretas da Finnair e da Norwegian.',
    bottomTitle: 'Vindo de fora da Finlândia?',
    bottomLead: 'Busque um voo saindo da sua cidade na Trip.com.',
    bottomCta: 'Abrir a busca de voos no Trip.com →',
  },
  carsPage: {
    introTitle: 'De que carro você precisa?',
    introP1: 'Um carro pequeno basta para as estradas principais. Tração nas quatro rodas ajuda em uma estrada de cabana sem limpeza de neve. No inverno o carro precisa ter pneus de inverno. Confira isso na reserva.',
    introP2: 'Você pode retirar o carro em Rovaniemi, Kittilä, Ivalo ou Kuusamo. Muitas vezes dá para devolver em outro aeroporto, mas isso é pago à parte.',
    eyebrow: 'Aluguel de carro',
    h1Italic: 'Carros prontos para o inverno',
    h1: 'preços reais do parceiro.',
    sub:
      'Escolha um aeroporto e compare carros na DiscoverCars.',
    seoTitle: 'Aluguel de carro na Lapônia, Pneus com cravos, 4x4',
    seoDesc:
      'Compare o aluguel de carro nos aeroportos de Rovaniemi, Kittilä, Ivalo e Kuusamo (Ruka) na DiscoverCars e veja os preços para as suas datas.',
    bottomTitle: 'Quer devolver o carro em outro lugar?',
    bottomLead: 'Escolha outro local de devolução na busca. Pode haver uma taxa, então veja o preço antes de reservar.',
    bottomCta: 'Abrir a DiscoverCars →',
  },
  packagesPage: {
    introTitle: 'Monte a sua própria viagem',
    introP1: 'Não vendemos pacotes prontos. Você reserva o voo, a hospedagem e os passeios separadamente. Assim você vê quanto custa cada um.',
    introP2: 'Quatro a sete noites é uma boa duração. Dá tempo para dois ou três passeios e sobram várias noites para a aurora boreal. Reserve primeiro a hospedagem e depois o voo.',
    eyebrow: 'Pacotes',
    h1Italic: 'Monte a sua',
    h1: 'viagem para a Lapônia.',
    sub:
      'Escolha hospedagem, voo e passeios. Você reserva cada um direto com o parceiro.',
    seoTitle: 'Pacotes na Lapônia, Semana de aurora e viagens em família',
    seoDesc:
      'Ideias de roteiros de vários dias na Lapônia: semana de aurora em Saariselkä, viagens em família em Rovaniemi e fins de semana. Cada parte reservada à parte.',
    curatedTitle: 'Ideias para a viagem',
    pairTitle: 'Mais para a sua viagem',
    pairLead: 'Muita gente reserva isto para uma viagem de 4–7 noites.',
  },
  summerPage: {
    introTitle: 'Por que vir no verão?',
    introP1: 'No Círculo Polar Ártico o sol não se põe de 6 de junho a 7 de julho. Você pode sair para caminhar às nove da noite e voltar com luz do dia. Há mais cabanas livres do que no inverno.',
    introP2: 'No fim de agosto há poucos mosquitos, e no começo de setembro chegam as cores do outono. Leve uma máscara de dormir em junho e julho.',
    eyebrow: 'Sol da meia-noite · 6 jun – 7 jul',
    h1Italic: 'Verão na Lapônia',
    h1: 'significa o sol da meia-noite.',
    sub:
      'O sol não se põe. Você pode fazer trilhas, nadar e remar.',
    seoTitle: 'Verão na Lapônia: hospedagem sob o sol da meia-noite e trilhas',
    seoDesc:
      'No círculo polar ártico o sol não se põe por 32 dias (6.6–7.7). Passeios ao sol da meia-noite, trilhas no Pallas-Yllästunturi e cabanas à beira de lagos.',
    offersTitle: 'Hospedagem e passeios para o verão',
    offersFallback: 'Ainda não há anúncios de verão.',
    reasonsTitle: 'Três motivos para vir no verão',
    reasons: [
      {
        title: 'Há cabanas livres',
        body: 'As estações de esqui estão fechadas, então há menos turistas.',
      },
      {
        title: 'Há espaço nas trilhas',
        body: 'Você pode caminhar nos mesmos montes onde se esquia no inverno.',
      },
      {
        title: 'É claro até de noite',
        body: 'Você pode caminhar à meia-noite e nadar de noite.',
      },
    ],
    cta: 'Encontrar uma semana no verão →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "Voos saindo de Helsinque",
      "title": "Os voos mais baratos para a Lapônia agora",
      "lead": "A tarifa mais baixa para cada aeroporto da Lapônia e a partida mais barata nos próximos 14 dias. Cada linha abre exatamente essa tarifa.",
      "soon": "Próximos 14 dias",
      "anyDate": "Data mais barata",
      "oneWay": "só ida",
      "roundTrip": "ida e volta",
      "from": "a partir de",
      "checked": "Tarifas verificadas às {time}",
      "all": "Todas as ofertas de voos"
    },
    "cabins": {
      "eyebrow": "Lomarengas · atualizado todo dia",
      "title": "Cabanas na Lapônia e em Ruka",
      "lead": "Cabanas em Levi, Ylläs, Saariselkä e outros lugares da Lapônia, além de Ruka. Abra uma cabana para ver as datas livres e o preço para as suas datas na Lomarengas.",
      "weekFrom": "semana a partir de",
      "guests": "pessoas",
      "lastMinute": "Cabanas de última hora na Lapônia",
      "lastMinuteLead": "A Lomarengas dá desconto em chegadas que estão a poucos dias. Este link abre esse filtro para a Lapônia.",
      "view": "Ver cabana",
      "updated": "Feed atualizado em {date}",
      "perWeek": "/semana",
      "bedrooms": "quartos",
      "starsLabel": "qualidade Lomarengas",
      "priceAt": "Preço na Lomarengas",
      "sortSmall": "Menores",
      "sortLarge": "Maiores",
      "colSmall": "Menores primeiro",
      "colLarge": "Maiores primeiro"
    },
    "cars": {
      "titleGuide": "Qual carro combina com a sua viagem à Lapônia?",
      "lead": "Escolha o aeroporto e o tamanho do carro. Você vê os carros livres e os preços na DiscoverCars.",
      "priceAt": "Preço na DiscoverCars",
      "orSimilar": "ou similar",
      "classNames": [
        "Mini",
        "Economy",
        "Compacto",
        "Intermediário",
        "Perua",
        "SUV"
      ],
      "uses": [
        "Cidade a dois",
        "Casais com pouca bagagem",
        "A escolha segura",
        "Mais conforto na estrada",
        "Espaço para esquis e equipamento",
        "Estradas de inverno e famílias"
      ],
      "airport": "Aeroporto",
      "seats": "lugares"
    },
    "activities": {
      "eyebrow": "GetYourGuide · disponibilidade ao vivo",
      "title": "Passeios que ainda dá para reservar",
      "lead": "Preços e vagas vêm direto do GetYourGuide. A maioria dos passeios pode ser cancelada até 24 horas antes.",
      "browse": "Todos os passeios da Lapônia no GetYourGuide"
    },
    "topViewed": {
      "eyebrow": "Leitores do LaplandVibes · dados de {date}",
      "title": "Os passeios mais vistos pelos nossos leitores",
      "lead": "Estes são os passeios do GetYourGuide que os leitores dos sites LaplandVibes mais abriram nos últimos {days} dias. A seleção se baseia na nossa própria contagem de cliques. Preços, avaliações e datas livres vêm direto do GetYourGuide."
    },
    "tonight": {
      "eyebrow": "Hoje à noite",
      "title": "Uma cama para hoje à noite em",
      "lead": "Cada botão abre a busca do parceiro para hoje à noite, então o que aparece é o que ainda está livre.",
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
      "kicker": "Voos · Hotéis · Cabanas · Carros",
      "h2": "Lapônia hoje",
      "lead": "Nesta página você vê voos, quartos, cabanas e carros. Cada linha leva direto ao anúncio.",
      "note": "Os preços podem mudar. Você paga o preço que vê no site do parceiro. As fotos são da Lomarengas e os preços dos voos são da Travelpayouts."
    },
    "list": {
      "sortBy": "Ordenar",
      "sortPrice": "Preço",
      "sortDate": "Data",
      "sortStars": "Estrelas",
      "colCheapest": "Mais baratos primeiro",
      "colSoonest": "Partida mais próxima primeiro",
      "colBestStars": "Melhor avaliados primeiro",
      "showAll": "Ver todos ({n})",
      "openFare": "Abrir esta tarifa",
      "openSearch": "Abrir esta busca",
      "seenAt": "{source}, lido em {d}",
      "photoCredit": "Fotos: {source}",
      "empty": "Nada para mostrar agora."
    },
    "chart": {
      "h2": "Quando os voos para a Lapônia são mais baratos?",
      "lead": "Você vê o voo mais barato saindo de Helsinque para cada dia, durante três meses. Preços lidos em {d}.",
      "cheapest": "Dia mais barato {d}: {p}",
      "priciest": "Dia mais caro {d}: {p}",
      "empty": "Ainda não há preços para este aeroporto.",
      "note": "Se faltar a barra em um dia, não encontramos preço. Mesmo assim pode haver lugares no voo.",
      "airport": "Aeroporto",
      "single": "{m}: só um dia de partida tem tarifa em cache ({d}: {p})."
    }
  },
  faq: {
    eyebrow: 'Bom saber',
    title: 'Ofertas da Lapônia, suas perguntas, respondidas.',
    lead: 'Respostas honestas sobre quando ir, quando reservar e o que esperar. Sem preços inventados nem urgência fingida.',
    items: [
      {
        q: 'Qual é a época mais barata para visitar a Lapônia?',
        a: 'O fim da primavera e o verão, de maio a agosto, aproximadamente, são a época mais tranquila e em conta. A temporada de auroras acabou e as estações de esqui fecharam, então as cabanas à beira do lago que lotavam em fevereiro ficam vazias. Dentro do inverno, as semanas de meia temporada (de meados de março a meados de abril) são mais baratas que os picos do Natal e das férias de fevereiro, com neve farta e mais horas de luz.',
      },
      {
        q: 'Com quanta antecedência devo reservar uma viagem à Lapônia?',
        a: 'Depende da temporada. Natal e Ano-Novo são os períodos mais disputados: os iglus de vidro e os quartos familiares da Vila do Papai Noel costumam esgotar no fim de agosto. A temporada de auroras (de novembro a março, aproximadamente) é mais calma, mas os fins de semana populares enchem cedo. Primavera, verão e outono raramente exigem meses de antecedência. Os voos saindo de Helsinque costumam sair mais baratos reservando com algumas semanas de margem, fora dos picos de Natal, Páscoa e das férias de fevereiro.',
      },
      {
        q: 'As ofertas de última hora na Lapônia valem a pena?',
        a: 'Muitas vezes sim, fora dos poucos períodos de pico. Quando uma cabana, uma vaga de husky ou uma caça à aurora tem espaço não vendido perto da data, os parceiros a liberam pelo preço em tempo real, e os passeios de aurora e de husky frequentemente aceitam reservas até cerca de 24 horas antes. As exceções são Natal, Ano-Novo, Páscoa e as férias escolares de fevereiro, quando a procura é alta e esperar raramente ajuda.',
      },
      {
        q: 'O que costuma estar incluído em um pacote da Lapônia?',
        a: 'Varia conforme o operador, então leia sempre o que está incluído. Um pacote comum combina algumas noites de hospedagem com uma ou duas atividades, um safári de husky, uma caça à aurora ou um passeio de moto de neve, e às vezes traslados do aeroporto. Na LaplandDeals não vendemos pacotes fechados: selecionamos as peças (voos, hospedagens, atividades, aluguel de carro) e você reserva cada uma pelo preço em tempo real do parceiro, sem taxa de intermediação.',
      },
      {
        q: 'Como encontrar descontos verdadeiros na Lapônia?',
        a: 'Compare o preço em tempo real do parceiro com a tarifa normal da hospedagem ou do operador, em vez de confiar em uma porcentagem de destaque. Viaje na baixa temporada ou no verão, hospede-se um pouco afastado dos centros mais movimentados e reserve as atividades diretamente em plataformas confiáveis. Cada preço na LaplandDeals leva direto à tarifa atual do parceiro, nunca inventamos porcentagens nem mostramos contagens regressivas falsas.',
      },
    ],
  },
  related: {
    eyebrow: 'Para onde ir depois',
    title: 'Mais da rede #LaplandVibes.',
    lead: 'Sites irmãos que aprofundam um aspecto da viagem à Lapônia. Cada um abre em uma nova aba.',
    links: [
      { anchor: 'ofertas de hotéis e pacotes', blurb: 'Iglus de vidro, suítes com aurora boreal e resorts para famílias por toda a Lapônia finlandesa.' },
      { anchor: 'ofertas em atividades e safáris', blurb: 'Safáris de husky, caças à aurora, passeios de moto de neve e fazendas de renas com disponibilidade em tempo real.' },
      { anchor: 'pacotes de tour com tudo incluído', blurb: 'Roteiros guiados de vários dias que combinam hospedagens, traslados e atividades.' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 简体中文 (礼貌敬语 "您")
// ─────────────────────────────────────────────────────────────────────────────

export default ptBR
