import type { Lang } from '../i18n/useLang';
import { GYG_WORKER_LANG } from './gyg';
import { addDaysYmd, helsinkiToday, type WhenFilter } from './lastMinute';

const HOTELS_LOCALE: Record<Lang, string> = {
  en: 'en_US',
  fi: 'fi_FI',
  de: 'de_DE',
  ja: 'ja_JP',
  es: 'es_ES',
  'pt-BR': 'pt_BR',
  'zh-CN': 'zh_CN',
  ko: 'ko_KR',
  fr: 'fr_FR',
  it: 'it_IT',
  nl: 'nl_NL',
  sv: 'sv_SE',
};

/** Samat päivät kuin kävijän valinta: hotellit saavat checkin/checkout-parametrit. */
export function alternativeDates(when: WhenFilter, now: number): { checkin: string; checkout: string } | null {
  const today = helsinkiToday(now);
  if (when === 'today') return { checkin: today, checkout: addDaysYmd(today, 1) };
  if (when === 'tomorrow') {
    const checkin = addDaysYmd(today, 1);
    return { checkin, checkout: addDaysYmd(today, 2) };
  }
  if (when === 'week') return { checkin: today, checkout: addDaysYmd(today, 7) };
  return null;
}

export function alternativeLinks(lang: Lang, place: string, when: WhenFilter, now: number) {
  const dates = alternativeDates(when, now);
  const hotel = new URLSearchParams({
    sid: 'laplanddeals_alt_hotels',
    ss: place ? `${place}, Finland` : 'Lapland, Finland',
    locale: HOTELS_LOCALE[lang],
  });
  if (dates) {
    hotel.set('checkin', dates.checkin);
    hotel.set('checkout', dates.checkout);
  }
  const tours = new URLSearchParams({
    sid: 'laplanddeals_alt_tours',
    q: `${place || 'Lapland'} Lapland tours`,
  });
  const gygLang = GYG_WORKER_LANG[lang];
  if (gygLang) tours.set('language', gygLang);
  if (dates) {
    tours.set('date_from', dates.checkin);
    tours.set('date_to', dates.checkout);
  }
  return {
    hotels: `https://go.laplandvibes.com/go/hotels?${hotel.toString()}`,
    tours: `https://go.laplandvibes.com/go/activities?${tours.toString()}`,
  };
}
