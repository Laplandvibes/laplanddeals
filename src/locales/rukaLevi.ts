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
      "boardLead": "Huoneen tai mökin varaat suoraan majoituspaikasta ja retken varausikkunassa. Päättynyt tarjous poistuu listalta.",
      "emptyTitle": "Listalla ei ole nyt paikkoja Rukalta",
      "emptyLead": "Uudet paikat tulevat listalle, kun yrittäjät ilmoittavat niistä. Katso sillä aikaa koko Lapin vapaat paikat.",
      "guideTitle": "Hyvä tietää ennen äkkilähtöä Rukalle",
      "guideLead": "Milloin huoneita jää vapaaksi, mitä ne tavallisesti maksavat ja miten kentältä pääsee rinteille.",
      "cards": [
        [
          "Milloin Rukalla on tilaa",
          "Helmikuussa Kuusamon hotellihuoneista on käytössä noin 83 prosenttia, huhtikuussa enää noin 38. Talvella huoneen löytää lyhyellä varoitusajalla helpoimmin huhtikuussa ja marraskuussa. Luvut ovat Tilastokeskuksen."
        ],
        [
          "Mihin hintaan tarjousta kannattaa verrata",
          "Kuusamossa hotellihuone maksaa keskimäärin 168 euroa yöltä helmikuussa ja 127 euroa huhtikuussa. Vertaa tarjousta myös samaan kuukauteen, älä vain yliviivattuun hintaan. Mökit eivät ole mukana Tilastokeskuksen luvuissa."
        ],
        [
          "Kentältä Rukalle",
          "Kuusamon lentoasemalta on rinteille noin 25 kilometriä. Lentokenttäbussi pitää varata viimeistään 24 tuntia ennen matkaa. Jos päätät matkasta sitä myöhemmin, varaa taksi tai vuokra-auto ennen lentoa."
        ]
      ],
      "faqTitle": "Usein kysyttyä Rukan tarjouksista",
      "faq": [
        [
          "Kuuluuko Rukan äkkilähtöön lento?",
          "Ei kuulu. Täällä ovat vain Rukan ja Kuusamon yrittäjien vapaat huoneet, mökit ja retkipaikat. Lennon Kuusamoon varaat erikseen."
        ],
        [
          "Miksi lista on välillä lyhyt tai tyhjä?",
          "Listalla on vain paikkoja, jotka yrittäjä on itse ilmoittanut vapaiksi. Emme täytä listaa vanhoilla tarjouksilla."
        ]
      ]
    },
    "en": {
      "eyebrow": "Ruka and Kuusamo",
      "title": "Last Minute Ruka Deals on Rooms, Cabins and Tours",
      "h1": "Last Minute Ruka Deals",
      "description": "Hotels, cabin owners and tour operators in Ruka and Kuusamo list their unsold rooms and tour places here at a reduced price. Flights are not included.",
      "boardTitle": "Rooms and tours available in Ruka right now",
      "boardLead": "You book a room or cabin directly with the property and a tour in the booking window. Offers leave the list when they end.",
      "emptyTitle": "No Ruka offers on the list right now",
      "emptyLead": "New places appear when local companies post them. Meanwhile, see what is available across Lapland.",
      "guideTitle": "Before you book a last minute trip to Ruka",
      "guideLead": "When rooms stay empty, what they usually cost and how to get from the airport to the slopes.",
      "cards": [
        [
          "When Ruka has room",
          "In February about 83 percent of hotel rooms in Kuusamo are taken, in April only about 38 percent. April and November are the best winter months to find a room at short notice. The figures come from Statistics Finland."
        ],
        [
          "What to compare the offer with",
          "A hotel room in Kuusamo costs 168 euros a night on average in February and 127 euros in April. Compare the offer with the usual price for that month, not only with the struck-through price. Cabins are not part of these statistics."
        ],
        [
          "From the airport to Ruka",
          "Kuusamo Airport is about 25 kilometres from the slopes. The airport bus must be booked at least 24 hours before the trip. If you decide later than that, book a taxi or a rental car before you fly."
        ]
      ],
      "faqTitle": "Questions about Ruka deals",
      "faq": [
        [
          "Do Ruka deals include flights?",
          "No. You will only find rooms, cabins and tour places from companies in Ruka and Kuusamo. Flights to Kuusamo are booked separately."
        ],
        [
          "Why is the list sometimes short or empty?",
          "It only shows places that a company has marked as available. We do not fill the list with old offers."
        ]
      ]
    },
    "sv": {
      "eyebrow": "Ruka och Kuusamo",
      "title": "Sista minuten-erbjudanden i Ruka. Rum och turer",
      "h1": "Sista minuten-erbjudanden i Ruka",
      "description": "Hotell, stugägare och arrangörer i Ruka och Kuusamo lägger ut lediga rum och platser på turer här till nedsatt pris. Flyg ingår inte.",
      "boardTitle": "Lediga rum och turer i Ruka just nu",
      "boardLead": "Rummet eller stugan bokar du direkt hos boendet och turen i bokningsfönstret. Erbjudanden försvinner från listan när de går ut.",
      "emptyTitle": "Inga erbjudanden från Ruka på listan just nu",
      "emptyLead": "Nya platser läggs ut när företagen anmäler dem. Titta så länge på lediga platser i hela Lappland.",
      "guideTitle": "Bra att veta före en resa till Ruka i sista minuten",
      "guideLead": "När rum står lediga, vad de brukar kosta och hur du tar dig från flygplatsen till backarna.",
      "cards": [
        [
          "När det finns plats i Ruka",
          "I februari är omkring 83 procent av hotellrummen i Kuusamo upptagna, i april bara omkring 38 procent. På vintern är det lättast att hitta ett rum med kort varsel i april och november. Siffrorna kommer från Statistikcentralen i Finland."
        ],
        [
          "Vad du ska jämföra priset med",
          "Ett hotellrum i Kuusamo kostar i snitt 168 euro per natt i februari och 127 euro i april. Jämför erbjudandet också med vad rum brukar kosta samma månad, inte bara med det överstrukna priset. Stugor ingår inte i statistiken."
        ],
        [
          "Från flygplatsen till Ruka",
          "Från Kuusamo flygplats är det omkring 25 kilometer till backarna. Flygbussen måste bokas senast 24 timmar före resan. Bestämmer du dig senare än så bokar du taxi eller hyrbil före flyget."
        ]
      ],
      "faqTitle": "Vanliga frågor om erbjudanden i Ruka",
      "faq": [
        [
          "Ingår flyg i sista minuten-erbjudanden till Ruka?",
          "Nej. Här finns bara lediga rum, stugor och platser på turer hos företag i Ruka och Kuusamo. Flyget till Kuusamo bokar du separat."
        ],
        [
          "Varför är listan ibland kort eller tom?",
          "Listan visar bara platser som ett företag självt har anmält som lediga. Vi fyller inte på med gamla erbjudanden."
        ]
      ]
    },
    "de": {
      "eyebrow": "Ruka und Kuusamo",
      "title": "Ruka Last Minute. Hotels, Hütten und Touren mit Rabatt",
      "h1": "Ruka Last Minute",
      "description": "Hotels, Hüttenvermieter und Tourenanbieter in Ruka und Kuusamo bieten hier freie Zimmer und Plätze zum reduzierten Preis an. Flüge sind nicht enthalten.",
      "boardTitle": "Freie Zimmer und Touren in Ruka",
      "boardLead": "Zimmer und Hütten buchen Sie direkt bei der Unterkunft, Touren im Buchungsfenster. Abgelaufene Angebote verschwinden aus der Liste.",
      "emptyTitle": "Zurzeit keine Angebote aus Ruka in der Liste",
      "emptyLead": "Neue Angebote erscheinen, sobald Betriebe sie melden. Sehen Sie sich solange die freien Plätze in ganz Lappland an.",
      "guideTitle": "Gut zu wissen vor einer Last-Minute-Reise nach Ruka",
      "guideLead": "Wann Zimmer frei bleiben, was sie üblicherweise kosten und wie Sie vom Flughafen an die Pisten kommen.",
      "cards": [
        [
          "Wann in Ruka etwas frei ist",
          "Im Februar sind rund 83 Prozent der Hotelzimmer in Kuusamo belegt, im April nur noch rund 38 Prozent. Im Winter finden Sie kurzfristig am leichtesten im April und im November ein Zimmer. Die Zahlen stammen vom finnischen Statistikamt."
        ],
        [
          "Womit Sie ein Angebot vergleichen sollten",
          "Ein Hotelzimmer in Kuusamo kostet im Februar durchschnittlich 168 Euro pro Nacht und im April 127 Euro. Vergleichen Sie das Angebot auch mit dem üblichen Preis des Monats, nicht nur mit dem durchgestrichenen Preis. Hütten sind in dieser Statistik nicht enthalten."
        ],
        [
          "Vom Flughafen nach Ruka",
          "Vom Flughafen Kuusamo sind es rund 25 Kilometer bis zu den Pisten. Der Flughafenbus muss spätestens 24 Stunden vor der Fahrt gebucht werden. Wenn Sie sich später entscheiden, reservieren Sie vor dem Flug ein Taxi oder einen Mietwagen."
        ]
      ],
      "faqTitle": "Häufige Fragen zu Angeboten in Ruka",
      "faq": [
        [
          "Ist bei Ruka Last Minute ein Flug dabei?",
          "Nein. Hier finden Sie nur freie Zimmer, Hütten und Tourenplätze von Betrieben in Ruka und Kuusamo. Den Flug nach Kuusamo buchen Sie separat."
        ],
        [
          "Warum ist die Liste manchmal kurz oder leer?",
          "Die Liste zeigt nur Plätze, die ein Betrieb selbst als frei gemeldet hat. Wir füllen sie nicht mit alten Angeboten auf."
        ]
      ]
    },
    "es": {
      "eyebrow": "Ruka y Kuusamo",
      "title": "Ofertas de última hora en Ruka. Alojamiento y tours",
      "h1": "Ofertas de última hora en Ruka",
      "description": "Hoteles, propietarios de cabañas y organizadores de excursiones de Ruka y Kuusamo publican aquí sus plazas libres con descuento. Vuelos no incluidos.",
      "boardTitle": "Habitaciones y excursiones disponibles ahora en Ruka",
      "boardLead": "La habitación o la cabaña se reserva directamente con el alojamiento, y la excursión, en la ventana de reserva. Las ofertas terminadas desaparecen de la lista.",
      "emptyTitle": "Ahora mismo no hay ofertas de Ruka en la lista",
      "emptyLead": "Aparecerán plazas nuevas cuando las empresas las publiquen. Mientras tanto, vea lo que hay disponible en toda Laponia.",
      "guideTitle": "Antes de reservar un viaje de última hora a Ruka",
      "guideLead": "Cuándo quedan habitaciones, cuánto suelen costar y cómo ir del aeropuerto a las pistas.",
      "cards": [
        [
          "Cuándo hay sitio en Ruka",
          "En febrero están ocupadas cerca del 83 por ciento de las habitaciones de hotel de Kuusamo, y en abril, solo cerca del 38. En invierno, los meses en que es más fácil encontrar habitación con poca antelación son abril y noviembre. Los datos son del instituto de estadística de Finlandia."
        ],
        [
          "Con qué comparar el precio",
          "Una habitación de hotel en Kuusamo cuesta de media 168 euros por noche en febrero y 127 euros en abril. Compare la oferta también con el precio habitual de ese mes, no solo con el precio tachado. Las cabañas no entran en esta estadística."
        ],
        [
          "Del aeropuerto a Ruka",
          "El aeropuerto de Kuusamo está a unos 25 kilómetros de las pistas. El autobús del aeropuerto hay que reservarlo como mínimo 24 horas antes del viaje. Si se decide más tarde, reserve un taxi o un coche de alquiler antes de volar."
        ]
      ],
      "faqTitle": "Preguntas frecuentes sobre las ofertas de Ruka",
      "faq": [
        [
          "¿Las ofertas de última hora en Ruka incluyen el vuelo?",
          "No. Aquí solo hay habitaciones, cabañas y plazas en excursiones de empresas de Ruka y Kuusamo. El vuelo a Kuusamo se reserva aparte."
        ],
        [
          "¿Por qué la lista a veces es corta o está vacía?",
          "Solo muestra plazas que una empresa ha indicado como disponibles. No rellenamos la lista con ofertas antiguas."
        ]
      ]
    },
    "fr": {
      "eyebrow": "Ruka et Kuusamo",
      "title": "Ruka last minute. Chambres et excursions en promotion",
      "h1": "Ruka last minute",
      "description": "Hôtels, propriétaires de chalets et organisateurs d’excursions de Ruka et Kuusamo publient ici leurs disponibilités à prix réduit. Vols non compris.",
      "boardTitle": "Chambres et excursions disponibles à Ruka en ce moment",
      "boardLead": "Vous réservez la chambre ou le chalet directement auprès de l’hébergement, et l’excursion dans la fenêtre de réservation. Les offres terminées disparaissent de la liste.",
      "emptyTitle": "Aucune offre à Ruka dans la liste pour le moment",
      "emptyLead": "De nouvelles disponibilités apparaissent dès que les entreprises les publient. En attendant, consultez celles de toute la Laponie.",
      "guideTitle": "Bon à savoir avant un départ de dernière minute à Ruka",
      "guideLead": "Quand il reste des chambres, combien elles coûtent d’habitude et comment aller de l’aéroport aux pistes.",
      "cards": [
        [
          "Quand il y a de la place à Ruka",
          "En février, environ 83 pour cent des chambres d’hôtel de Kuusamo sont occupées, contre environ 38 pour cent en avril. En hiver, c’est en avril et en novembre qu’on trouve le plus facilement une chambre au dernier moment. Les chiffres viennent de l’institut finlandais de statistique."
        ],
        [
          "À quoi comparer le prix",
          "Une chambre d’hôtel à Kuusamo coûte en moyenne 168 euros la nuit en février et 127 euros en avril. Comparez aussi l’offre au prix habituel du mois, pas seulement au prix barré. Les chalets ne sont pas compris dans ces statistiques."
        ],
        [
          "De l’aéroport à Ruka",
          "L’aéroport de Kuusamo se trouve à environ 25 kilomètres des pistes. La navette doit être réservée au moins 24 heures avant le trajet. Si vous vous décidez plus tard, réservez un taxi ou une voiture de location avant de prendre l’avion."
        ]
      ],
      "faqTitle": "Questions fréquentes sur les offres à Ruka",
      "faq": [
        [
          "Le vol est-il compris dans les offres de dernière minute à Ruka ?",
          "Non. Vous trouverez ici uniquement des chambres, des chalets et des places d’excursion proposés par des entreprises de Ruka et Kuusamo. Le vol pour Kuusamo se réserve à part."
        ],
        [
          "Pourquoi la liste est-elle parfois courte ou vide ?",
          "Elle ne montre que les places qu’une entreprise a elle-même déclarées disponibles. Nous ne la remplissons pas avec d’anciennes offres."
        ]
      ]
    },
    "it": {
      "eyebrow": "Ruka e Kuusamo",
      "title": "Offerte Ruka last minute. Camere ed escursioni",
      "h1": "Offerte Ruka last minute",
      "description": "Hotel, proprietari di baite e organizzatori di escursioni di Ruka e Kuusamo pubblicano qui camere e posti liberi a prezzo ridotto. Voli non inclusi.",
      "boardTitle": "Camere ed escursioni disponibili ora a Ruka",
      "boardLead": "La camera o la baita si prenota direttamente con la struttura, l’escursione nella finestra di prenotazione. Le offerte scadute spariscono dalla lista.",
      "emptyTitle": "Al momento nessuna offerta di Ruka nella lista",
      "emptyLead": "I nuovi posti compaiono quando le aziende li pubblicano. Nel frattempo guardi che cosa c’è disponibile in tutta la Lapponia.",
      "guideTitle": "Prima di prenotare un viaggio last minute a Ruka",
      "guideLead": "Quando restano camere libere, quanto costano di solito e come arrivare dall’aeroporto alle piste.",
      "cards": [
        [
          "Quando c’è posto a Ruka",
          "A febbraio è occupato circa l’83 per cento delle camere d’hotel di Kuusamo, ad aprile solo circa il 38. In inverno i mesi in cui è più facile trovare una camera all’ultimo momento sono aprile e novembre. I dati sono dell’istituto di statistica finlandese."
        ],
        [
          "Con che cosa confrontare il prezzo",
          "Una camera d’hotel a Kuusamo costa in media 168 euro a notte a febbraio e 127 euro ad aprile. Confronti l’offerta anche con il prezzo abituale di quel mese, non solo con il prezzo barrato. Le baite non rientrano in queste statistiche."
        ],
        [
          "Dall’aeroporto a Ruka",
          "L’aeroporto di Kuusamo dista circa 25 chilometri dalle piste. Il bus dell’aeroporto va prenotato almeno 24 ore prima del viaggio. Se decide più tardi, prenoti un taxi o un’auto a noleggio prima del volo."
        ]
      ],
      "faqTitle": "Domande frequenti sulle offerte di Ruka",
      "faq": [
        [
          "Il volo è incluso nelle offerte last minute di Ruka?",
          "No. Qui trova solo camere, baite e posti in escursione di aziende di Ruka e Kuusamo. Il volo per Kuusamo si prenota a parte."
        ],
        [
          "Perché a volte la lista è corta o vuota?",
          "Mostra solo i posti che un’azienda ha segnalato come disponibili. Non riempiamo la lista con vecchie offerte."
        ]
      ]
    },
    "nl": {
      "eyebrow": "Ruka en Kuusamo",
      "title": "Last minute Ruka. Aanbiedingen voor kamers en excursies",
      "h1": "Last minute Ruka",
      "description": "Hotels, verhuurders van huisjes en organisatoren van excursies in Ruka en Kuusamo plaatsen hier vrije kamers en plekken met korting. Zonder vlucht.",
      "boardTitle": "Nu beschikbare kamers en excursies in Ruka",
      "boardLead": "Een kamer of huisje boekt u rechtstreeks bij de accommodatie en een excursie in het boekingsvenster. Verlopen aanbiedingen verdwijnen van de lijst.",
      "emptyTitle": "Op dit moment geen aanbiedingen uit Ruka op de lijst",
      "emptyLead": "Nieuwe plekken verschijnen zodra bedrijven ze doorgeven. Bekijk intussen wat er in heel Lapland beschikbaar is.",
      "guideTitle": "Goed om te weten voor een last minute reis naar Ruka",
      "guideLead": "Wanneer er kamers vrij blijven, wat ze normaal kosten en hoe u van het vliegveld bij de pistes komt.",
      "cards": [
        [
          "Wanneer er plek is in Ruka",
          "In februari is ongeveer 83 procent van de hotelkamers in Kuusamo bezet, in april nog maar ongeveer 38 procent. In de winter vindt u op korte termijn het makkelijkst een kamer in april en november. De cijfers komen van het Finse bureau voor de statistiek."
        ],
        [
          "Waarmee u de prijs kunt vergelijken",
          "Een hotelkamer in Kuusamo kost in februari gemiddeld 168 euro per nacht en in april 127 euro. Vergelijk de aanbieding ook met de gewone prijs in die maand, niet alleen met de doorgestreepte prijs. Huisjes zitten niet in deze statistiek."
        ],
        [
          "Van het vliegveld naar Ruka",
          "Vliegveld Kuusamo ligt ongeveer 25 kilometer van de pistes. De luchthavenbus moet u minstens 24 uur voor de rit boeken. Beslist u later, reserveer dan vóór uw vlucht een taxi of huurauto."
        ]
      ],
      "faqTitle": "Veelgestelde vragen over aanbiedingen in Ruka",
      "faq": [
        [
          "Zit er een vlucht bij de last minutes naar Ruka?",
          "Nee. U vindt hier alleen vrije kamers, huisjes en plekken op excursies van bedrijven in Ruka en Kuusamo. De vlucht naar Kuusamo boekt u apart."
        ],
        [
          "Waarom is de lijst soms kort of leeg?",
          "De lijst toont alleen plekken die een bedrijf zelf als beschikbaar heeft doorgegeven. We vullen hem niet aan met oude aanbiedingen."
        ]
      ]
    },
    "pt-BR": {
      "eyebrow": "Ruka e Kuusamo",
      "title": "Ofertas de última hora em Ruka. Quartos e passeios",
      "h1": "Ofertas de última hora em Ruka",
      "description": "Hotéis, donos de cabanas e operadores de passeios de Ruka e Kuusamo publicam aqui quartos e vagas livres com desconto. Voos não incluídos.",
      "boardTitle": "Quartos e passeios disponíveis agora em Ruka",
      "boardLead": "O quarto ou a cabana você reserva direto com a hospedagem, e o passeio, na janela de reserva. Ofertas encerradas saem da lista.",
      "emptyTitle": "No momento não há ofertas de Ruka na lista",
      "emptyLead": "Novas vagas aparecem quando as empresas as publicam. Enquanto isso, veja o que está disponível em toda a Lapônia.",
      "guideTitle": "Antes de reservar uma viagem de última hora a Ruka",
      "guideLead": "Quando sobram quartos, quanto costumam custar e como ir do aeroporto até as pistas.",
      "cards": [
        [
          "Quando há vaga em Ruka",
          "Em fevereiro, cerca de 83 por cento dos quartos de hotel de Kuusamo estão ocupados, e em abril, só cerca de 38 por cento. No inverno, os meses em que é mais fácil achar um quarto em cima da hora são abril e novembro. Os números são do instituto de estatística da Finlândia."
        ],
        [
          "Com o que comparar o preço",
          "Um quarto de hotel em Kuusamo custa em média 168 euros por noite em fevereiro e 127 euros em abril. Compare a oferta também com o preço normal daquele mês, não só com o preço riscado. As cabanas não entram nessas estatísticas."
        ],
        [
          "Do aeroporto a Ruka",
          "O aeroporto de Kuusamo fica a cerca de 25 quilômetros das pistas. O ônibus do aeroporto precisa ser reservado pelo menos 24 horas antes da viagem. Se você decidir depois disso, reserve um táxi ou um carro alugado antes do voo."
        ]
      ],
      "faqTitle": "Perguntas frequentes sobre as ofertas de Ruka",
      "faq": [
        [
          "As ofertas de última hora em Ruka incluem o voo?",
          "Não. Aqui você encontra apenas quartos, cabanas e vagas em passeios de empresas de Ruka e Kuusamo. O voo para Kuusamo é reservado à parte."
        ],
        [
          "Por que a lista às vezes está curta ou vazia?",
          "Ela mostra apenas vagas que uma empresa informou como disponíveis. Não preenchemos a lista com ofertas antigas."
        ]
      ]
    },
    "ja": {
      "eyebrow": "ルカとクーサモ",
      "title": "ルカの直前割引｜空室と現地ツアー",
      "h1": "ルカの直前割引",
      "description": "ルカとクーサモのホテル、コテージ、現地ツアー会社が、空室やツアーの空き枠を割引価格で掲載します。航空券は含まれません。",
      "boardTitle": "ルカで今予約できる部屋とツアー",
      "boardLead": "部屋やコテージは宿泊施設に直接、ツアーは予約ウィンドウから予約します。終了した割引は一覧から消えます。",
      "emptyTitle": "現在、ルカの割引は一覧にありません",
      "emptyLead": "事業者が空きを掲載すると、ここに表示されます。それまでの間は、ラップランド全体の空き状況をご覧ください。",
      "guideTitle": "直前にルカへ出かける前に",
      "guideLead": "部屋が空きやすい時期、ふだんの料金、空港からゲレンデまでの行き方を紹介します。",
      "cards": [
        [
          "ルカの部屋が空きやすい時期",
          "クーサモのホテル客室は、2月は約83％が埋まりますが、4月は約38％にとどまります。冬の間に直前でも部屋を見つけやすいのは、4月と11月です。数字はフィンランド統計局によるものです。"
        ],
        [
          "割引価格を何と比べるか",
          "クーサモのホテルの平均料金は、2月が1泊168ユーロ、4月が127ユーロです。取り消し線の付いた元の価格だけでなく、同じ月のふだんの料金とも比べてください。コテージはこの統計に含まれていません。"
        ],
        [
          "空港からルカへ",
          "クーサモ空港からゲレンデまでは約25キロです。空港バスは、乗車の24時間前までに予約が必要です。それより後に旅行を決めた場合は、飛行機に乗る前にタクシーかレンタカーを予約してください。"
        ]
      ],
      "faqTitle": "ルカの割引についてよくある質問",
      "faq": [
        [
          "ルカの直前割引に航空券は含まれますか？",
          "含まれません。掲載しているのは、ルカとクーサモの事業者の空室、コテージ、ツアーの空き枠だけです。クーサモ行きの航空券は別に予約してください。"
        ],
        [
          "一覧が短い、または空のことがあるのはなぜですか？",
          "事業者自身が空きとして掲載したものだけを表示しているためです。古い割引で一覧を埋めることはありません。"
        ]
      ]
    },
    "ko": {
      "eyebrow": "루카와 쿠사모",
      "title": "루카 막판 특가, 빈 객실과 현지 투어",
      "h1": "루카 막판 특가",
      "description": "루카와 쿠사모의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 투어 자리를 할인가로 직접 올립니다. 항공권은 포함되지 않습니다.",
      "boardTitle": "지금 예약할 수 있는 루카의 객실과 투어",
      "boardLead": "객실과 통나무집은 숙소에 직접, 투어는 예약 창에서 예약합니다. 종료된 특가는 목록에서 사라집니다.",
      "emptyTitle": "지금은 목록에 루카 특가가 없습니다",
      "emptyLead": "업체가 빈자리를 올리면 여기에 나타납니다. 그동안 라플란드 전체의 빈자리를 살펴보세요.",
      "guideTitle": "루카로 급히 떠나기 전에 알아 둘 점",
      "guideLead": "객실이 비는 시기, 평소 요금, 공항에서 슬로프까지 가는 방법을 정리했습니다.",
      "cards": [
        [
          "루카에 빈 객실이 많은 시기",
          "쿠사모의 호텔 객실은 2월에 약 83퍼센트가 차지만 4월에는 약 38퍼센트만 찹니다. 겨울철에 임박해서 객실을 구하기 가장 쉬운 달은 4월과 11월입니다. 수치는 핀란드 통계청 자료입니다."
        ],
        [
          "특가를 무엇과 비교할까",
          "쿠사모의 호텔 객실은 평균적으로 2월에 1박 168유로, 4월에 127유로입니다. 줄을 그은 원래 가격뿐 아니라 같은 달의 평소 요금과도 비교해 보세요. 통나무집은 이 통계에 포함되지 않습니다."
        ],
        [
          "공항에서 루카까지",
          "쿠사모 공항에서 슬로프까지는 약 25킬로미터입니다. 공항버스는 늦어도 이용 24시간 전에 예약해야 합니다. 그보다 늦게 여행을 정했다면 비행기를 타기 전에 택시나 렌터카를 예약하세요."
        ]
      ],
      "faqTitle": "루카 특가에 대해 자주 묻는 질문",
      "faq": [
        [
          "루카 막판 특가에 항공권이 포함되나요?",
          "포함되지 않습니다. 이곳에는 루카와 쿠사모 업체의 빈 객실, 통나무집, 남은 투어 자리만 있습니다. 쿠사모행 항공권은 따로 예약하셔야 합니다."
        ],
        [
          "목록이 짧거나 비어 있을 때가 있는 이유는 무엇인가요?",
          "업체가 직접 비어 있다고 올린 자리만 보여 주기 때문입니다. 지난 특가로 목록을 채우지 않습니다."
        ]
      ]
    },
    "zh-CN": {
      "eyebrow": "鲁卡与库萨莫",
      "title": "鲁卡尾单特价｜空房与当地活动",
      "h1": "鲁卡尾单特价",
      "description": "鲁卡和库萨莫的酒店、木屋和活动商家在这里直接发布空房和活动余位，价格有折扣。不含机票。",
      "boardTitle": "鲁卡目前可预订的客房与活动",
      "boardLead": "客房和木屋直接向住宿方预订，活动在预订窗口中预订。优惠结束后会从列表中移除。",
      "emptyTitle": "列表中目前没有鲁卡的优惠",
      "emptyLead": "商家发布新的空位后会显示在这里。您可以先看看整个拉普兰的空房和余位。",
      "guideTitle": "临时决定去鲁卡，出发前须知",
      "guideLead": "什么时候容易有空房，平时价格是多少，以及怎样从机场前往雪场。",
      "cards": [
        [
          "鲁卡什么时候容易有空房",
          "库萨莫的酒店客房，2月约有83%被订出，4月只有约38%。冬季里，4月和11月最容易在临近出发时找到空房。数据来自芬兰统计局。"
        ],
        [
          "优惠价该和什么比较",
          "库萨莫的酒店客房，2月平均每晚168欧元，4月平均127欧元。除了划掉的原价，也请和同月份的平时价格比较。木屋不在这项统计之内。"
        ],
        [
          "从机场到鲁卡",
          "库萨莫机场距雪场约25公里。机场巴士最晚要在乘车前24小时预订。如果您决定得更晚，请在登机前订好出租车或租车。"
        ]
      ],
      "faqTitle": "关于鲁卡优惠的常见问题",
      "faq": [
        [
          "鲁卡尾单特价包含机票吗？",
          "不包含。这里只有鲁卡和库萨莫商家的空房、木屋和活动余位。飞往库萨莫的机票需要另行预订。"
        ],
        [
          "为什么列表有时很短，甚至是空的？",
          "这里只显示商家自己发布的空位。我们不会用过期优惠来充数。"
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
      "boardLead": "Huoneen tai mökin varaat suoraan majoituspaikasta ja retken varausikkunassa. Päättynyt tarjous poistuu listalta.",
      "emptyTitle": "Listalla ei ole nyt paikkoja Leviltä",
      "emptyLead": "Uudet paikat tulevat listalle, kun yrittäjät ilmoittavat niistä. Katso sillä aikaa koko Lapin vapaat paikat.",
      "guideTitle": "Hyvä tietää Levin tarjouksista",
      "guideLead": "Milloin huoneita jää vapaaksi, mitä ne tavallisesti maksavat ja miten kentältä pääsee Leville.",
      "cards": [
        [
          "Milloin Levillä on tilaa",
          "Joulukuussa ja helmikuussa Kittilän hotellihuoneista on käytössä noin 90 prosenttia. Huhtikuussa osuus on noin 53 ja marraskuussa noin 40, joten silloin huoneen löytää helpoimmin lyhyellä varoitusajalla. Luvut ovat Tilastokeskuksen."
        ],
        [
          "Mihin hintaan tarjousta kannattaa verrata",
          "Kittilässä hotellihuone maksaa keskimäärin 287 euroa yöltä joulukuussa ja 157 euroa huhtikuussa. Vertaa tarjousta myös samaan kuukauteen, älä vain yliviivattuun hintaan. Mökit eivät ole mukana Tilastokeskuksen luvuissa."
        ],
        [
          "Kentältä Leville",
          "Kittilän lentoasemalta on Leville noin 15 kilometriä. Lentokenttäbussi kulkee kaikille reittilennoille, ja kentältä saa myös taksin. Siksi Levi sopii hyvin matkaan, josta päätät nopeasti."
        ]
      ],
      "faqTitle": "Usein kysyttyä Levin tarjouksista",
      "faq": [
        [
          "Kuuluuko Levin tarjouksiin lento?",
          "Ei kuulu. Täällä ovat vain Levin ja Kittilän yrittäjien vapaat huoneet, mökit ja retkipaikat. Lennon Kittilään varaat erikseen."
        ],
        [
          "Miksi lista on välillä lyhyt tai tyhjä?",
          "Listalla on vain paikkoja, jotka yrittäjä on itse ilmoittanut vapaiksi. Emme täytä listaa vanhoilla tarjouksilla."
        ]
      ]
    },
    "en": {
      "eyebrow": "Levi and Kittilä",
      "title": "Last Minute Levi Deals on Hotels, Cabins and Tours",
      "h1": "Last Minute Levi Deals",
      "description": "Hotels, cabin owners and tour operators in Levi list their unsold rooms and tour places here at a reduced price. You book direct. Flights are not included.",
      "boardTitle": "Rooms and tours available in Levi right now",
      "boardLead": "You book a room or cabin directly with the property and a tour in the booking window. Offers leave the list when they end.",
      "emptyTitle": "No Levi offers on the list right now",
      "emptyLead": "New places appear when local companies post them. Meanwhile, see what is available across Lapland.",
      "guideTitle": "Before you book a last minute trip to Levi",
      "guideLead": "When rooms stay empty, what they usually cost and how to get from the airport to Levi.",
      "cards": [
        [
          "When Levi has room",
          "In December and February about 90 percent of hotel rooms in Kittilä are taken. The share is about 53 percent in April and 40 percent in November, so those are the easiest winter months to find a room at short notice. The figures come from Statistics Finland."
        ],
        [
          "What to compare the offer with",
          "A hotel room in Kittilä costs 287 euros a night on average in December and 157 euros in April. Compare the offer with the usual price for that month, not only with the struck-through price. Cabins are not part of these statistics."
        ],
        [
          "From the airport to Levi",
          "Kittilä Airport is about 15 kilometres from Levi. The airport bus meets all scheduled flights and taxis are available at the airport. That makes Levi an easy choice for a trip you decide on quickly."
        ]
      ],
      "faqTitle": "Questions about Levi deals",
      "faq": [
        [
          "Do Levi deals include flights?",
          "No. You will only find rooms, cabins and tour places from companies in Levi and Kittilä. Flights to Kittilä are booked separately."
        ],
        [
          "Why is the list sometimes short or empty?",
          "It only shows places that a company has marked as available. We do not fill the list with old offers."
        ]
      ]
    },
    "sv": {
      "eyebrow": "Levi och Kittilä",
      "title": "Sista minuten-erbjudanden i Levi. Hotell och turer",
      "h1": "Sista minuten-erbjudanden i Levi",
      "description": "Hotell, stugägare och arrangörer i Levi lägger ut lediga rum och platser på turer här till nedsatt pris. Du bokar direkt hos företaget. Flyg ingår inte.",
      "boardTitle": "Lediga rum och turer i Levi just nu",
      "boardLead": "Rummet eller stugan bokar du direkt hos boendet och turen i bokningsfönstret. Erbjudanden försvinner från listan när de går ut.",
      "emptyTitle": "Inga erbjudanden från Levi på listan just nu",
      "emptyLead": "Nya platser läggs ut när företagen anmäler dem. Titta så länge på lediga platser i hela Lappland.",
      "guideTitle": "Bra att veta om erbjudanden i Levi",
      "guideLead": "När rum står lediga, vad de brukar kosta och hur du tar dig från flygplatsen till Levi.",
      "cards": [
        [
          "När det finns plats i Levi",
          "I december och februari är omkring 90 procent av hotellrummen i Kittilä upptagna. I april är andelen omkring 53 procent och i november omkring 40, så då är det lättast att hitta ett rum med kort varsel. Siffrorna kommer från Statistikcentralen i Finland."
        ],
        [
          "Vad du ska jämföra priset med",
          "Ett hotellrum i Kittilä kostar i snitt 287 euro per natt i december och 157 euro i april. Jämför erbjudandet också med vad rum brukar kosta samma månad, inte bara med det överstrukna priset. Stugor ingår inte i statistiken."
        ],
        [
          "Från flygplatsen till Levi",
          "Från Kittilä flygplats är det omkring 15 kilometer till Levi. Flygbussen går till alla reguljära flyg, och det finns också taxi vid flygplatsen. Därför passar Levi bra för en resa som du bestämmer dig för snabbt."
        ]
      ],
      "faqTitle": "Vanliga frågor om erbjudanden i Levi",
      "faq": [
        [
          "Ingår flyg i erbjudandena i Levi?",
          "Nej. Här finns bara lediga rum, stugor och platser på turer hos företag i Levi och Kittilä. Flyget till Kittilä bokar du separat."
        ],
        [
          "Varför är listan ibland kort eller tom?",
          "Listan visar bara platser som ett företag självt har anmält som lediga. Vi fyller inte på med gamla erbjudanden."
        ]
      ]
    },
    "de": {
      "eyebrow": "Levi und Kittilä",
      "title": "Levi Last Minute. Hotels, Hütten und Touren in Lappland",
      "h1": "Levi Last Minute",
      "description": "Hotels, Hüttenvermieter und Tourenanbieter in Levi bieten hier freie Zimmer und Plätze zum reduzierten Preis an. Sie buchen direkt beim Anbieter. Ohne Flug.",
      "boardTitle": "Freie Zimmer und Touren in Levi",
      "boardLead": "Zimmer und Hütten buchen Sie direkt bei der Unterkunft, Touren im Buchungsfenster. Abgelaufene Angebote verschwinden aus der Liste.",
      "emptyTitle": "Zurzeit keine Angebote aus Levi in der Liste",
      "emptyLead": "Neue Angebote erscheinen, sobald Betriebe sie melden. Sehen Sie sich solange die freien Plätze in ganz Lappland an.",
      "guideTitle": "Gut zu wissen über Angebote in Levi",
      "guideLead": "Wann Zimmer frei bleiben, was sie üblicherweise kosten und wie Sie vom Flughafen nach Levi kommen.",
      "cards": [
        [
          "Wann in Levi etwas frei ist",
          "Im Dezember und Februar sind rund 90 Prozent der Hotelzimmer in Kittilä belegt. Im April sind es rund 53 Prozent und im November rund 40, dann finden Sie kurzfristig am leichtesten ein Zimmer. Die Zahlen stammen vom finnischen Statistikamt."
        ],
        [
          "Womit Sie ein Angebot vergleichen sollten",
          "Ein Hotelzimmer in Kittilä kostet im Dezember durchschnittlich 287 Euro pro Nacht und im April 157 Euro. Vergleichen Sie das Angebot auch mit dem üblichen Preis des Monats, nicht nur mit dem durchgestrichenen Preis. Hütten sind in dieser Statistik nicht enthalten."
        ],
        [
          "Vom Flughafen nach Levi",
          "Vom Flughafen Kittilä sind es rund 15 Kilometer nach Levi. Der Flughafenbus fährt zu allen Linienflügen, und am Flughafen stehen auch Taxis. Deshalb eignet sich Levi gut für eine Reise, die Sie kurzfristig planen."
        ]
      ],
      "faqTitle": "Häufige Fragen zu Angeboten in Levi",
      "faq": [
        [
          "Ist bei den Angeboten in Levi ein Flug dabei?",
          "Nein. Hier finden Sie nur freie Zimmer, Hütten und Tourenplätze von Betrieben in Levi und Kittilä. Den Flug nach Kittilä buchen Sie separat."
        ],
        [
          "Warum ist die Liste manchmal kurz oder leer?",
          "Die Liste zeigt nur Plätze, die ein Betrieb selbst als frei gemeldet hat. Wir füllen sie nicht mit alten Angeboten auf."
        ]
      ]
    },
    "es": {
      "eyebrow": "Levi y Kittilä",
      "title": "Ofertas de última hora en Levi. Hoteles y excursiones",
      "h1": "Ofertas de última hora en Levi",
      "description": "Hoteles, propietarios de cabañas y organizadores de excursiones de Levi publican aquí sus plazas libres con descuento. Reserva directa. Vuelos no incluidos.",
      "boardTitle": "Habitaciones y excursiones disponibles ahora en Levi",
      "boardLead": "La habitación o la cabaña se reserva directamente con el alojamiento, y la excursión, en la ventana de reserva. Las ofertas terminadas desaparecen de la lista.",
      "emptyTitle": "Ahora mismo no hay ofertas de Levi en la lista",
      "emptyLead": "Aparecerán plazas nuevas cuando las empresas las publiquen. Mientras tanto, vea lo que hay disponible en toda Laponia.",
      "guideTitle": "Lo que conviene saber sobre las ofertas de Levi",
      "guideLead": "Cuándo quedan habitaciones, cuánto suelen costar y cómo ir del aeropuerto a Levi.",
      "cards": [
        [
          "Cuándo hay sitio en Levi",
          "En diciembre y febrero están ocupadas cerca del 90 por ciento de las habitaciones de hotel de Kittilä. En abril la cifra es de cerca del 53 por ciento y en noviembre, del 40, así que entonces es más fácil encontrar habitación con poca antelación. Los datos son del instituto de estadística de Finlandia."
        ],
        [
          "Con qué comparar el precio",
          "Una habitación de hotel en Kittilä cuesta de media 287 euros por noche en diciembre y 157 euros en abril. Compare la oferta también con el precio habitual de ese mes, no solo con el precio tachado. Las cabañas no entran en esta estadística."
        ],
        [
          "Del aeropuerto a Levi",
          "El aeropuerto de Kittilä está a unos 15 kilómetros de Levi. El autobús del aeropuerto enlaza con todos los vuelos regulares y también hay taxis. Por eso Levi va muy bien para un viaje decidido con poco tiempo."
        ]
      ],
      "faqTitle": "Preguntas frecuentes sobre las ofertas de Levi",
      "faq": [
        [
          "¿Las ofertas de Levi incluyen el vuelo?",
          "No. Aquí solo hay habitaciones, cabañas y plazas en excursiones de empresas de Levi y Kittilä. El vuelo a Kittilä se reserva aparte."
        ],
        [
          "¿Por qué la lista a veces es corta o está vacía?",
          "Solo muestra plazas que una empresa ha indicado como disponibles. No rellenamos la lista con ofertas antiguas."
        ]
      ]
    },
    "fr": {
      "eyebrow": "Levi et Kittilä",
      "title": "Levi last minute. Hôtels et excursions en Laponie",
      "h1": "Levi last minute",
      "description": "Hôtels, propriétaires de chalets et organisateurs d’excursions de Levi publient ici leurs disponibilités à prix réduit. Réservation directe. Vols non compris.",
      "boardTitle": "Chambres et excursions disponibles à Levi en ce moment",
      "boardLead": "Vous réservez la chambre ou le chalet directement auprès de l’hébergement, et l’excursion dans la fenêtre de réservation. Les offres terminées disparaissent de la liste.",
      "emptyTitle": "Aucune offre à Levi dans la liste pour le moment",
      "emptyLead": "De nouvelles disponibilités apparaissent dès que les entreprises les publient. En attendant, consultez celles de toute la Laponie.",
      "guideTitle": "Bon à savoir sur les offres à Levi",
      "guideLead": "Quand il reste des chambres, combien elles coûtent d’habitude et comment aller de l’aéroport à Levi.",
      "cards": [
        [
          "Quand il y a de la place à Levi",
          "En décembre et en février, environ 90 pour cent des chambres d’hôtel de Kittilä sont occupées. La part est d’environ 53 pour cent en avril et 40 en novembre, et c’est alors qu’on trouve le plus facilement une chambre au dernier moment. Les chiffres viennent de l’institut finlandais de statistique."
        ],
        [
          "À quoi comparer le prix",
          "Une chambre d’hôtel à Kittilä coûte en moyenne 287 euros la nuit en décembre et 157 euros en avril. Comparez aussi l’offre au prix habituel du mois, pas seulement au prix barré. Les chalets ne sont pas compris dans ces statistiques."
        ],
        [
          "De l’aéroport à Levi",
          "L’aéroport de Kittilä se trouve à environ 15 kilomètres de Levi. La navette dessert tous les vols réguliers, et il y a aussi des taxis à l’aéroport. Levi convient donc bien à un voyage décidé rapidement."
        ]
      ],
      "faqTitle": "Questions fréquentes sur les offres à Levi",
      "faq": [
        [
          "Le vol est-il compris dans les offres à Levi ?",
          "Non. Vous trouverez ici uniquement des chambres, des chalets et des places d’excursion proposés par des entreprises de Levi et Kittilä. Le vol pour Kittilä se réserve à part."
        ],
        [
          "Pourquoi la liste est-elle parfois courte ou vide ?",
          "Elle ne montre que les places qu’une entreprise a elle-même déclarées disponibles. Nous ne la remplissons pas avec d’anciennes offres."
        ]
      ]
    },
    "it": {
      "eyebrow": "Levi e Kittilä",
      "title": "Offerte Levi last minute. Hotel ed escursioni",
      "h1": "Offerte Levi last minute",
      "description": "Hotel, proprietari di baite e organizzatori di escursioni di Levi pubblicano qui camere e posti liberi a prezzo ridotto. Prenotazione diretta. Voli non inclusi.",
      "boardTitle": "Camere ed escursioni disponibili ora a Levi",
      "boardLead": "La camera o la baita si prenota direttamente con la struttura, l’escursione nella finestra di prenotazione. Le offerte scadute spariscono dalla lista.",
      "emptyTitle": "Al momento nessuna offerta di Levi nella lista",
      "emptyLead": "I nuovi posti compaiono quando le aziende li pubblicano. Nel frattempo guardi che cosa c’è disponibile in tutta la Lapponia.",
      "guideTitle": "Che cosa sapere sulle offerte di Levi",
      "guideLead": "Quando restano camere libere, quanto costano di solito e come arrivare dall’aeroporto a Levi.",
      "cards": [
        [
          "Quando c’è posto a Levi",
          "A dicembre e febbraio è occupato circa il 90 per cento delle camere d’hotel di Kittilä. Ad aprile la quota è di circa il 53 per cento e a novembre di circa il 40, quindi è allora che si trova più facilmente una camera all’ultimo momento. I dati sono dell’istituto di statistica finlandese."
        ],
        [
          "Con che cosa confrontare il prezzo",
          "Una camera d’hotel a Kittilä costa in media 287 euro a notte a dicembre e 157 euro ad aprile. Confronti l’offerta anche con il prezzo abituale di quel mese, non solo con il prezzo barrato. Le baite non rientrano in queste statistiche."
        ],
        [
          "Dall’aeroporto a Levi",
          "L’aeroporto di Kittilä dista circa 15 chilometri da Levi. Il bus dell’aeroporto è in coincidenza con tutti i voli di linea, e in aeroporto si trovano anche i taxi. Per questo Levi è adatta a un viaggio deciso in fretta."
        ]
      ],
      "faqTitle": "Domande frequenti sulle offerte di Levi",
      "faq": [
        [
          "Il volo è incluso nelle offerte di Levi?",
          "No. Qui trova solo camere, baite e posti in escursione di aziende di Levi e Kittilä. Il volo per Kittilä si prenota a parte."
        ],
        [
          "Perché a volte la lista è corta o vuota?",
          "Mostra solo i posti che un’azienda ha segnalato come disponibili. Non riempiamo la lista con vecchie offerte."
        ]
      ]
    },
    "nl": {
      "eyebrow": "Levi en Kittilä",
      "title": "Last minute Levi. Hotels, huisjes en excursies in Lapland",
      "h1": "Last minute Levi",
      "description": "Hotels, verhuurders van huisjes en organisatoren van excursies in Levi plaatsen hier vrije kamers en plekken met korting. U boekt rechtstreeks. Zonder vlucht.",
      "boardTitle": "Nu beschikbare kamers en excursies in Levi",
      "boardLead": "Een kamer of huisje boekt u rechtstreeks bij de accommodatie en een excursie in het boekingsvenster. Verlopen aanbiedingen verdwijnen van de lijst.",
      "emptyTitle": "Op dit moment geen aanbiedingen uit Levi op de lijst",
      "emptyLead": "Nieuwe plekken verschijnen zodra bedrijven ze doorgeven. Bekijk intussen wat er in heel Lapland beschikbaar is.",
      "guideTitle": "Goed om te weten over aanbiedingen in Levi",
      "guideLead": "Wanneer er kamers vrij blijven, wat ze normaal kosten en hoe u van het vliegveld in Levi komt.",
      "cards": [
        [
          "Wanneer er plek is in Levi",
          "In december en februari is ongeveer 90 procent van de hotelkamers in Kittilä bezet. In april is dat ongeveer 53 procent en in november ongeveer 40, dus dan vindt u op korte termijn het makkelijkst een kamer. De cijfers komen van het Finse bureau voor de statistiek."
        ],
        [
          "Waarmee u de prijs kunt vergelijken",
          "Een hotelkamer in Kittilä kost in december gemiddeld 287 euro per nacht en in april 157 euro. Vergelijk de aanbieding ook met de gewone prijs in die maand, niet alleen met de doorgestreepte prijs. Huisjes zitten niet in deze statistiek."
        ],
        [
          "Van het vliegveld naar Levi",
          "Vliegveld Kittilä ligt ongeveer 15 kilometer van Levi. De luchthavenbus sluit aan op alle lijnvluchten en er staan ook taxi’s bij het vliegveld. Daarom is Levi geschikt voor een reis waar u snel over beslist."
        ]
      ],
      "faqTitle": "Veelgestelde vragen over aanbiedingen in Levi",
      "faq": [
        [
          "Zit er een vlucht bij de aanbiedingen in Levi?",
          "Nee. U vindt hier alleen vrije kamers, huisjes en plekken op excursies van bedrijven in Levi en Kittilä. De vlucht naar Kittilä boekt u apart."
        ],
        [
          "Waarom is de lijst soms kort of leeg?",
          "De lijst toont alleen plekken die een bedrijf zelf als beschikbaar heeft doorgegeven. We vullen hem niet aan met oude aanbiedingen."
        ]
      ]
    },
    "pt-BR": {
      "eyebrow": "Levi e Kittilä",
      "title": "Ofertas de última hora em Levi. Hotéis e passeios",
      "h1": "Ofertas de última hora em Levi",
      "description": "Hotéis, donos de cabanas e operadores de passeios de Levi publicam aqui quartos e vagas livres com desconto. Você reserva direto. Voos não incluídos.",
      "boardTitle": "Quartos e passeios disponíveis agora em Levi",
      "boardLead": "O quarto ou a cabana você reserva direto com a hospedagem, e o passeio, na janela de reserva. Ofertas encerradas saem da lista.",
      "emptyTitle": "No momento não há ofertas de Levi na lista",
      "emptyLead": "Novas vagas aparecem quando as empresas as publicam. Enquanto isso, veja o que está disponível em toda a Lapônia.",
      "guideTitle": "O que saber sobre as ofertas de Levi",
      "guideLead": "Quando sobram quartos, quanto costumam custar e como ir do aeroporto até Levi.",
      "cards": [
        [
          "Quando há vaga em Levi",
          "Em dezembro e fevereiro, cerca de 90 por cento dos quartos de hotel de Kittilä estão ocupados. Em abril são cerca de 53 por cento e em novembro cerca de 40, então é quando fica mais fácil achar um quarto em cima da hora. Os números são do instituto de estatística da Finlândia."
        ],
        [
          "Com o que comparar o preço",
          "Um quarto de hotel em Kittilä custa em média 287 euros por noite em dezembro e 157 euros em abril. Compare a oferta também com o preço normal daquele mês, não só com o preço riscado. As cabanas não entram nessas estatísticas."
        ],
        [
          "Do aeroporto a Levi",
          "O aeroporto de Kittilä fica a cerca de 15 quilômetros de Levi. O ônibus do aeroporto atende todos os voos regulares, e também há táxis no aeroporto. Por isso Levi combina bem com uma viagem decidida em cima da hora."
        ]
      ],
      "faqTitle": "Perguntas frequentes sobre as ofertas de Levi",
      "faq": [
        [
          "As ofertas de Levi incluem o voo?",
          "Não. Aqui você encontra apenas quartos, cabanas e vagas em passeios de empresas de Levi e Kittilä. O voo para Kittilä é reservado à parte."
        ],
        [
          "Por que a lista às vezes está curta ou vazia?",
          "Ela mostra apenas vagas que uma empresa informou como disponíveis. Não preenchemos a lista com ofertas antigas."
        ]
      ]
    },
    "ja": {
      "eyebrow": "レヴィとキッティラ",
      "title": "レヴィの直前割引｜ホテルの空室と現地ツアー",
      "h1": "レヴィの直前割引",
      "description": "レヴィのホテル、コテージ、現地ツアー会社が、空室やツアーの空き枠を割引価格で掲載します。予約は事業者に直接行います。航空券は含まれません。",
      "boardTitle": "レヴィで今予約できる部屋とツアー",
      "boardLead": "部屋やコテージは宿泊施設に直接、ツアーは予約ウィンドウから予約します。終了した割引は一覧から消えます。",
      "emptyTitle": "現在、レヴィの割引は一覧にありません",
      "emptyLead": "事業者が空きを掲載すると、ここに表示されます。それまでの間は、ラップランド全体の空き状況をご覧ください。",
      "guideTitle": "レヴィの割引について知っておきたいこと",
      "guideLead": "部屋が空きやすい時期、ふだんの料金、空港からレヴィまでの行き方を紹介します。",
      "cards": [
        [
          "レヴィの部屋が空きやすい時期",
          "キッティラのホテル客室は、12月と2月は約90％が埋まります。4月は約53％、11月は約40％なので、この時期なら直前でも部屋を見つけやすくなります。数字はフィンランド統計局によるものです。"
        ],
        [
          "割引価格を何と比べるか",
          "キッティラのホテルの平均料金は、12月が1泊287ユーロ、4月が157ユーロです。取り消し線の付いた元の価格だけでなく、同じ月のふだんの料金とも比べてください。コテージはこの統計に含まれていません。"
        ],
        [
          "空港からレヴィへ",
          "キッティラ空港からレヴィまでは約15キロです。空港バスはすべての定期便に合わせて運行し、空港ではタクシーも利用できます。そのためレヴィは、急に決めた旅行にも向いています。"
        ]
      ],
      "faqTitle": "レヴィの割引についてよくある質問",
      "faq": [
        [
          "レヴィの割引に航空券は含まれますか？",
          "含まれません。掲載しているのは、レヴィとキッティラの事業者の空室、コテージ、ツアーの空き枠だけです。キッティラ行きの航空券は別に予約してください。"
        ],
        [
          "一覧が短い、または空のことがあるのはなぜですか？",
          "事業者自身が空きとして掲載したものだけを表示しているためです。古い割引で一覧を埋めることはありません。"
        ]
      ]
    },
    "ko": {
      "eyebrow": "레비와 키틸래",
      "title": "레비 막판 특가, 호텔 빈 객실과 현지 투어",
      "h1": "레비 막판 특가",
      "description": "레비의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 투어 자리를 할인가로 올립니다. 예약은 업체에 직접 합니다. 항공권은 포함되지 않습니다.",
      "boardTitle": "지금 예약할 수 있는 레비의 객실과 투어",
      "boardLead": "객실과 통나무집은 숙소에 직접, 투어는 예약 창에서 예약합니다. 종료된 특가는 목록에서 사라집니다.",
      "emptyTitle": "지금은 목록에 레비 특가가 없습니다",
      "emptyLead": "업체가 빈자리를 올리면 여기에 나타납니다. 그동안 라플란드 전체의 빈자리를 살펴보세요.",
      "guideTitle": "레비 특가에 대해 알아 둘 점",
      "guideLead": "객실이 비는 시기, 평소 요금, 공항에서 레비까지 가는 방법을 정리했습니다.",
      "cards": [
        [
          "레비에 빈 객실이 많은 시기",
          "키틸래의 호텔 객실은 12월과 2월에 약 90퍼센트가 찹니다. 4월에는 약 53퍼센트, 11월에는 약 40퍼센트이므로 이때 임박해서 객실을 구하기가 가장 쉽습니다. 수치는 핀란드 통계청 자료입니다."
        ],
        [
          "특가를 무엇과 비교할까",
          "키틸래의 호텔 객실은 평균적으로 12월에 1박 287유로, 4월에 157유로입니다. 줄을 그은 원래 가격뿐 아니라 같은 달의 평소 요금과도 비교해 보세요. 통나무집은 이 통계에 포함되지 않습니다."
        ],
        [
          "공항에서 레비까지",
          "키틸래 공항에서 레비까지는 약 15킬로미터입니다. 공항버스는 모든 정기 항공편에 맞춰 운행하고, 공항에서 택시도 탈 수 있습니다. 그래서 레비는 급하게 정한 여행에도 잘 맞습니다."
        ]
      ],
      "faqTitle": "레비 특가에 대해 자주 묻는 질문",
      "faq": [
        [
          "레비 특가에 항공권이 포함되나요?",
          "포함되지 않습니다. 이곳에는 레비와 키틸래 업체의 빈 객실, 통나무집, 남은 투어 자리만 있습니다. 키틸래행 항공권은 따로 예약하셔야 합니다."
        ],
        [
          "목록이 짧거나 비어 있을 때가 있는 이유는 무엇인가요?",
          "업체가 직접 비어 있다고 올린 자리만 보여 주기 때문입니다. 지난 특가로 목록을 채우지 않습니다."
        ]
      ]
    },
    "zh-CN": {
      "eyebrow": "莱维与基蒂莱",
      "title": "莱维尾单特价｜酒店空房与当地活动",
      "h1": "莱维尾单特价",
      "description": "莱维的酒店、木屋和活动商家在这里直接发布空房和活动余位，价格有折扣。您直接向商家预订，不含机票。",
      "boardTitle": "莱维目前可预订的客房与活动",
      "boardLead": "客房和木屋直接向住宿方预订，活动在预订窗口中预订。优惠结束后会从列表中移除。",
      "emptyTitle": "列表中目前没有莱维的优惠",
      "emptyLead": "商家发布新的空位后会显示在这里。您可以先看看整个拉普兰的空房和余位。",
      "guideTitle": "关于莱维优惠，您需要知道的",
      "guideLead": "什么时候容易有空房，平时价格是多少，以及怎样从机场前往莱维。",
      "cards": [
        [
          "莱维什么时候容易有空房",
          "基蒂莱的酒店客房，12月和2月约有90%被订出。4月约为53%，11月约为40%，这两个月最容易在临近出发时找到空房。数据来自芬兰统计局。"
        ],
        [
          "优惠价该和什么比较",
          "基蒂莱的酒店客房，12月平均每晚287欧元，4月平均157欧元。除了划掉的原价，也请和同月份的平时价格比较。木屋不在这项统计之内。"
        ],
        [
          "从机场到莱维",
          "基蒂莱机场距莱维约15公里。机场巴士与所有定期航班衔接，机场也有出租车。所以莱维很适合临时决定的旅行。"
        ]
      ],
      "faqTitle": "关于莱维优惠的常见问题",
      "faq": [
        [
          "莱维的优惠包含机票吗？",
          "不包含。这里只有莱维和基蒂莱商家的空房、木屋和活动余位。飞往基蒂莱的机票需要另行预订。"
        ],
        [
          "为什么列表有时很短，甚至是空的？",
          "这里只显示商家自己发布的空位。我们不会用过期优惠来充数。"
        ]
      ]
    }
  }
};
