import type { Lang } from '../i18n/useLang';

export interface DealsAltCopy {
  title: string;
  hotelsTitle: string;
  toursTitle: string;
  hotelsBody: string;
  toursBody: string;
  priceNote: string;
  cta: string;
}

/** Oikeat varauskanavien haut, kun yrittäjien omia tarjouksia on alle kolme (Hero 25.12.2026). */
export const DEALS_ALT: Record<Lang, DealsAltCopy> = {
  fi: {
    title: 'Muut vapaat paikat samoille päiville',
    hotelsTitle: 'Hotellit ja mökit',
    toursTitle: 'Retket ja aktiviteetit',
    hotelsBody: 'Hae vapaat huoneet ja mökit valitusta paikasta samoille päiville.',
    toursBody: 'Hae retket ja aktiviteetit valitusta paikasta samoille päiville.',
    priceNote: 'Hinta ja vapaat paikat näkyvät varaussivulla.',
    cta: 'Avaa varaussivu',
  },
  en: {
    title: 'More places available for the same dates',
    hotelsTitle: 'Hotels and cabins',
    toursTitle: 'Tours and activities',
    hotelsBody: 'Search free rooms and cabins in the selected place for the same dates.',
    toursBody: 'Search tours and activities in the selected place for the same dates.',
    priceNote: 'Price and availability are shown on the booking page.',
    cta: 'Open booking page',
  },
  sv: {
    title: 'Fler lediga platser för samma dagar',
    hotelsTitle: 'Hotell och stugor',
    toursTitle: 'Turer och aktiviteter',
    hotelsBody: 'Sök lediga rum och stugor på den valda platsen för samma dagar.',
    toursBody: 'Sök turer och aktiviteter på den valda platsen för samma dagar.',
    priceNote: 'Pris och lediga platser visas på bokningssidan.',
    cta: 'Öppna bokningssidan',
  },
  de: {
    title: 'Weitere freie Plätze für dieselben Tage',
    hotelsTitle: 'Hotels und Hütten',
    toursTitle: 'Touren und Aktivitäten',
    hotelsBody: 'Suchen Sie freie Zimmer und Hütten am gewählten Ort für dieselben Tage.',
    toursBody: 'Suchen Sie Touren und Aktivitäten am gewählten Ort für dieselben Tage.',
    priceNote: 'Preis und freie Plätze werden auf der Buchungsseite angezeigt.',
    cta: 'Buchungsseite öffnen',
  },
  fr: {
    title: 'D’autres places libres pour les mêmes jours',
    hotelsTitle: 'Hôtels et chalets',
    toursTitle: 'Excursions et activités',
    hotelsBody: 'Recherchez des chambres et chalets libres dans le lieu choisi pour les mêmes dates.',
    toursBody: 'Recherchez des excursions et activités dans le lieu choisi pour les mêmes dates.',
    priceNote: 'Le prix et les places libres sont affichés sur la page de réservation.',
    cta: 'Ouvrir la page de réservation',
  },
  es: {
    title: 'Más plazas libres para los mismos días',
    hotelsTitle: 'Hoteles y cabañas',
    toursTitle: 'Excursiones y actividades',
    hotelsBody: 'Busque habitaciones y cabañas libres en el lugar seleccionado para las mismas fechas.',
    toursBody: 'Busque excursiones y actividades en el lugar seleccionado para las mismas fechas.',
    priceNote: 'El precio y las plazas libres se muestran en la página de reserva.',
    cta: 'Abrir página de reserva',
  },
  it: {
    title: 'Altre place libere per gli stessi giorni',
    hotelsTitle: 'Hotel e baite',
    toursTitle: 'Escursioni e attività',
    hotelsBody: 'Cerca camere e baite libere nella località scelta per le stesse date.',
    toursBody: 'Cerca escursioni e attività nella località scelta per le stesse date.',
    priceNote: 'Prezzo e posti liberi sono indicati nella pagina di prenotazione.',
    cta: 'Apri pagina di prenotazione',
  },
  nl: {
    title: 'Meer vrije plekken voor dezelfde dagen',
    hotelsTitle: 'Hotels en huisjes',
    toursTitle: 'Excursies en activiteiten',
    hotelsBody: 'Zoek vrije kamers en huisjes op de gekozen plek voor dezelfde data.',
    toursBody: 'Zoek excursies en activiteiten op de gekozen plek voor dezelfde data.',
    priceNote: 'Prijs en vrije plekken worden op de boekingspagina getoond.',
    cta: 'Boekingspagina openen',
  },
  'pt-BR': {
    title: 'Mais vagas livres para os mesmos dias',
    hotelsTitle: 'Hotéis e cabanas',
    toursTitle: 'Passeios e atividades',
    hotelsBody: 'Busque quartos e cabanas livres no lugar selecionado para as mesmas datas.',
    toursBody: 'Busque passeios e atividades no lugar selecionado para as mesmas datas.',
    priceNote: 'O preço e as vagas livres aparecem na página de reserva.',
    cta: 'Abrir página de reserva',
  },
  ja: {
    title: '同じ日程のほかの空き枠',
    hotelsTitle: 'ホテルとコテージ',
    toursTitle: 'ツアーとアクティビティ',
    hotelsBody: '選んだ場所で同じ日程の空室とコテージを探す。',
    toursBody: '選んだ場所で同じ日程のツアーとアクティビティを探す。',
    priceNote: '料金と空き状況は予約ページに表示されます。',
    cta: '予約ページを開く',
  },
  ko: {
    title: '같은 날짜의 다른 빈 자리',
    hotelsTitle: '호텔과 통나무집',
    toursTitle: '투어와 액티비티',
    hotelsBody: '선택한 지역에서 같은 날짜의 빈 객실과 통나무집을 찾아보세요.',
    toursBody: '선택한 지역에서 같은 날짜의 투어와 액티비티를 찾아보세요.',
    priceNote: '가격과 남은 자리는 예약 페이지에 표시됩니다.',
    cta: '예약 페이지 열기',
  },
  'zh-CN': {
    title: '同一日期的其他空位',
    hotelsTitle: '酒店与木屋',
    toursTitle: '活动与游览',
    hotelsBody: '查找所选地点同一日期的空房和木屋。',
    toursBody: '查找所选地点同一日期的活动和游览。',
    priceNote: '价格和空位显示在预订页面。',
    cta: '打开预订页面',
  },
};
