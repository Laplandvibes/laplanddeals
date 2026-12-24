import type { Lang } from '../i18n/useLang';

export interface SeoEntry {
  title: string;
  h1: string;
  description: string;
  ogTitle: string;
}

/**
 * Kielitarkistetut ja OpenSEO-pohjaiset otsikot, H1:t ja kuvaukset (24.12.2026).
 * Lähde: Shared/uusi-ilme-otsikot/laplanddeals.com.json (3 sivua x 12 kieltä).
 */
export const SEO_META: Record<'/' | '/hotels/' | '/activities/', Record<Lang, SeoEntry>> = {
  "/": {
    "fi": {
      "title": "Viime hetken tarjoukset Lapissa. Huoneet ja retket",
      "h1": "Viime hetken tarjoukset Lapissa",
      "description": "Äkkilähtö Lappiin? Hotellit, mökinomistajat ja retkien järjestäjät ilmoittavat tänne vapaat paikkansa alennuksella. Lennot eivät kuulu tarjouksiin.",
      "ogTitle": "Viime hetken tarjoukset Lapissa"
    },
    "en": {
      "title": "Last Minute Lapland Deals on Rooms and Tours",
      "h1": "Last Minute Lapland Deals",
      "description": "Hotels, cabins and tour operators in Finnish Lapland list their unsold rooms and tour places here at a reduced price. Flights are not included.",
      "ogTitle": "Last Minute Lapland Deals"
    },
    "sv": {
      "title": "Sista minuten-erbjudanden i Lappland. Rum och turer",
      "h1": "Sista minuten-erbjudanden i Lappland",
      "description": "Hotell, stugor och arrangörer i finska Lappland lägger ut lediga rum och platser här till nedsatt pris. Flyg ingår inte. Erbjudanden försvinner när de går ut.",
      "ogTitle": "Sista minuten-erbjudanden i Lappland"
    },
    "de": {
      "title": "Lappland Last Minute. Zimmer und Touren mit Rabatt",
      "h1": "Lappland Last Minute",
      "description": "Hotels, Hütten und Veranstalter in Finnisch-Lappland bieten hier freie Zimmer und Plätze zum reduzierten Preis an. Ohne Flug. Abgelaufene Angebote verschwinden.",
      "ogTitle": "Lappland Last Minute"
    },
    "es": {
      "title": "Ofertas de última hora en Laponia. Alojamiento y tours",
      "h1": "Ofertas de última hora en Laponia",
      "description": "Hoteles, propietarios de cabañas y organizadores de excursiones de la Laponia finlandesa publican aquí sus plazas libres con descuento. Vuelos no incluidos.",
      "ogTitle": "Ofertas de última hora en Laponia"
    },
    "fr": {
      "title": "Laponie last minute. Chambres et excursions en promotion",
      "h1": "Laponie last minute",
      "description": "Hôtels, propriétaires de chalets et organisateurs d’excursions en Laponie finlandaise publient ici leurs disponibilités à prix réduit. Vols non compris.",
      "ogTitle": "Laponie last minute"
    },
    "it": {
      "title": "Offerte Lapponia last minute. Camere ed escursioni",
      "h1": "Offerte Lapponia last minute",
      "description": "Hotel, proprietari di baite e organizzatori di escursioni della Lapponia finlandese pubblicano qui camere e posti liberi a prezzo ridotto. Voli non inclusi.",
      "ogTitle": "Offerte Lapponia last minute"
    },
    "nl": {
      "title": "Last minute Lapland. Aanbiedingen voor kamers en excursies",
      "h1": "Last minute Lapland",
      "description": "Hotels, verhuurders van huisjes en organisatoren van excursies in Fins Lapland plaatsen hier vrije kamers en plekken met korting. Zonder vlucht.",
      "ogTitle": "Last minute Lapland"
    },
    "pt-BR": {
      "title": "Ofertas de última hora na Lapônia. Quartos e passeios",
      "h1": "Ofertas de última hora na Lapônia",
      "description": "Hotéis, donos de cabanas e operadores de passeios da Lapônia finlandesa publicam aqui quartos e vagas livres com desconto. Voos não incluídos.",
      "ogTitle": "Ofertas de última hora na Lapônia"
    },
    "ja": {
      "title": "ラップランドの直前割引｜空室と現地ツアー",
      "h1": "ラップランドの直前割引",
      "description": "フィンランド・ラップランドのホテル、コテージ、現地ツアー会社が、空室やツアーの空き枠を割引価格で掲載します。航空券は含まれません。終了した割引は一覧から消えます。",
      "ogTitle": "ラップランドの直前割引"
    },
    "ko": {
      "title": "라플란드 막판 특가, 빈 객실과 현지 투어",
      "h1": "라플란드 막판 특가",
      "description": "핀란드 라플란드의 호텔, 통나무집, 투어 업체가 빈 객실과 남은 자리를 할인가로 직접 올립니다. 항공권은 포함되지 않으며, 종료된 특가는 목록에서 사라집니다.",
      "ogTitle": "라플란드 막판 특가"
    },
    "zh-CN": {
      "title": "拉普兰尾单特价｜空房与当地活动",
      "h1": "拉普兰尾单特价",
      "description": "芬兰拉普兰的酒店、木屋和活动商家在这里直接发布空房和余位，价格有折扣。不含机票，优惠结束后会从列表中移除，不会留下过期信息。",
      "ogTitle": "拉普兰尾单特价"
    }
  },
  "/hotels/": {
    "fi": {
      "title": "Majoitustarjoukset Lapissa. Vapaat huoneet ja mökit",
      "h1": "Majoitustarjoukset Lapissa",
      "description": "Hotellihuone tai mökki Lapista alennuksella, myös äkkilähdöllä. Majoittajat ilmoittavat vapaat huoneet ja mökit itse, ja varaat suoraan majoituspaikasta.",
      "ogTitle": "Majoitustarjoukset Lapissa"
    },
    "en": {
      "title": "Last Minute Rooms and Cabins in Lapland",
      "h1": "Last Minute Rooms and Cabins in Lapland",
      "description": "Hotels and cabin owners in Finnish Lapland list their unsold nights here at a reduced price. You book directly with the place where you stay.",
      "ogTitle": "Last Minute Rooms and Cabins in Lapland"
    },
    "sv": {
      "title": "Erbjudanden på hotell i Lappland. Lediga rum och stugor",
      "h1": "Erbjudanden på hotell i Lappland",
      "description": "Hotell och stugägare i finska Lappland lägger ut lediga nätter här till nedsatt pris, även i sista minuten. Du bokar direkt hos boendet.",
      "ogTitle": "Erbjudanden på hotell i Lappland"
    },
    "de": {
      "title": "Hotelangebote in Lappland. Freie Zimmer und Hütten",
      "h1": "Hotelangebote in Lappland",
      "description": "Hotels und Hüttenvermieter in Finnisch-Lappland stellen hier freie Nächte zum reduzierten Preis ein, auch last minute. Sie buchen direkt bei der Unterkunft.",
      "ogTitle": "Hotelangebote in Lappland"
    },
    "es": {
      "title": "Ofertas de hoteles y cabañas en Laponia. Fechas libres",
      "h1": "Ofertas de hoteles y cabañas en Laponia",
      "description": "Hoteles y propietarios de cabañas de la Laponia finlandesa publican aquí con descuento sus noches disponibles. Se reserva directamente con el alojamiento.",
      "ogTitle": "Ofertas de hoteles y cabañas en Laponia"
    },
    "fr": {
      "title": "Hôtels et chalets en Laponie en promo. Nuits disponibles",
      "h1": "Hôtels et chalets en Laponie en promo",
      "description": "Hôtels et propriétaires de chalets en Laponie finlandaise publient ici leurs nuits disponibles à prix réduit. Vous réservez directement auprès de l’hébergement.",
      "ogTitle": "Hôtels et chalets en Laponie en promo"
    },
    "it": {
      "title": "Offerte hotel e baite in Lapponia. Camere libere",
      "h1": "Offerte hotel e baite in Lapponia",
      "description": "Hotel e proprietari di baite nella Lapponia finlandese pubblicano qui le notti disponibili a prezzo ridotto. Si prenota direttamente con la struttura.",
      "ogTitle": "Offerte hotel e baite in Lapponia"
    },
    "nl": {
      "title": "Hotelaanbiedingen in Lapland. Vrije kamers en huisjes",
      "h1": "Hotelaanbiedingen in Lapland",
      "description": "Hotels en verhuurders van huisjes in Fins Lapland plaatsen hier hun beschikbare nachten met korting. U boekt rechtstreeks bij de accommodatie, ook last minute.",
      "ogTitle": "Hotelaanbiedingen in Lapland"
    },
    "pt-BR": {
      "title": "Ofertas de hotéis e cabanas na Lapônia. Quartos livres",
      "h1": "Ofertas de hotéis e cabanas na Lapônia",
      "description": "Hotéis e donos de cabanas na Lapônia finlandesa publicam aqui as noites disponíveis com desconto. Você reserva diretamente com a hospedagem.",
      "ogTitle": "Ofertas de hotéis e cabanas na Lapônia"
    },
    "ja": {
      "title": "ラップランドのホテル直前割引｜空室とコテージ",
      "h1": "ラップランドのホテル直前割引",
      "description": "フィンランド・ラップランドのホテルやコテージが、空室のある日を割引価格で直接掲載します。予約は宿泊施設に直接行います。終了した割引は一覧から消えます。",
      "ogTitle": "ラップランドのホテル直前割引"
    },
    "ko": {
      "title": "라플란드 호텔 특가, 빈 객실과 통나무집",
      "h1": "라플란드 호텔 특가",
      "description": "핀란드 라플란드의 호텔과 통나무집 주인이 비어 있는 날짜를 할인가로 직접 올립니다. 예약은 숙소에 직접 하며, 종료된 특가는 목록에서 사라집니다.",
      "ogTitle": "라플란드 호텔 특가"
    },
    "zh-CN": {
      "title": "拉普兰酒店特价｜空房与木屋",
      "h1": "拉普兰酒店特价",
      "description": "芬兰拉普兰的酒店和木屋主人在这里直接发布空房，价格有折扣，也适合临时决定出行的人。直接向住宿方预订，优惠结束后会从列表中移除。",
      "ogTitle": "拉普兰酒店特价"
    }
  },
  "/activities/": {
    "fi": {
      "title": "Viime hetken retket Lapissa. Vapaat paikat alennuksella",
      "h1": "Viime hetken retket Lapissa",
      "description": "Retkien järjestäjät ilmoittavat tänne vapaat paikkansa alennuksella. Näet lähtöajan, keston ja hinnan ennen kuin varaat. Päättynyt tarjous poistuu listalta.",
      "ogTitle": "Viime hetken retket Lapissa"
    },
    "en": {
      "title": "Last Minute Lapland Tours at Reduced Prices",
      "h1": "Last Minute Lapland Tours",
      "description": "Tour operators in Finnish Lapland list their unsold places here at a reduced price. You see the departure time, duration and price before you book.",
      "ogTitle": "Last Minute Lapland Tours"
    },
    "sv": {
      "title": "Sista minuten-turer i Lappland. Lediga platser",
      "h1": "Sista minuten-turer i Lappland",
      "description": "Arrangörer i finska Lappland lägger ut lediga platser på sina turer här till nedsatt pris. Du ser avgångstid, längd och pris innan du bokar.",
      "ogTitle": "Sista minuten-turer i Lappland"
    },
    "de": {
      "title": "Last-Minute-Touren in Lappland. Freie Plätze",
      "h1": "Last-Minute-Touren in Lappland",
      "description": "Veranstalter in Finnisch-Lappland stellen hier freie Plätze zum reduzierten Preis ein. Startzeit, Dauer und Preis sehen Sie vor der Buchung.",
      "ogTitle": "Last-Minute-Touren in Lappland"
    },
    "es": {
      "title": "Excursiones de última hora en Laponia. Plazas libres",
      "h1": "Excursiones de última hora en Laponia",
      "description": "Los organizadores de excursiones de Laponia publican aquí sus plazas libres con descuento. Verá la hora de salida, la duración y el precio antes de reservar.",
      "ogTitle": "Excursiones de última hora en Laponia"
    },
    "fr": {
      "title": "Excursions de dernière minute en Laponie. Places libres",
      "h1": "Excursions de dernière minute en Laponie",
      "description": "Les organisateurs de Laponie finlandaise publient ici leurs places libres à prix réduit. Horaire de départ, durée et prix sont affichés avant la réservation.",
      "ogTitle": "Excursions de dernière minute en Laponie"
    },
    "it": {
      "title": "Escursioni last minute in Lapponia. Posti liberi",
      "h1": "Escursioni last minute in Lapponia",
      "description": "Gli organizzatori della Lapponia finlandese pubblicano qui i posti liberi a prezzo ridotto. Orario di partenza, durata e prezzo si vedono prima di prenotare.",
      "ogTitle": "Escursioni last minute in Lapponia"
    },
    "nl": {
      "title": "Lastminute-excursies in Lapland. Vrije plekken",
      "h1": "Lastminute-excursies in Lapland",
      "description": "Organisatoren van excursies in Fins Lapland plaatsen hier hun vrije plekken met korting. U ziet de vertrektijd, de duur en de prijs voordat u boekt.",
      "ogTitle": "Lastminute-excursies in Lapland"
    },
    "pt-BR": {
      "title": "Passeios de última hora na Lapônia. Vagas livres",
      "h1": "Passeios de última hora na Lapônia",
      "description": "Operadores da Lapônia finlandesa publicam aqui as vagas livres dos passeios com desconto. Você vê o horário de saída, a duração e o preço antes de reservar.",
      "ogTitle": "Passeios de última hora na Lapônia"
    },
    "ja": {
      "title": "ラップランド現地ツアーの直前割引｜空き枠情報",
      "h1": "ラップランド現地ツアーの直前割引",
      "description": "フィンランド・ラップランドの現地ツアー会社が、空き枠を割引価格で直接掲載します。出発時刻、所要時間、料金は予約前に確認できます。終了した割引は一覧から消えます。",
      "ogTitle": "ラップランド現地ツアーの直前割引"
    },
    "ko": {
      "title": "라플란드 투어 막판 특가, 남은 자리",
      "h1": "라플란드 투어 막판 특가",
      "description": "핀란드 라플란드의 투어 업체가 남은 자리를 할인가로 직접 올립니다. 출발 시간과 소요 시간, 가격은 예약 전에 확인할 수 있고, 종료된 특가는 목록에서 사라집니다.",
      "ogTitle": "라플란드 투어 막판 특가"
    },
    "zh-CN": {
      "title": "拉普兰活动尾单特价｜余位信息",
      "h1": "拉普兰活动尾单特价",
      "description": "芬兰拉普兰的活动商家在这里直接发布余位，价格有折扣。预订前可以看到出发时间、时长和价格，优惠结束后会从列表中移除。",
      "ogTitle": "拉普兰活动尾单特价"
    }
  }
};
