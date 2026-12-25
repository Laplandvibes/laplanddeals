import type { Lang } from '../i18n/useLang';

/**
 * Copy for "Viime tingan retkipaikat" (components/LastMinuteTours.tsx), 7.12.2026. Written natively per language
 * (OHJE-NATIIVIKAANNOS.md): es usted / it Lei in sentences, nl u, buttons in each language's UI form. No place names:
 * the place comes from the portal as written. Counts go through the language's own plural rule.
 */
export interface LastMinuteToursCopy {
  title: string;
  lead: string;
  /** Under the list. */
  note: string;
  departs: string;
  /** Label before the tour's length. */
  duration: string;
  book: string;
  /** A company that sells in its own system (Bókun): price and spots only in its window. */
  priceInWindow: string;
  /** Read by a screen reader before the struck-through price. */
  normally: string;
  perPerson: string;
  perGroup: string;
  /** `{p}` = the price. */
  from: string;
  seatsLeft: (n: number) => string;
  showAll: (n: number) => string;
  /** The percentage badge, `{n}` = the number. */
  off: string;
}

export const LASTMINUTE_TOURS: Record<Lang, LastMinuteToursCopy> = {
  fi: {
    title: 'Viime hetken retket',
    lead: 'Retkien järjestäjät lisäävät tänne vapaat paikkansa. Vanhat ilmoitukset poistuvat itsestään.',
    note: 'Ajat ovat Suomen aikaa.',
    departs: 'Lähtö',
    duration: 'Kesto',
    book: 'Varaa paikka',
    priceInWindow: 'Hinta ja vapaat paikat näkyvät varausikkunassa',
    normally: 'Normaalihinta',
    perPerson: '/ hlö',
    perGroup: '/ ryhmä',
    from: 'alkaen {p}',
    seatsLeft: (n) => (n === 1 ? 'Vain 1 paikka jäljellä' : `Vain ${n} paikkaa jäljellä`),
    showAll: (n) => `Näytä kaikki (${n})`,
    off: '−{n} %',
  },
  en: {
    title: 'Last-minute tours',
    lead: 'Tour operators add their free places here. Old listings are removed automatically.',
    note: 'Times are Finnish time.',
    departs: 'Departs',
    duration: 'Duration',
    book: 'Book a spot',
    priceInWindow: 'See the price and free spots in the booking window',
    normally: 'Normal price',
    perPerson: '/ person',
    perGroup: '/ group',
    from: 'from {p}',
    seatsLeft: (n) => (n === 1 ? 'Only 1 spot left' : `Only ${n} spots left`),
    showAll: (n) => `Show all (${n})`,
    off: '−{n}%',
  },
  de: {
    title: 'Last-Minute-Touren',
    lead: 'Die Veranstalter tragen hier ihre freien Plätze ein. Alte Anzeigen verschwinden automatisch.',
    note: 'Alle Zeiten in finnischer Zeit.',
    departs: 'Start',
    duration: 'Dauer',
    book: 'Platz buchen',
    priceInWindow: 'Preis und freie Plätze im Buchungsfenster',
    normally: 'Normalpreis',
    perPerson: '/ Person',
    perGroup: '/ Gruppe',
    from: 'ab {p}',
    seatsLeft: (n) => (n === 1 ? 'Nur noch 1 Platz frei' : `Nur noch ${n} Plätze frei`),
    showAll: (n) => `Alle anzeigen (${n})`,
    off: '−{n} %',
  },
  sv: {
    title: 'Turer i sista minuten',
    lead: 'Arrangörerna lägger till sina lediga platser här. Gamla annonser försvinner automatiskt.',
    note: 'Tiderna anges i finsk tid.',
    departs: 'Avgång',
    duration: 'Längd',
    book: 'Boka plats',
    priceInWindow: 'Pris och lediga platser ser du i bokningsfönstret',
    normally: 'Ordinarie pris',
    perPerson: '/ person',
    perGroup: '/ grupp',
    from: 'från {p}',
    seatsLeft: (n) => (n === 1 ? 'Bara 1 plats kvar' : `Bara ${n} platser kvar`),
    showAll: (n) => `Visa alla (${n})`,
    off: '−{n} %',
  },
  fr: {
    title: 'Excursions de dernière minute',
    lead: 'Les organisateurs ajoutent ici leurs places disponibles. Les anciennes annonces disparaissent automatiquement.',
    note: 'Les horaires sont à l’heure finlandaise.',
    departs: 'Départ',
    duration: 'Durée',
    book: 'Réserver une place',
    priceInWindow: 'Prix et places libres dans la fenêtre de réservation',
    normally: 'Prix normal',
    perPerson: '/ pers.',
    perGroup: '/ groupe',
    from: 'dès {p}',
    seatsLeft: (n) => (n === 1 ? 'Plus qu’une place' : `Plus que ${n} places`),
    showAll: (n) => `Tout afficher (${n})`,
    off: '−{n} %',
  },
  it: {
    title: 'Escursioni last minute',
    lead: 'Gli organizzatori aggiungono qui i loro posti liberi. I vecchi annunci scompaiono automaticamente.',
    note: 'Gli orari sono in ora finlandese.',
    departs: 'Partenza',
    duration: 'Durata',
    book: 'Prenota un posto',
    priceInWindow: 'Prezzo e posti liberi nella finestra di prenotazione',
    normally: 'Prezzo normale',
    perPerson: '/ persona',
    perGroup: '/ gruppo',
    from: 'da {p}',
    seatsLeft: (n) => (n === 1 ? 'Ultimo posto disponibile' : `Solo ${n} posti disponibili`),
    showAll: (n) => `Mostra tutte (${n})`,
    off: '−{n}%',
  },
  es: {
    title: 'Excursiones de última hora',
    lead: 'Los organizadores añaden aquí sus plazas libres. Los anuncios antiguos desaparecen automáticamente.',
    note: 'Los horarios están en hora de Finlandia.',
    departs: 'Salida',
    duration: 'Duración',
    book: 'Reservar lugar',
    priceInWindow: 'Precio y lugares libres en la ventana de reserva',
    normally: 'Precio normal',
    perPerson: '/ persona',
    perGroup: '/ grupo',
    from: 'desde {p}',
    seatsLeft: (n) => (n === 1 ? 'Solo queda 1 lugar' : `Solo quedan ${n} lugares`),
    showAll: (n) => `Ver todas (${n})`,
    off: '−{n} %',
  },
  nl: {
    title: 'Lastminute-excursies',
    lead: 'De organisatoren zetten hier hun vrije plaatsen neer. Oude advertenties verdwijnen automatisch.',
    note: 'Alle tijden zijn in Finse tijd.',
    departs: 'Vertrek',
    duration: 'Duur',
    book: 'Plek boeken',
    priceInWindow: 'Prijs en vrije plekken ziet u in het boekingsvenster',
    normally: 'Normale prijs',
    perPerson: '/ persoon',
    perGroup: '/ groep',
    from: 'vanaf {p}',
    seatsLeft: (n) => (n === 1 ? 'Nog maar 1 plek vrij' : `Nog maar ${n} plekken vrij`),
    showAll: (n) => `Alles tonen (${n})`,
    off: '−{n}%',
  },
  'pt-BR': {
    title: 'Passeios de última hora',
    lead: 'Os organizadores adicionam aqui as vagas disponíveis. Anúncios antigos somem automaticamente.',
    note: 'Horários no fuso da Finlândia.',
    departs: 'Saída',
    duration: 'Duração',
    book: 'Reservar vaga',
    priceInWindow: 'Preço e vagas livres na janela de reserva',
    normally: 'Preço normal',
    perPerson: '/ pessoa',
    perGroup: '/ grupo',
    from: 'a partir de {p}',
    seatsLeft: (n) => (n === 1 ? 'Só resta 1 vaga' : `Só restam ${n} vagas`),
    showAll: (n) => `Ver todas (${n})`,
    off: '−{n}%',
  },
  ja: {
    title: '直前のツアー',
    lead: 'ツアー会社が空き枠をここに追加します。古い掲載情報は自動的に消えます。',
    note: '時刻はフィンランド時間です。',
    departs: '出発',
    duration: '所要時間',
    book: '予約する',
    priceInWindow: '料金と空き状況は予約画面で確認できます',
    normally: '通常料金',
    perPerson: '／1名',
    perGroup: '／1グループ',
    from: '{p}〜',
    seatsLeft: (n) => `残り${n}席`,
    showAll: (n) => `すべて表示（${n}件）`,
    off: '{n}%オフ',
  },
  'zh-CN': {
    title: '近期行程',
    lead: '旅行社在这里发布空余名额。旧信息会自动消失。',
    note: '时间均为芬兰时间。',
    departs: '出发',
    duration: '时长',
    book: '预订名额',
    priceInWindow: '价格和剩余名额请在预订窗口查看',
    normally: '原价',
    perPerson: '／人',
    perGroup: '／团',
    from: '{p}起',
    seatsLeft: (n) => `仅剩${n}个名额`,
    showAll: (n) => `查看全部（${n}）`,
    off: '省{n}%',
  },
  ko: {
    title: '직전 투어',
    lead: '투어 업체가 빈자리를 여기에 올립니다. 오래된 등록 정보는 자동으로 사라집니다.',
    note: '시간은 핀란드 현지 시간입니다.',
    departs: '출발',
    duration: '소요 시간',
    book: '자리 예약',
    priceInWindow: '가격과 남은 자리는 예약 창에서 확인하세요',
    normally: '정상가',
    perPerson: '/ 1인',
    perGroup: '/ 1그룹',
    from: '{p}부터',
    seatsLeft: (n) => `잔여 ${n}석`,
    showAll: (n) => `모두 보기 (${n})`,
    off: '{n}% 할인',
  },
};
