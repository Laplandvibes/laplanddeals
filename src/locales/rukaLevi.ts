import type { Lang } from '../i18n/useLang'

export interface DestinationDealsCopy {
  eyebrow: string; title: string; h1: string; description: string;
  boardTitle: string; boardLead: string; emptyTitle: string; emptyLead: string;
  guideTitle: string; guideLead: string; cards: string[][];
  faqTitle: string; faq: string[][];
}

export const DESTINATION_DEALS: Record<'ruka' | 'levi', Record<Lang, DestinationDealsCopy>> = {
  "ruka": {
    "fi": {
      "eyebrow": "Ruka ja Kuusamo",
      "title": "Rukan majoitustarjoukset ja äkkilähdöt. Huoneet ja retket",
      "h1": "Rukan majoitustarjoukset ja äkkilähdöt",
      "description": "Rukan ja Kuusamon hotellit, mökinomistajat ja retkien järjestäjät ilmoittavat tänne vapaat paikkansa alennuksella. Lennot eivät kuulu tarjouksiin.",
      "boardTitle": "Rukan vapaat huoneet ja retket juuri nyt",
      "boardLead": "Huoneen varaat majoituspaikasta ja retken varausikkunassa. Vanhat ilmoitukset poistuvat listalta.",
      "emptyTitle": "Listalla ei ole nyt paikkoja Rukalta",
      "emptyLead": "Uusia paikkoja tulee, kun yritykset lisäävät niitä. Katso sillä välin koko Lapin vapaat paikat.",
      "guideTitle": "Hyvä tietää ennen äkkilähtöä Rukalle",
      "guideLead": "Milloin huoneita on vapaana, mitä ne maksavat ja miten kentältä pääsee Rukalle.",
      "cards": [
        [
          "Milloin Rukalla on tilaa",
          "Helpoimmin löydät huoneen huhtikuussa ja marraskuussa. Huhtikuussa vain noin 38 prosenttia Kuusamon hotellihuoneista on varattu. Helmikuussa varattuna on noin 83 prosenttia. Luvut ovat Tilastokeskuksen."
        ],
        [
          "Mihin hintaan tarjousta kannattaa verrata",
          "Hotellihuone maksaa Kuusamossa keskimäärin 168 euroa yöltä helmikuussa ja 127 euroa huhtikuussa. Vertaa tarjousta saman kuukauden hintaan. Mökit eivät ole mukana luvuissa."
        ],
        [
          "Kentältä Rukalle",
          "Kuusamon lentoasemalta on Rukalle 27 kilometriä. Varaa bussi viimeistään 24 tuntia ennen. Jos päätät matkasta myöhemmin, tilaa taksi tai vuokraa auto."
        ]
      ],
      "faqTitle": "Usein kysyttyä Rukan tarjouksista",
      "faq": [
        [
          "Kuuluuko Rukan äkkilähtöön lento?",
          "Ei. Täällä on vain huoneita, mökkejä ja retkiä. Lennon Kuusamoon varaat erikseen."
        ],
        [
          "Miksi lista on välillä lyhyt tai tyhjä?",
          "Näytämme vain paikkoja, jotka ovat nyt vapaana."
        ]
      ]
    },
    "en": {
      "eyebrow": "Ruka and Kuusamo",
      "title": "Last Minute Ruka Deals on Rooms, Cabins and Tours",
      "h1": "Last Minute Ruka Deals",
      "description": "Hotels, cabin owners and tour operators in Ruka and Kuusamo list their unsold rooms and tour places here at a reduced price. Flights are not included.",
      "boardTitle": "Rooms and tours available in Ruka right now",
      "boardLead": "You book a room with the property and a tour in the booking window. Old listings are removed.",
      "emptyTitle": "No Ruka offers on the list right now",
      "emptyLead": "New places appear when companies add them. Meanwhile, see free places in all of Lapland.",
      "guideTitle": "Before you book a last minute trip to Ruka",
      "guideLead": "When rooms are free, what they cost and how to get to Ruka from the airport.",
      "cards": [
        [
          "When Ruka has room",
          "It is easiest to find a room in April and November. In April only about 38 percent of hotel rooms in Kuusamo are taken. In February about 83 percent are. The figures are from Statistics Finland."
        ],
        [
          "What to compare the offer with",
          "A hotel room in Kuusamo costs on average €168 a night in February and €127 in April. Compare the offer with the price for the same month. Cabins are not included in the figures."
        ],
        [
          "From the airport to Ruka",
          "Ruka is 27 km from Kuusamo Airport. Book the bus at least 24 hours ahead. If you decide later, order a taxi or rent a car."
        ]
      ],
      "faqTitle": "Questions about Ruka deals",
      "faq": [
        [
          "Do Ruka deals include flights?",
          "No. There are only rooms, cabins and tours here. You book your flight to Kuusamo separately."
        ],
        [
          "Why is the list sometimes short or empty?",
          "We only show places that are free now."
        ]
      ]
    },
    "sv": {
      "eyebrow": "Ruka och Kuusamo",
      "title": "Sista minuten-erbjudanden i Ruka. Rum och turer",
      "h1": "Sista minuten-erbjudanden i Ruka",
      "description": "Hotell, stugägare och arrangörer i Ruka och Kuusamo lägger ut lediga rum och platser på turer här till nedsatt pris. Flyg ingår inte.",
      "boardTitle": "Lediga rum och turer i Ruka just nu",
      "boardLead": "Rummet bokar du hos boendet och utflykten i bokningsfönstret. Gamla annonser försvinner från listan.",
      "emptyTitle": "Inga erbjudanden från Ruka på listan just nu",
      "emptyLead": "Nya platser kommer när företagen lägger ut dem. Se lediga platser i hela Lappland under tiden.",
      "guideTitle": "Bra att veta före en resa till Ruka i sista minuten",
      "guideLead": "När det finns lediga rum, vad de kostar och hur du tar dig till Ruka från flygplatsen.",
      "cards": [
        [
          "När det finns plats i Ruka",
          "Lättast hittar du ett rum i april och november. I april är bara cirka 38 % av hotellrummen i Kuusamo bokade. I februari är cirka 83 % bokade. Siffrorna kommer från Statistikcentralen."
        ],
        [
          "Vad du ska jämföra priset med",
          "Ett hotellrum i Kuusamo kostar i genomsnitt 168 € per natt i februari och 127 € i april. Jämför priset med samma månad. Stugor ingår inte i siffrorna."
        ],
        [
          "Från flygplatsen till Ruka",
          "Från Kuusamo flygplats är det 27 kilometer till Ruka. Boka bussen senast 24 timmar i förväg. Bestämmer du dig senare än så, beställ taxi eller hyr bil."
        ]
      ],
      "faqTitle": "Vanliga frågor om erbjudanden i Ruka",
      "faq": [
        [
          "Ingår flyg i sista minuten-erbjudanden till Ruka?",
          "Nej. Här finns bara rum, stugor och turer. Flyget till Kuusamo bokar du separat."
        ],
        [
          "Varför är listan ibland kort eller tom?",
          "Vi visar bara platser som är lediga nu."
        ]
      ]
    },
    "de": {
      "eyebrow": "Ruka und Kuusamo",
      "title": "Ruka Last Minute. Hotels, Hütten und Touren mit Rabatt",
      "h1": "Ruka Last Minute",
      "description": "Hotels, Hüttenvermieter und Tourenanbieter in Ruka und Kuusamo bieten hier freie Zimmer und Plätze zum reduzierten Preis an. Flüge sind nicht enthalten.",
      "boardTitle": "Freie Zimmer und Touren in Ruka",
      "boardLead": "Das Zimmer buchen Sie beim Gastgeber, die Tour im Buchungsfenster. Alte Anzeigen verschwinden aus der Liste.",
      "emptyTitle": "Zurzeit keine Angebote aus Ruka in der Liste",
      "emptyLead": "Neue Plätze kommen dazu, wenn Betriebe sie eintragen. Sehen Sie sich so lange die freien Plätze in ganz Lappland an.",
      "guideTitle": "Gut zu wissen vor einer Last-Minute-Reise nach Ruka",
      "guideLead": "Wann Zimmer frei sind, was sie kosten und wie Sie vom Flughafen nach Ruka kommen.",
      "cards": [
        [
          "Wann in Ruka etwas frei ist",
          "Am leichtesten finden Sie im April und November ein Zimmer. Im April sind nur etwa 38 % der Hotelzimmer in Kuusamo belegt. Im Februar sind etwa 83 % belegt. Die Zahlen kommen von Statistik Finnland."
        ],
        [
          "Womit Sie ein Angebot vergleichen sollten",
          "Ein Hotelzimmer kostet in Kuusamo im Durchschnitt 168 € pro Nacht im Februar und 127 € im April. Vergleichen Sie den Preis mit dem Preis desselben Monats. Hütten sind in den Zahlen nicht enthalten."
        ],
        [
          "Vom Flughafen nach Ruka",
          "Vom Flughafen Kuusamo sind es 27 Kilometer nach Ruka. Buchen Sie den Bus spätestens 24 Stunden vorher. Wenn Sie sich später entscheiden, bestellen Sie ein Taxi oder mieten Sie ein Auto."
        ]
      ],
      "faqTitle": "Häufige Fragen zu Angeboten in Ruka",
      "faq": [
        [
          "Ist bei Ruka Last Minute ein Flug dabei?",
          "Nein. Hier gibt es nur Zimmer, Hütten und Touren. Den Flug nach Kuusamo buchen Sie separat."
        ],
        [
          "Warum ist die Liste manchmal kurz oder leer?",
          "Wir zeigen nur Plätze, die jetzt frei sind."
        ]
      ]
    },
    "es": {
      "eyebrow": "Ruka y Kuusamo",
      "title": "Ofertas de última hora en Ruka. Alojamiento y tours",
      "h1": "Ofertas de última hora en Ruka",
      "description": "Hoteles, propietarios de cabañas y organizadores de excursiones de Ruka y Kuusamo publican aquí sus plazas libres con descuento. Vuelos no incluidos.",
      "boardTitle": "Habitaciones y excursiones disponibles ahora en Ruka",
      "boardLead": "La habitación se reserva con el alojamiento y la excursión en la ventana de reserva. Los anuncios antiguos desaparecen de la lista.",
      "emptyTitle": "Ahora mismo no hay ofertas de Ruka en la lista",
      "emptyLead": "Aparecen plazas nuevas cuando las empresas las añaden. Mientras tanto, vea las plazas libres de toda Laponia.",
      "guideTitle": "Antes de reservar un viaje de última hora a Ruka",
      "guideLead": "Cuándo hay habitaciones libres, cuánto cuestan y cómo llegar a Ruka desde el aeropuerto.",
      "cards": [
        [
          "Cuándo hay sitio en Ruka",
          "Es más fácil encontrar habitación en abril y noviembre. En abril solo está reservado cerca del 38 % de las habitaciones de hotel de Kuusamo. En febrero está reservado cerca del 83 %. Las cifras son de Statistics Finland."
        ],
        [
          "Con qué comparar el precio",
          "Una habitación de hotel en Kuusamo cuesta de media 168 € por noche en febrero y 127 € en abril. Compare el precio con el del mismo mes. Las cabañas no están incluidas en las cifras."
        ],
        [
          "Del aeropuerto a Ruka",
          "Ruka está a 27 kilómetros del aeropuerto de Kuusamo. Reserve el autobús como mínimo 24 horas antes. Si se decide más tarde, pida un taxi o alquile un coche."
        ]
      ],
      "faqTitle": "Preguntas frecuentes sobre las ofertas de Ruka",
      "faq": [
        [
          "¿Las ofertas de última hora en Ruka incluyen el vuelo?",
          "No. Aquí solo hay habitaciones, cabañas y excursiones. El vuelo a Kuusamo se reserva aparte."
        ],
        [
          "¿Por qué la lista a veces es corta o está vacía?",
          "Solo mostramos plazas que están libres ahora."
        ]
      ]
    },
    "fr": {
      "eyebrow": "Ruka et Kuusamo",
      "title": "Ruka last minute. Chambres et excursions en promotion",
      "h1": "Ruka last minute",
      "description": "Hôtels, propriétaires de chalets et organisateurs d’excursions de Ruka et Kuusamo publient ici leurs disponibilités à prix réduit. Vols non compris.",
      "boardTitle": "Chambres et excursions disponibles à Ruka en ce moment",
      "boardLead": "Vous réservez la chambre auprès de l'hébergement et la sortie dans la fenêtre de réservation. Les anciennes annonces disparaissent de la liste.",
      "emptyTitle": "Aucune offre à Ruka dans la liste pour le moment",
      "emptyLead": "De nouvelles places arrivent quand les entreprises en ajoutent. En attendant, voyez les places libres dans toute la Laponie.",
      "guideTitle": "Bon à savoir avant un départ de dernière minute à Ruka",
      "guideLead": "Quand il y a des chambres libres, ce qu’elles coûtent et comment aller à Ruka depuis l’aéroport.",
      "cards": [
        [
          "Quand il y a de la place à Ruka",
          "C’est en avril et en novembre que vous trouvez le plus facilement une chambre. En avril, seulement 38 % environ des chambres d’hôtel de Kuusamo sont réservées. En février, environ 83 % le sont. Les chiffres viennent de Statistics Finland."
        ],
        [
          "À quoi comparer le prix",
          "À Kuusamo, une chambre d’hôtel coûte en moyenne 168 € la nuit en février et 127 € en avril. Comparez le prix avec celui du même mois. Les chalets ne sont pas compris dans les chiffres."
        ],
        [
          "De l’aéroport à Ruka",
          "Ruka se trouve à 27 kilomètres de l’aéroport de Kuusamo. Réservez le bus au moins 24 heures à l’avance. Si vous vous décidez plus tard, commandez un taxi ou louez une voiture."
        ]
      ],
      "faqTitle": "Questions fréquentes sur les offres à Ruka",
      "faq": [
        [
          "Le vol est-il compris dans les offres de dernière minute à Ruka ?",
          "Non. Il n’y a ici que des chambres, des chalets et des excursions. Vous réservez le vol pour Kuusamo à part."
        ],
        [
          "Pourquoi la liste est-elle parfois courte ou vide ?",
          "Nous n’affichons que les places libres en ce moment."
        ]
      ]
    },
    "it": {
      "eyebrow": "Ruka e Kuusamo",
      "title": "Offerte Ruka last minute. Camere ed escursioni",
      "h1": "Offerte Ruka last minute",
      "description": "Hotel, proprietari di baite e organizzatori di escursioni di Ruka e Kuusamo pubblicano qui camere e posti liberi a prezzo ridotto. Voli non inclusi.",
      "boardTitle": "Camere ed escursioni disponibili ora a Ruka",
      "boardLead": "La camera la prenoti con la struttura e l'escursione nella finestra di prenotazione. I vecchi annunci spariscono dalla lista.",
      "emptyTitle": "Al momento nessuna offerta di Ruka nella lista",
      "emptyLead": "I nuovi posti arrivano quando le aziende li aggiungono. Intanto veda i posti liberi in tutta la Lapponia.",
      "guideTitle": "Prima di prenotare un viaggio last minute a Ruka",
      "guideLead": "Quando ci sono camere libere, quanto costano e come arrivare a Ruka dall’aeroporto.",
      "cards": [
        [
          "Quando c’è posto a Ruka",
          "È più facile trovare una camera ad aprile e a novembre. Ad aprile è prenotato solo circa il 38% delle camere d’hotel di Kuusamo. A febbraio è prenotato circa l’83%. I dati sono di Statistics Finland."
        ],
        [
          "Con che cosa confrontare il prezzo",
          "Una camera d’hotel a Kuusamo costa in media 168 € a notte a febbraio e 127 € ad aprile. Confronti il prezzo con quello dello stesso mese. Le baite non sono comprese nei dati."
        ],
        [
          "Dall’aeroporto a Ruka",
          "Ruka dista 27 chilometri dall’aeroporto di Kuusamo. Prenoti il bus almeno 24 ore prima. Se decide più tardi, chiami un taxi o noleggi un’auto."
        ]
      ],
      "faqTitle": "Domande frequenti sulle offerte di Ruka",
      "faq": [
        [
          "Il volo è incluso nelle offerte last minute di Ruka?",
          "No. Qui ci sono solo camere, baite ed escursioni. Il volo per Kuusamo si prenota a parte."
        ],
        [
          "Perché a volte la lista è corta o vuota?",
          "Mostriamo solo i posti liberi in questo momento."
        ]
      ]
    },
    "nl": {
      "eyebrow": "Ruka en Kuusamo",
      "title": "Last minute Ruka. Aanbiedingen voor kamers en excursies",
      "h1": "Last minute Ruka",
      "description": "Hotels, verhuurders van huisjes en organisatoren van excursies in Ruka en Kuusamo plaatsen hier vrije kamers en plekken met korting. Zonder vlucht.",
      "boardTitle": "Nu beschikbare kamers en excursies in Ruka",
      "boardLead": "De kamer boek je bij de accommodatie en de excursie in het boekingsvenster. Oude advertenties verdwijnen uit de lijst.",
      "emptyTitle": "Op dit moment geen aanbiedingen uit Ruka op de lijst",
      "emptyLead": "Er komen nieuwe plekken bij als bedrijven ze toevoegen. Bekijk intussen de vrije plekken in heel Lapland.",
      "guideTitle": "Goed om te weten voor een last minute reis naar Ruka",
      "guideLead": "Wanneer er kamers vrij zijn, wat ze kosten en hoe u van het vliegveld naar Ruka komt.",
      "cards": [
        [
          "Wanneer er plek is in Ruka",
          "In april en november vindt u het makkelijkst een kamer. In april is maar ongeveer 38 % van de hotelkamers in Kuusamo geboekt. In februari is ongeveer 83 % geboekt. De cijfers komen van Statistics Finland."
        ],
        [
          "Waarmee u de prijs kunt vergelijken",
          "Een hotelkamer in Kuusamo kost gemiddeld € 168 per nacht in februari en € 127 in april. Vergelijk de prijs met die van dezelfde maand. Huisjes zitten niet in de cijfers."
        ],
        [
          "Van het vliegveld naar Ruka",
          "Ruka ligt 27 kilometer van vliegveld Kuusamo. Boek de bus minstens 24 uur van tevoren. Beslist u later, bestel dan een taxi of huur een auto."
        ]
      ],
      "faqTitle": "Veelgestelde vragen over aanbiedingen in Ruka",
      "faq": [
        [
          "Zit er een vlucht bij de last minutes naar Ruka?",
          "Nee. Hier vindt u alleen kamers, huisjes en excursies. De vlucht naar Kuusamo boekt u apart."
        ],
        [
          "Waarom is de lijst soms kort of leeg?",
          "We tonen alleen plekken die nu vrij zijn."
        ]
      ]
    },
    "pt-BR": {
      "eyebrow": "Ruka e Kuusamo",
      "title": "Ofertas de última hora em Ruka. Quartos e passeios",
      "h1": "Ofertas de última hora em Ruka",
      "description": "Hotéis, donos de cabanas e operadores de passeios de Ruka e Kuusamo publicam aqui quartos e vagas livres com desconto. Voos não incluídos.",
      "boardTitle": "Quartos e passeios disponíveis agora em Ruka",
      "boardLead": "O quarto você reserva com a hospedagem e o passeio na janela de reserva. Anúncios antigos saem da lista.",
      "emptyTitle": "No momento não há ofertas de Ruka na lista",
      "emptyLead": "Novas vagas aparecem quando as empresas as colocam aqui. Enquanto isso, veja as vagas livres em toda a Lapônia.",
      "guideTitle": "Antes de reservar uma viagem de última hora a Ruka",
      "guideLead": "Quando há quartos livres, quanto custam e como ir do aeroporto a Ruka.",
      "cards": [
        [
          "Quando há vaga em Ruka",
          "É mais fácil achar um quarto em abril e novembro. Em abril só cerca de 38 % dos quartos de hotel de Kuusamo estão reservados. Em fevereiro são cerca de 83 %. Os números são da Statistics Finland."
        ],
        [
          "Com o que comparar o preço",
          "Um quarto de hotel em Kuusamo custa em média 168 € por noite em fevereiro e 127 € em abril. Compare o preço com o do mesmo mês. As cabanas não estão incluídas nos números."
        ],
        [
          "Do aeroporto a Ruka",
          "Ruka fica a 27 quilômetros do aeroporto de Kuusamo. Reserve o ônibus pelo menos 24 horas antes. Se você decidir depois disso, chame um táxi ou alugue um carro."
        ]
      ],
      "faqTitle": "Perguntas frequentes sobre as ofertas de Ruka",
      "faq": [
        [
          "As ofertas de última hora em Ruka incluem o voo?",
          "Não. Aqui há só quartos, cabanas e passeios. O voo para Kuusamo você reserva à parte."
        ],
        [
          "Por que a lista às vezes está curta ou vazia?",
          "Mostramos só as vagas que estão livres agora."
        ]
      ]
    },
    "ja": {
      "eyebrow": "ルカとクーサモ",
      "title": "ルカの直前割引｜空室と現地ツアー",
      "h1": "ルカの直前割引",
      "description": "ルカとクーサモのホテル、コテージ、現地ツアー会社が、空室やツアーの空き枠を割引価格で掲載します。航空券は含まれません。",
      "boardTitle": "ルカで今予約できる部屋とツアー",
      "boardLead": "客室は宿泊施設で、ツアーは予約画面で予約します。古い掲載情報はリストから消えます。",
      "emptyTitle": "現在、ルカの割引は一覧にありません",
      "emptyLead": "事業者が載せると、新しい枠が加わります。それまでは、ラップランド全体の空き枠をご覧ください。",
      "guideTitle": "直前にルカへ出かける前に",
      "guideLead": "部屋が空く時期、料金、空港からルカへの行き方をまとめました。",
      "cards": [
        [
          "ルカの部屋が空きやすい時期",
          "部屋が最も見つかりやすいのは4月と11月です。4月に埋まっているのは、クーサモのホテルの部屋の約38%だけです。2月は約83%が埋まっています。数字はフィンランド統計局のものです。"
        ],
        [
          "割引価格を何と比べるか",
          "クーサモのホテルは、平均で2月が一泊€168、4月が€127です。同じ月の料金と比べてください。コテージはこの数字に含まれていません。"
        ],
        [
          "空港からルカへ",
          "クーサモ空港からルカまでは27キロです。バスは遅くとも24時間前までに予約してください。それより後に旅行を決めた場合は、タクシーを呼ぶかレンタカーを借りてください。"
        ]
      ],
      "faqTitle": "ルカの割引についてよくある質問",
      "faq": [
        [
          "ルカの直前割引に航空券は含まれますか？",
          "いいえ。ここにあるのは部屋、コテージ、ツアーだけです。クーサモへの航空券は別に予約してください。"
        ],
        [
          "一覧が短い、または空のことがあるのはなぜですか？",
          "いま空いている枠だけを表示しています。"
        ]
      ]
    },
    "ko": {
      "eyebrow": "루카와 쿠사모",
      "title": "루카 막판 특가, 빈 객실과 현지 투어",
      "h1": "루카 막판 특가",
      "description": "루카와 쿠사모의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 투어 자리를 할인가로 직접 올립니다. 항공권은 포함되지 않습니다.",
      "boardTitle": "지금 예약할 수 있는 루카의 객실과 투어",
      "boardLead": "객실은 숙소에서, 투어는 예약 창에서 예약합니다. 오래된 등록 정보는 목록에서 사라집니다.",
      "emptyTitle": "지금은 목록에 루카 특가가 없습니다",
      "emptyLead": "업체가 올리면 새 자리가 나타납니다. 그동안 라플란드 전체의 남은 자리를 보세요.",
      "guideTitle": "루카로 급히 떠나기 전에 알아 둘 점",
      "guideLead": "객실이 언제 비는지, 얼마인지, 공항에서 루카까지 어떻게 가는지 알려드립니다.",
      "cards": [
        [
          "루카에 빈 객실이 많은 시기",
          "객실을 가장 쉽게 구할 수 있는 때는 4월과 11월입니다. 4월에는 쿠사모 호텔 객실의 약 38%만 예약됩니다. 2월에는 약 83%가 예약됩니다. 수치는 핀란드 통계청 자료입니다."
        ],
        [
          "특가를 무엇과 비교할까",
          "쿠사모의 호텔 객실은 평균 2월에 1박 €168, 4월에 €127입니다. 같은 달의 가격과 비교하세요. 통나무집은 이 수치에 들어 있지 않습니다."
        ],
        [
          "공항에서 루카까지",
          "쿠사모 공항에서 루카까지는 27킬로미터입니다. 버스는 늦어도 24시간 전에 예약하세요. 그보다 늦게 여행을 정했다면 택시를 부르거나 렌터카를 빌리세요."
        ]
      ],
      "faqTitle": "루카 특가에 대해 자주 묻는 질문",
      "faq": [
        [
          "루카 막판 특가에 항공권이 포함되나요?",
          "아니요. 이곳에는 객실, 통나무집, 투어만 있습니다. 쿠사모행 항공편은 따로 예약하세요."
        ],
        [
          "목록이 짧거나 비어 있을 때가 있는 이유는 무엇인가요?",
          "지금 비어 있는 자리만 보여드립니다."
        ]
      ]
    },
    "zh-CN": {
      "eyebrow": "鲁卡与库萨莫",
      "title": "鲁卡尾单特价｜空房与当地活动",
      "h1": "鲁卡尾单特价",
      "description": "鲁卡和库萨莫的酒店、木屋和活动商家在这里直接发布空房和活动余位，价格有折扣。不含机票。",
      "boardTitle": "鲁卡目前可预订的客房与活动",
      "boardLead": "房间向住宿方预订，行程在预订窗口预订。旧信息会从列表中消失。",
      "emptyTitle": "列表中目前没有鲁卡的优惠",
      "emptyLead": "商家发布后就会出现新的余位。在此期间，请查看整个拉普兰的余位。",
      "guideTitle": "临时决定去鲁卡，出发前须知",
      "guideLead": "什么时候有空房，价格多少，以及怎样从机场到鲁卡。",
      "cards": [
        [
          "鲁卡什么时候容易有空房",
          "4月和11月最容易找到客房。4月库萨莫的酒店客房只有约38%被订。2月约83%被订。数据来自芬兰统计局。"
        ],
        [
          "优惠价该和什么比较",
          "库萨莫的酒店客房平均每晚2月168欧元，4月127欧元。请与同一个月的价格比较。木屋不包含在这些数字里。"
        ],
        [
          "从机场到鲁卡",
          "库萨莫机场距鲁卡27公里。请最晚提前24小时预订巴士。如果您决定得更晚，请叫出租车或租车。"
        ]
      ],
      "faqTitle": "关于鲁卡优惠的常见问题",
      "faq": [
        [
          "鲁卡尾单特价包含机票吗？",
          "不包含。这里只有客房、木屋和行程。飞往库萨莫的机票请另外预订。"
        ],
        [
          "为什么列表有时很短，甚至是空的？",
          "我们只显示现在还空着的余位。"
        ]
      ]
    }
  },
  "levi": {
    "fi": {
      "eyebrow": "Levi ja Kittilä",
      "title": "Levin hotelli- ja majoitustarjoukset. Vapaat huoneet",
      "h1": "Levin hotelli- ja majoitustarjoukset",
      "description": "Levin hotellit, mökinomistajat ja retkien järjestäjät ilmoittavat tänne vapaat paikkansa alennuksella. Varaat suoraan yrittäjältä. Lennot eivät kuulu mukaan.",
      "boardTitle": "Levin vapaat huoneet ja retket juuri nyt",
      "boardLead": "Huoneen varaat majoituspaikasta ja retken varausikkunassa. Vanhat ilmoitukset poistuvat listalta.",
      "emptyTitle": "Listalla ei ole nyt paikkoja Leviltä",
      "emptyLead": "Uusia paikkoja tulee, kun yritykset lisäävät niitä. Katso sillä välin koko Lapin vapaat paikat.",
      "guideTitle": "Hyvä tietää Levin tarjouksista",
      "guideLead": "Milloin huoneita on vapaana, mitä ne maksavat ja miten kentältä pääsee Leville.",
      "cards": [
        [
          "Milloin Levillä on tilaa",
          "Helpoimmin löydät huoneen marraskuussa ja huhtikuussa. Marraskuussa noin 40 prosenttia Kittilän hotellihuoneista on varattu. Joulukuussa ja helmikuussa varattuna on noin 90 prosenttia. Luvut ovat Tilastokeskuksen."
        ],
        [
          "Mihin hintaan tarjousta kannattaa verrata",
          "Hotellihuone maksaa Kittilässä keskimäärin 287 euroa yöltä joulukuussa ja 157 euroa huhtikuussa. Vertaa tarjousta saman kuukauden hintaan. Mökit eivät ole mukana luvuissa."
        ],
        [
          "Kentältä Leville",
          "Kittilän lentoasemalta on Leville 15 kilometriä. Bussi odottaa lentoja, ja kentältä saa myös taksin. Pääset siis perille, vaikka päättäisit matkasta samana päivänä."
        ]
      ],
      "faqTitle": "Usein kysyttyä Levin tarjouksista",
      "faq": [
        [
          "Kuuluuko Levin tarjouksiin lento?",
          "Ei. Täällä on vain huoneita, mökkejä ja retkiä. Lennon Kittilään varaat erikseen."
        ],
        [
          "Miksi lista on välillä lyhyt tai tyhjä?",
          "Näytämme vain paikkoja, jotka ovat nyt vapaana."
        ]
      ]
    },
    "en": {
      "eyebrow": "Levi and Kittilä",
      "title": "Last Minute Levi Deals on Hotels, Cabins and Tours",
      "h1": "Last Minute Levi Deals",
      "description": "Hotels, cabin owners and tour operators in Levi list their unsold rooms and tour places here at a reduced price. You book direct. Flights are not included.",
      "boardTitle": "Rooms and tours available in Levi right now",
      "boardLead": "You book a room with the property and a tour in the booking window. Old listings are removed.",
      "emptyTitle": "No Levi offers on the list right now",
      "emptyLead": "New places appear when companies add them. Meanwhile, see free places in all of Lapland.",
      "guideTitle": "Before you book a last minute trip to Levi",
      "guideLead": "When rooms are free, what they cost and how to get to Levi from the airport.",
      "cards": [
        [
          "When Levi has room",
          "It is easiest to find a room in November and April. In November about 40 percent of hotel rooms in Kittilä are taken. In December and February about 90 percent are. The figures are from Statistics Finland."
        ],
        [
          "What to compare the offer with",
          "A hotel room in Kittilä costs on average €287 a night in December and €157 in April. Compare the offer with the price for the same month. Cabins are not included in the figures."
        ],
        [
          "From the airport to Levi",
          "Levi is 15 km from Kittilä Airport. A bus waits for flights, and there are taxis too. You can get there even if you decide on the same day."
        ]
      ],
      "faqTitle": "Questions about Levi deals",
      "faq": [
        [
          "Do Levi deals include flights?",
          "No. There are only rooms, cabins and tours here. You book your flight to Kittilä separately."
        ],
        [
          "Why is the list sometimes short or empty?",
          "We only show places that are free now."
        ]
      ]
    },
    "sv": {
      "eyebrow": "Levi och Kittilä",
      "title": "Sista minuten-erbjudanden i Levi. Hotell och turer",
      "h1": "Sista minuten-erbjudanden i Levi",
      "description": "Hotell, stugägare och arrangörer i Levi lägger ut lediga rum och platser på turer här till nedsatt pris. Du bokar direkt hos företaget. Flyg ingår inte.",
      "boardTitle": "Lediga rum och turer i Levi just nu",
      "boardLead": "Rummet bokar du hos boendet och utflykten i bokningsfönstret. Gamla annonser försvinner från listan.",
      "emptyTitle": "Inga erbjudanden från Levi på listan just nu",
      "emptyLead": "Nya platser kommer när företagen lägger ut dem. Se lediga platser i hela Lappland under tiden.",
      "guideTitle": "Bra att veta om erbjudanden i Levi",
      "guideLead": "När det finns lediga rum, vad de kostar och hur du tar dig till Levi från flygplatsen.",
      "cards": [
        [
          "När det finns plats i Levi",
          "Lättast hittar du ett rum i november och april. I november är cirka 40 % av hotellrummen i Kittilä bokade. I december och februari är cirka 90 % bokade. Siffrorna kommer från Statistikcentralen."
        ],
        [
          "Vad du ska jämföra priset med",
          "Ett hotellrum i Kittilä kostar i genomsnitt 287 € per natt i december och 157 € i april. Jämför priset med samma månad. Stugor ingår inte i siffrorna."
        ],
        [
          "Från flygplatsen till Levi",
          "Från Kittilä flygplats är det 15 km till Levi. En buss väntar på flygen, och det finns också taxi. Du kommer alltså fram även om du bestämmer dig samma dag."
        ]
      ],
      "faqTitle": "Vanliga frågor om erbjudanden i Levi",
      "faq": [
        [
          "Ingår flyg i erbjudandena i Levi?",
          "Nej. Här finns bara rum, stugor och turer. Flyget till Kittilä bokar du separat."
        ],
        [
          "Varför är listan ibland kort eller tom?",
          "Vi visar bara platser som är lediga nu."
        ]
      ]
    },
    "de": {
      "eyebrow": "Levi und Kittilä",
      "title": "Levi Last Minute. Hotels, Hütten und Touren in Lappland",
      "h1": "Levi Last Minute",
      "description": "Hotels, Hüttenvermieter und Tourenanbieter in Levi bieten hier freie Zimmer und Plätze zum reduzierten Preis an. Sie buchen direkt beim Anbieter. Ohne Flug.",
      "boardTitle": "Freie Zimmer und Touren in Levi",
      "boardLead": "Das Zimmer buchen Sie beim Gastgeber, die Tour im Buchungsfenster. Alte Anzeigen verschwinden aus der Liste.",
      "emptyTitle": "Zurzeit keine Angebote aus Levi in der Liste",
      "emptyLead": "Neue Plätze kommen dazu, wenn Betriebe sie eintragen. Sehen Sie sich so lange die freien Plätze in ganz Lappland an.",
      "guideTitle": "Gut zu wissen über Angebote in Levi",
      "guideLead": "Wann Zimmer frei sind, was sie kosten und wie Sie vom Flughafen nach Levi kommen.",
      "cards": [
        [
          "Wann in Levi etwas frei ist",
          "Am leichtesten finden Sie im November und April ein Zimmer. Im November sind etwa 40 % der Hotelzimmer in Kittilä belegt. Im Dezember und Februar sind etwa 90 % belegt. Die Zahlen kommen von Statistik Finnland."
        ],
        [
          "Womit Sie ein Angebot vergleichen sollten",
          "Ein Hotelzimmer kostet in Kittilä im Durchschnitt 287 € pro Nacht im Dezember und 157 € im April. Vergleichen Sie den Preis mit dem Preis desselben Monats. Hütten sind in den Zahlen nicht enthalten."
        ],
        [
          "Vom Flughafen nach Levi",
          "Vom Flughafen Kittilä sind es 15 km nach Levi. Ein Bus wartet auf die Flüge, und es gibt auch Taxis. Sie kommen also ans Ziel, auch wenn Sie sich erst am selben Tag entscheiden."
        ]
      ],
      "faqTitle": "Häufige Fragen zu Angeboten in Levi",
      "faq": [
        [
          "Ist bei den Angeboten in Levi ein Flug dabei?",
          "Nein. Hier gibt es nur Zimmer, Hütten und Touren. Den Flug nach Kittilä buchen Sie separat."
        ],
        [
          "Warum ist die Liste manchmal kurz oder leer?",
          "Wir zeigen nur Plätze, die jetzt frei sind."
        ]
      ]
    },
    "es": {
      "eyebrow": "Levi y Kittilä",
      "title": "Ofertas de última hora en Levi. Hoteles y excursiones",
      "h1": "Ofertas de última hora en Levi",
      "description": "Hoteles, propietarios de cabañas y organizadores de excursiones de Levi publican aquí sus plazas libres con descuento. Reserva directa. Vuelos no incluidos.",
      "boardTitle": "Habitaciones y excursiones disponibles ahora en Levi",
      "boardLead": "La habitación se reserva con el alojamiento y la excursión en la ventana de reserva. Los anuncios antiguos desaparecen de la lista.",
      "emptyTitle": "Ahora mismo no hay ofertas de Levi en la lista",
      "emptyLead": "Aparecen plazas nuevas cuando las empresas las añaden. Mientras tanto, vea las plazas libres de toda Laponia.",
      "guideTitle": "Lo que conviene saber sobre las ofertas de Levi",
      "guideLead": "Cuándo hay habitaciones libres, cuánto cuestan y cómo llegar a Levi desde el aeropuerto.",
      "cards": [
        [
          "Cuándo hay sitio en Levi",
          "Es más fácil encontrar habitación en noviembre y abril. En noviembre está reservado cerca del 40 % de las habitaciones de hotel de Kittilä. En diciembre y febrero está reservado cerca del 90 %. Las cifras son de Statistics Finland."
        ],
        [
          "Con qué comparar el precio",
          "Una habitación de hotel en Kittilä cuesta de media 287 € por noche en diciembre y 157 € en abril. Compare el precio con el del mismo mes. Las cabañas no están incluidas en las cifras."
        ],
        [
          "Del aeropuerto a Levi",
          "Levi está a 15 km del aeropuerto de Kittilä. Un autobús espera a los vuelos, y también hay taxis. Así que puede llegar aunque se decida el mismo día."
        ]
      ],
      "faqTitle": "Preguntas frecuentes sobre las ofertas de Levi",
      "faq": [
        [
          "¿Las ofertas de Levi incluyen el vuelo?",
          "No. Aquí solo hay habitaciones, cabañas y excursiones. El vuelo a Kittilä se reserva aparte."
        ],
        [
          "¿Por qué la lista a veces es corta o está vacía?",
          "Solo mostramos plazas que están libres ahora."
        ]
      ]
    },
    "fr": {
      "eyebrow": "Levi et Kittilä",
      "title": "Levi last minute. Hôtels et excursions en Laponie",
      "h1": "Levi last minute",
      "description": "Hôtels, propriétaires de chalets et organisateurs d’excursions de Levi publient ici leurs disponibilités à prix réduit. Réservation directe. Vols non compris.",
      "boardTitle": "Chambres et excursions disponibles à Levi en ce moment",
      "boardLead": "Vous réservez la chambre auprès de l'hébergement et la sortie dans la fenêtre de réservation. Les anciennes annonces disparaissent de la liste.",
      "emptyTitle": "Aucune offre à Levi dans la liste pour le moment",
      "emptyLead": "De nouvelles places arrivent quand les entreprises en ajoutent. En attendant, voyez les places libres dans toute la Laponie.",
      "guideTitle": "Bon à savoir sur les offres à Levi",
      "guideLead": "Quand il y a des chambres libres, ce qu’elles coûtent et comment aller à Levi depuis l’aéroport.",
      "cards": [
        [
          "Quand il y a de la place à Levi",
          "C’est en novembre et en avril que vous trouvez le plus facilement une chambre. En novembre, environ 40 % des chambres d’hôtel de Kittilä sont réservées. En décembre et en février, environ 90 % le sont. Les chiffres viennent de Statistics Finland."
        ],
        [
          "À quoi comparer le prix",
          "À Kittilä, une chambre d’hôtel coûte en moyenne 287 € la nuit en décembre et 157 € en avril. Comparez le prix avec celui du même mois. Les chalets ne sont pas compris dans les chiffres."
        ],
        [
          "De l’aéroport à Levi",
          "Levi se trouve à 15 km de l’aéroport de Kittilä. Un bus attend les vols, et il y a aussi des taxis. Vous arrivez donc à destination même si vous vous décidez le jour même."
        ]
      ],
      "faqTitle": "Questions fréquentes sur les offres à Levi",
      "faq": [
        [
          "Le vol est-il compris dans les offres à Levi ?",
          "Non. Il n’y a ici que des chambres, des chalets et des excursions. Vous réservez le vol pour Kittilä à part."
        ],
        [
          "Pourquoi la liste est-elle parfois courte ou vide ?",
          "Nous n’affichons que les places libres en ce moment."
        ]
      ]
    },
    "it": {
      "eyebrow": "Levi e Kittilä",
      "title": "Offerte Levi last minute. Hotel ed escursioni",
      "h1": "Offerte Levi last minute",
      "description": "Hotel, proprietari di baite e organizzatori di escursioni di Levi pubblicano qui camere e posti liberi a prezzo ridotto. Prenotazione diretta. Voli non inclusi.",
      "boardTitle": "Camere ed escursioni disponibili ora a Levi",
      "boardLead": "La camera la prenoti con la struttura e l'escursione nella finestra di prenotazione. I vecchi annunci spariscono dalla lista.",
      "emptyTitle": "Al momento nessuna offerta di Levi nella lista",
      "emptyLead": "I nuovi posti arrivano quando le aziende li aggiungono. Intanto veda i posti liberi in tutta la Lapponia.",
      "guideTitle": "Che cosa sapere sulle offerte di Levi",
      "guideLead": "Quando ci sono camere libere, quanto costano e come arrivare a Levi dall’aeroporto.",
      "cards": [
        [
          "Quando c’è posto a Levi",
          "È più facile trovare una camera a novembre e ad aprile. A novembre è prenotato circa il 40% delle camere d’hotel di Kittilä. A dicembre e a febbraio è prenotato circa il 90%. I dati sono di Statistics Finland."
        ],
        [
          "Con che cosa confrontare il prezzo",
          "Una camera d’hotel a Kittilä costa in media 287 € a notte a dicembre e 157 € ad aprile. Confronti il prezzo con quello dello stesso mese. Le baite non sono comprese nei dati."
        ],
        [
          "Dall’aeroporto a Levi",
          "Levi è a 15 km dall’aeroporto di Kittilä. Un autobus aspetta i voli, e ci sono anche i taxi. Quindi arriva a destinazione anche se decide il giorno stesso."
        ]
      ],
      "faqTitle": "Domande frequenti sulle offerte di Levi",
      "faq": [
        [
          "Il volo è incluso nelle offerte di Levi?",
          "No. Qui ci sono solo camere, baite ed escursioni. Il volo per Kittilä si prenota a parte."
        ],
        [
          "Perché a volte la lista è corta o vuota?",
          "Mostriamo solo i posti liberi in questo momento."
        ]
      ]
    },
    "nl": {
      "eyebrow": "Levi en Kittilä",
      "title": "Last minute Levi. Hotels, huisjes en excursies in Lapland",
      "h1": "Last minute Levi",
      "description": "Hotels, verhuurders van huisjes en organisatoren van excursies in Levi plaatsen hier vrije kamers en plekken met korting. U boekt rechtstreeks. Zonder vlucht.",
      "boardTitle": "Nu beschikbare kamers en excursies in Levi",
      "boardLead": "De kamer boek je bij de accommodatie en de excursie in het boekingsvenster. Oude advertenties verdwijnen uit de lijst.",
      "emptyTitle": "Op dit moment geen aanbiedingen uit Levi op de lijst",
      "emptyLead": "Er komen nieuwe plekken bij als bedrijven ze toevoegen. Bekijk intussen de vrije plekken in heel Lapland.",
      "guideTitle": "Goed om te weten over aanbiedingen in Levi",
      "guideLead": "Wanneer er kamers vrij zijn, wat ze kosten en hoe u van het vliegveld naar Levi komt.",
      "cards": [
        [
          "Wanneer er plek is in Levi",
          "In november en april vindt u het makkelijkst een kamer. In november is ongeveer 40 % van de hotelkamers in Kittilä geboekt. In december en februari is ongeveer 90 % geboekt. De cijfers komen van Statistics Finland."
        ],
        [
          "Waarmee u de prijs kunt vergelijken",
          "Een hotelkamer in Kittilä kost gemiddeld € 287 per nacht in december en € 157 in april. Vergelijk de prijs met die van dezelfde maand. Huisjes zitten niet in de cijfers."
        ],
        [
          "Van het vliegveld naar Levi",
          "Levi ligt 15 km van vliegveld Kittilä. Er wacht een bus op de vluchten, en er zijn ook taxi’s. U komt er dus ook als u op dezelfde dag beslist."
        ]
      ],
      "faqTitle": "Veelgestelde vragen over aanbiedingen in Levi",
      "faq": [
        [
          "Zit er een vlucht bij de aanbiedingen in Levi?",
          "Nee. Hier vindt u alleen kamers, huisjes en excursies. De vlucht naar Kittilä boekt u apart."
        ],
        [
          "Waarom is de lijst soms kort of leeg?",
          "We tonen alleen plekken die nu vrij zijn."
        ]
      ]
    },
    "pt-BR": {
      "eyebrow": "Levi e Kittilä",
      "title": "Ofertas de última hora em Levi. Hotéis e passeios",
      "h1": "Ofertas de última hora em Levi",
      "description": "Hotéis, donos de cabanas e operadores de passeios de Levi publicam aqui quartos e vagas livres com desconto. Você reserva direto. Voos não incluídos.",
      "boardTitle": "Quartos e passeios disponíveis agora em Levi",
      "boardLead": "O quarto você reserva com a hospedagem e o passeio na janela de reserva. Anúncios antigos saem da lista.",
      "emptyTitle": "No momento não há ofertas de Levi na lista",
      "emptyLead": "Novas vagas aparecem quando as empresas as colocam aqui. Enquanto isso, veja as vagas livres em toda a Lapônia.",
      "guideTitle": "O que saber sobre as ofertas de Levi",
      "guideLead": "Quando há quartos livres, quanto custam e como ir do aeroporto a Levi.",
      "cards": [
        [
          "Quando há vaga em Levi",
          "É mais fácil achar um quarto em novembro e abril. Em novembro cerca de 40 % dos quartos de hotel de Kittilä estão reservados. Em dezembro e fevereiro são cerca de 90 %. Os números são da Statistics Finland."
        ],
        [
          "Com o que comparar o preço",
          "Um quarto de hotel em Kittilä custa em média 287 € por noite em dezembro e 157 € em abril. Compare o preço com o do mesmo mês. As cabanas não estão incluídas nos números."
        ],
        [
          "Do aeroporto a Levi",
          "Levi fica a 15 km do aeroporto de Kittilä. Um ônibus espera os voos, e também há táxis. Então você chega lá mesmo que decida no mesmo dia."
        ]
      ],
      "faqTitle": "Perguntas frequentes sobre as ofertas de Levi",
      "faq": [
        [
          "As ofertas de Levi incluem o voo?",
          "Não. Aqui há só quartos, cabanas e passeios. O voo para Kittilä você reserva à parte."
        ],
        [
          "Por que a lista às vezes está curta ou vazia?",
          "Mostramos só as vagas que estão livres agora."
        ]
      ]
    },
    "ja": {
      "eyebrow": "レヴィとキッティラ",
      "title": "レヴィの直前割引｜ホテルの空室と現地ツアー",
      "h1": "レヴィの直前割引",
      "description": "レヴィのホテル、コテージ、現地ツアー会社が、空室やツアーの空き枠を割引価格で掲載します。予約は事業者に直接行います。航空券は含まれません。",
      "boardTitle": "レヴィで今予約できる部屋とツアー",
      "boardLead": "客室は宿泊施設で、ツアーは予約画面で予約します。古い掲載情報はリストから消えます。",
      "emptyTitle": "現在、レヴィの割引は一覧にありません",
      "emptyLead": "事業者が載せると、新しい枠が加わります。それまでは、ラップランド全体の空き枠をご覧ください。",
      "guideTitle": "レヴィの割引について知っておきたいこと",
      "guideLead": "部屋が空く時期、料金、空港からレヴィへの行き方をまとめました。",
      "cards": [
        [
          "レヴィの部屋が空きやすい時期",
          "部屋が最も見つかりやすいのは11月と4月です。11月に埋まっているのは、キッティラのホテルの部屋の約40%です。12月と2月は約90%が埋まっています。数字はフィンランド統計局のものです。"
        ],
        [
          "割引価格を何と比べるか",
          "キッティラのホテルは、平均で12月が一泊€287、4月が€157です。同じ月の料金と比べてください。コテージはこの数字に含まれていません。"
        ],
        [
          "空港からレヴィへ",
          "キッティラ空港からレヴィまでは15kmです。バスが航空便の到着を待っていて、タクシーもあります。当日に旅行を決めても、現地まで行けます。"
        ]
      ],
      "faqTitle": "レヴィの割引についてよくある質問",
      "faq": [
        [
          "レヴィの割引に航空券は含まれますか？",
          "いいえ。ここにあるのは部屋、コテージ、ツアーだけです。キッティラへの航空券は別に予約してください。"
        ],
        [
          "一覧が短い、または空のことがあるのはなぜですか？",
          "いま空いている枠だけを表示しています。"
        ]
      ]
    },
    "ko": {
      "eyebrow": "레비와 키틸래",
      "title": "레비 막판 특가, 호텔 빈 객실과 현지 투어",
      "h1": "레비 막판 특가",
      "description": "레비의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 투어 자리를 할인가로 올립니다. 예약은 업체에 직접 합니다. 항공권은 포함되지 않습니다.",
      "boardTitle": "지금 예약할 수 있는 레비의 객실과 투어",
      "boardLead": "객실은 숙소에서, 투어는 예약 창에서 예약합니다. 오래된 등록 정보는 목록에서 사라집니다.",
      "emptyTitle": "지금은 목록에 레비 특가가 없습니다",
      "emptyLead": "업체가 올리면 새 자리가 나타납니다. 그동안 라플란드 전체의 남은 자리를 보세요.",
      "guideTitle": "레비 특가에 대해 알아 둘 점",
      "guideLead": "객실이 언제 비는지, 얼마인지, 공항에서 레비까지 어떻게 가는지 알려드립니다.",
      "cards": [
        [
          "레비에 빈 객실이 많은 시기",
          "객실을 가장 쉽게 구할 수 있는 때는 11월과 4월입니다. 11월에는 키틸래 호텔 객실의 약 40%가 예약됩니다. 12월과 2월에는 약 90%가 예약됩니다. 수치는 핀란드 통계청 자료입니다."
        ],
        [
          "특가를 무엇과 비교할까",
          "키틸래의 호텔 객실은 평균 12월에 1박 €287, 4월에 €157입니다. 같은 달의 가격과 비교하세요. 통나무집은 이 수치에 들어 있지 않습니다."
        ],
        [
          "공항에서 레비까지",
          "레비는 키틸래 공항에서 15km 떨어져 있습니다. 버스가 항공편 도착을 기다리고 택시도 있습니다. 그래서 당일에 여행을 정해도 갈 수 있습니다."
        ]
      ],
      "faqTitle": "레비 특가에 대해 자주 묻는 질문",
      "faq": [
        [
          "레비 특가에 항공권이 포함되나요?",
          "아니요. 이곳에는 객실, 통나무집, 투어만 있습니다. 키틸래행 항공편은 따로 예약하세요."
        ],
        [
          "목록이 짧거나 비어 있을 때가 있는 이유는 무엇인가요?",
          "지금 비어 있는 자리만 보여드립니다."
        ]
      ]
    },
    "zh-CN": {
      "eyebrow": "莱维与基蒂莱",
      "title": "莱维尾单特价｜酒店空房与当地活动",
      "h1": "莱维尾单特价",
      "description": "莱维的酒店、木屋和活动商家在这里直接发布空房和活动余位，价格有折扣。您直接向商家预订，不含机票。",
      "boardTitle": "莱维目前可预订的客房与活动",
      "boardLead": "房间向住宿方预订，行程在预订窗口预订。旧信息会从列表中消失。",
      "emptyTitle": "列表中目前没有莱维的优惠",
      "emptyLead": "商家发布后就会出现新的余位。在此期间，请查看整个拉普兰的余位。",
      "guideTitle": "关于莱维优惠，您需要知道的",
      "guideLead": "什么时候有空房，价格多少，以及怎样从机场到莱维。",
      "cards": [
        [
          "莱维什么时候容易有空房",
          "11月和4月最容易找到客房。11月基蒂莱的酒店客房约40%被订。12月和2月约90%被订。数据来自芬兰统计局。"
        ],
        [
          "优惠价该和什么比较",
          "基蒂莱的酒店客房平均每晚12月287欧元，4月157欧元。请与同一个月的价格比较。木屋不包含在这些数字里。"
        ],
        [
          "从机场到莱维",
          "莱维距基蒂莱机场15公里。巴士会等候航班，机场也有出租车。所以即使当天才决定，您也能到达。"
        ]
      ],
      "faqTitle": "关于莱维优惠的常见问题",
      "faq": [
        [
          "莱维的优惠包含机票吗？",
          "不包含。这里只有客房、木屋和行程。飞往基蒂莱的机票请另外预订。"
        ],
        [
          "为什么列表有时很短，甚至是空的？",
          "我们只显示现在还空着的余位。"
        ]
      ]
    }
  }
};
