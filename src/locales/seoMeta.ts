import type { Lang } from '../i18n/useLang';

export interface SeoEntry {
  title: string;
  h1: string;
  description: string;
  ogTitle: string;
}

/**
 * Kielitarkistetut ja OpenSEO-pohjaiset otsikot, H1:t ja kuvaukset (25.12.2026).
 * Lähde: Shared/seo-laplanddeals-20261227/otsikot-12.json (3 sivua x 12 kieltä).
 */
export const SEO_META: Record<'/' | '/hotels/' | '/activities/', Record<Lang, SeoEntry>> = {
  "/": {
    "fi": {
      "title": "Viime hetken vapaat paikat Lapissa juuri nyt",
      "h1": "Viime hetken vapaat paikat Lapissa",
      "description": "Äkkilähtö Lappiin? Näet tästä vapaat paikat, päivän ja hinnan. Retkien lähdöt tulevat järjestäjien varauskalentereista. Lennot eivät kuulu mukaan.",
      "ogTitle": "Viime hetken vapaat paikat Lapissa"
    },
    "en": {
      "title": "Last Minute Lapland, Places Still Available",
      "h1": "Last Minute Lapland",
      "description": "See what is still available in Finnish Lapland, with date and price. Tour departures come from the operators' booking calendars. Flights are not included.",
      "ogTitle": "Last Minute Lapland"
    },
    "sv": {
      "title": "Lediga platser i Lappland i sista minuten, just nu",
      "h1": "Lediga platser i Lappland i sista minuten",
      "description": "Se vad som fortfarande är ledigt i finska Lappland, med datum och pris. Turerna hämtas från arrangörernas bokningskalendrar. Flyg ingår inte.",
      "ogTitle": "Lediga platser i Lappland i sista minuten"
    },
    "de": {
      "title": "Lappland Last Minute. Freie Plätze gerade jetzt",
      "h1": "Lappland Last Minute",
      "description": "Sehen Sie, was in Finnisch-Lappland noch frei ist, mit Datum und Preis. Die Touren stammen aus den Buchungskalendern der Veranstalter. Ohne Flug.",
      "ogTitle": "Lappland Last Minute"
    },
    "es": {
      "title": "Plazas libres de última hora en Laponia ahora mismo",
      "h1": "Plazas libres de última hora en Laponia",
      "description": "Vea qué queda libre en la Laponia finlandesa, con fecha y precio. Las salidas vienen de los calendarios de los organizadores. Vuelos no incluidos.",
      "ogTitle": "Plazas libres de última hora en Laponia"
    },
    "fr": {
      "title": "Laponie last minute. Places disponibles en ce moment",
      "h1": "Laponie last minute",
      "description": "Voyez ce qui reste disponible en Laponie finlandaise, avec date et prix. Les départs viennent des calendriers des organisateurs. Vols non compris.",
      "ogTitle": "Laponie last minute"
    },
    "it": {
      "title": "Lapponia last minute. Posti disponibili in questo momento",
      "h1": "Lapponia last minute",
      "description": "Veda che cosa è ancora libero nella Lapponia finlandese, con data e prezzo. Le partenze arrivano dai calendari degli organizzatori. Voli non inclusi.",
      "ogTitle": "Lapponia last minute"
    },
    "nl": {
      "title": "Last minute Lapland. Vrije plekken op dit moment",
      "h1": "Last minute Lapland",
      "description": "Bekijk wat er in Fins Lapland nog vrij is, met datum en prijs. De vertrektijden komen uit de boekingskalenders van de organisatoren. Zonder vlucht.",
      "ogTitle": "Last minute Lapland"
    },
    "pt-BR": {
      "title": "Lapônia de última hora. Lugares disponíveis agora",
      "h1": "Lapônia de última hora",
      "description": "Veja o que ainda está livre na Lapônia finlandesa, com data e preço. As saídas vêm dos calendários dos operadores. Voos não incluídos.",
      "ogTitle": "Lapônia de última hora"
    },
    "ja": {
      "title": "ラップランドの直前空き情報｜いま予約できる枠",
      "h1": "ラップランドの直前空き情報",
      "description": "フィンランド・ラップランドでまだ空いている枠を、日付と料金つきで確認できます。ツアーの出発枠は運営会社の予約カレンダーから読み込みます。航空券は含まれません。",
      "ogTitle": "ラップランドの直前空き情報"
    },
    "ko": {
      "title": "라플란드 막판 빈자리, 지금 예약 가능한 곳",
      "h1": "라플란드 막판 빈자리",
      "description": "핀란드 라플란드에서 아직 비어 있는 자리를 날짜, 가격과 함께 볼 수 있습니다. 투어 출발 정보는 투어 업체의 예약 캘린더에서 가져옵니다. 항공권은 포함되지 않습니다.",
      "ogTitle": "라플란드 막판 빈자리"
    },
    "zh-CN": {
      "title": "拉普兰近期余位｜现在可以预订的名额",
      "h1": "拉普兰近期余位",
      "description": "查看芬兰拉普兰目前还有哪些余位，并附有日期和价格。行程的出发信息来自各运营方的预订日历。不包含机票。",
      "ogTitle": "拉普兰近期余位"
    }
  }
,
  "/hotels/": {
    "fi": {
      "title": "Vapaat huoneet ja mökit Lapissa viime hetkellä",
      "h1": "Vapaat huoneet ja mökit Lapissa",
      "description": "Majoittajat ilmoittavat tänne itse vapaat huoneensa ja mökkinsä, kun varaus peruuntuu tai yö jää tyhjäksi. Varaat suoraan majoituspaikasta.",
      "ogTitle": "Vapaat huoneet ja mökit Lapissa"
    },
    "en": {
      "title": "Last Minute Rooms and Cabins in Lapland",
      "h1": "Last Minute Rooms and Cabins in Lapland",
      "description": "Hotels and cabin owners in Finnish Lapland post their free nights here when a booking is cancelled or a night stays empty. You book directly with them.",
      "ogTitle": "Last Minute Rooms and Cabins in Lapland"
    },
    "sv": {
      "title": "Lediga rum och stugor i Lappland i sista minuten",
      "h1": "Lediga rum och stugor i Lappland",
      "description": "Hotell och stugägare i finska Lappland lägger själva ut lediga nätter här när någon avbokar eller en natt står tom. Du bokar direkt hos boendet.",
      "ogTitle": "Lediga rum och stugor i Lappland"
    },
    "de": {
      "title": "Freie Zimmer und Hütten in Lappland, last minute",
      "h1": "Freie Zimmer und Hütten in Lappland",
      "description": "Hotels und Hüttenvermieter in Finnisch-Lappland melden hier freie Nächte, zum Beispiel nach einer Stornierung. Sie buchen direkt bei der Unterkunft.",
      "ogTitle": "Freie Zimmer und Hütten in Lappland"
    },
    "es": {
      "title": "Habitaciones y cabañas libres en Laponia a última hora",
      "h1": "Habitaciones y cabañas libres en Laponia",
      "description": "Hoteles y propietarios de cabañas de la Laponia finlandesa publican aquí sus noches libres cuando hay una cancelación. Se reserva directamente con ellos.",
      "ogTitle": "Habitaciones y cabañas libres en Laponia"
    },
    "fr": {
      "title": "Chambres et chalets disponibles en Laponie, last minute",
      "h1": "Chambres et chalets disponibles en Laponie",
      "description": "Hôtels et propriétaires de chalets en Laponie finlandaise publient ici leurs nuits libres après une annulation. Vous réservez directement auprès d’eux.",
      "ogTitle": "Chambres et chalets disponibles en Laponie"
    },
    "it": {
      "title": "Camere e baite libere in Lapponia, last minute",
      "h1": "Camere e baite libere in Lapponia",
      "description": "Hotel e proprietari di baite della Lapponia finlandese pubblicano qui le notti libere dopo una cancellazione. Si prenota direttamente con la struttura.",
      "ogTitle": "Camere e baite libere in Lapponia"
    },
    "nl": {
      "title": "Vrije kamers en huisjes in Lapland, last minute",
      "h1": "Vrije kamers en huisjes in Lapland",
      "description": "Hotels en verhuurders van huisjes in Fins Lapland plaatsen hier vrije nachten, bijvoorbeeld na een annulering. U boekt rechtstreeks bij de accommodatie.",
      "ogTitle": "Vrije kamers en huisjes in Lapland"
    },
    "pt-BR": {
      "title": "Quartos e cabanas livres na Lapônia de última hora",
      "h1": "Quartos e cabanas livres na Lapônia",
      "description": "Hotéis e donos de cabanas da Lapônia finlandesa publicam aqui as noites livres quando há um cancelamento. Você reserva diretamente com a hospedagem.",
      "ogTitle": "Quartos e cabanas livres na Lapônia"
    },
    "ja": {
      "title": "ラップランドの直前空室｜ホテルとコテージ",
      "h1": "ラップランドの直前空室",
      "description": "フィンランド・ラップランドのホテルやコテージが、キャンセルなどで空いた日を直接掲載します。予約は宿泊施設に直接行います。",
      "ogTitle": "ラップランドの直前空室"
    },
    "ko": {
      "title": "라플란드 막판 빈 객실, 호텔과 통나무집",
      "h1": "라플란드 막판 빈 객실",
      "description": "핀란드 라플란드의 호텔과 통나무집 주인이 예약 취소 등으로 비게 된 날짜를 직접 올립니다. 예약은 숙소에 직접 합니다.",
      "ogTitle": "라플란드 막판 빈 객실"
    },
    "zh-CN": {
      "title": "拉普兰近期空房｜酒店与木屋",
      "h1": "拉普兰近期空房",
      "description": "芬兰拉普兰的酒店和木屋主人在这里直接发布因取消预订等原因空出的日期。您直接向住宿方预订，无需通过我们。",
      "ogTitle": "拉普兰近期空房"
    }
  }
,
  "/activities/": {
    "fi": {
      "title": "Viime hetken retket Lapissa. Vapaat paikat",
      "h1": "Viime hetken retket Lapissa",
      "description": "Vapaat retkipaikat Lapissa. Näet lähtöajan, keston ja hinnan ennen kuin varaat. Lähdöt tulevat suoraan järjestäjien varauskalentereista.",
      "ogTitle": "Viime hetken retket Lapissa"
    },
    "en": {
      "title": "Last Minute Lapland Tours With Places Left",
      "h1": "Last Minute Lapland Tours",
      "description": "Open places on tours in Finnish Lapland. You see the departure time, duration and price before you book. Departures come from the operators' calendars.",
      "ogTitle": "Last Minute Lapland Tours"
    },
    "sv": {
      "title": "Sista minuten-turer i Lappland. Lediga platser",
      "h1": "Sista minuten-turer i Lappland",
      "description": "Lediga platser på turer i finska Lappland. Du ser avgångstid, längd och pris innan du bokar. Avgångarna hämtas från arrangörernas kalendrar.",
      "ogTitle": "Sista minuten-turer i Lappland"
    },
    "de": {
      "title": "Last-Minute-Touren in Lappland. Freie Plätze",
      "h1": "Last-Minute-Touren in Lappland",
      "description": "Freie Plätze bei Touren in Finnisch-Lappland. Startzeit, Dauer und Preis sehen Sie vor der Buchung. Die Termine stammen aus den Kalendern der Veranstalter.",
      "ogTitle": "Last-Minute-Touren in Lappland"
    },
    "es": {
      "title": "Excursiones de última hora en Laponia. Plazas libres",
      "h1": "Excursiones de última hora en Laponia",
      "description": "Plazas libres en excursiones de la Laponia finlandesa. Verá la hora de salida, la duración y el precio antes de reservar, según el calendario del organizador.",
      "ogTitle": "Excursiones de última hora en Laponia"
    },
    "fr": {
      "title": "Excursions de dernière minute en Laponie. Places libres",
      "h1": "Excursions de dernière minute en Laponie",
      "description": "Places libres pour des excursions en Laponie finlandaise. Horaire, durée et prix sont affichés avant la réservation, selon le calendrier de l’organisateur.",
      "ogTitle": "Excursions de dernière minute en Laponie"
    },
    "it": {
      "title": "Escursioni last minute in Lapponia. Posti liberi",
      "h1": "Escursioni last minute in Lapponia",
      "description": "Posti liberi per escursioni nella Lapponia finlandese. Orario, durata e prezzo si vedono prima di prenotare e arrivano dal calendario dell’organizzatore.",
      "ogTitle": "Escursioni last minute in Lapponia"
    },
    "nl": {
      "title": "Lastminute-excursies in Lapland. Vrije plekken",
      "h1": "Lastminute-excursies in Lapland",
      "description": "Vrije plekken op excursies in Fins Lapland. U ziet de vertrektijd, de duur en de prijs voordat u boekt. De tijden komen uit de kalender van de organisator.",
      "ogTitle": "Lastminute-excursies in Lapland"
    },
    "pt-BR": {
      "title": "Passeios de última hora na Lapônia. Vagas livres",
      "h1": "Passeios de última hora na Lapônia",
      "description": "Vagas livres em passeios na Lapônia finlandesa. Você vê o horário de saída, a duração e o preço antes de reservar, direto do calendário do operador.",
      "ogTitle": "Passeios de última hora na Lapônia"
    },
    "ja": {
      "title": "ラップランド現地ツアーの直前空き枠｜出発時刻と料金",
      "h1": "ラップランド現地ツアーの直前空き枠",
      "description": "フィンランド・ラップランドの現地ツアーの空き枠です。出発時刻、所要時間、料金を予約前に確認できます。情報は運営会社の予約カレンダーから読み込みます。",
      "ogTitle": "ラップランド現地ツアーの直前空き枠"
    },
    "ko": {
      "title": "라플란드 투어 막판 빈자리, 출발 시간과 가격",
      "h1": "라플란드 투어 막판 빈자리",
      "description": "핀란드 라플란드 현지 투어의 빈자리입니다. 출발 시간과 소요 시간, 가격을 예약 전에 확인할 수 있으며 정보는 투어 업체의 예약 캘린더에서 가져옵니다.",
      "ogTitle": "라플란드 투어 막판 빈자리"
    },
    "zh-CN": {
      "title": "拉普兰活动近期余位｜出发时间与价格",
      "h1": "拉普兰活动近期余位",
      "description": "芬兰拉普兰当地行程目前的余位。预订前可以看到出发时间、时长和价格，信息直接来自各家运营方的预订日历。",
      "ogTitle": "拉普兰活动近期余位"
    }
  }
};
