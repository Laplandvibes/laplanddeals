import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';
import { useLang } from '../i18n/useLang';
import { trackNewsletterSignup } from '../lib/analytics';

/**
 * Verkoston yhteinen uutiskirjekortti (Vesa 23.12.2026: sama kaikilla sivustoilla, sääntö 118). Sivusto valitsee vain johdannon aiheen ja yläreunan värin, joka on sama kuin yllä olevassa tummassa osiossa.
 * Otsikko, nappi, kuva, suostumus ja mitat tulevat yhteisestä osasta (lv-ops shared/uutiskirje), eikä niitä muuteta täällä.
 * Lähdetunnus `laplanddeals-section` pysyy samana, jotta tilausluvut jatkuvat. Kortti on sivun viimeinen osio. Ei lupauksia hälytyksistä.
 */
const JOHDANTO = {
  en: 'A good deal takes you to the right place at the right time. I tell you what to book when, and where to find a good price.',
  fi: 'Hyvä tarjous vie oikeaan paikkaan oikeaan aikaan. Kerron, mitä kannattaa varata milloinkin ja mistä hyvän hinnan löytää.',
  de: 'Ein gutes Angebot bringt Sie zur richtigen Zeit an den richtigen Ort. Ich sage Ihnen, was Sie wann buchen sollten und wo Sie einen guten Preis finden.',
  ja: '本当にお得な情報は、ぴったりの場所へ、ちょうどいい時期に導いてくれます。何をいつ予約するとよいか、お手頃な料金がどこで見つかるかをお伝えします。',
  es: 'Una buena oferta lleva al lugar indicado en el momento justo. Le digo qué conviene reservar y cuándo, y dónde encontrar un buen precio.',
  'pt-BR': 'Uma boa oferta leva você ao lugar certo na hora certa. Mostro o que compensa reservar em cada época do ano e onde encontrar um bom preço.',
  'zh-CN': '好优惠能带你在对的时间去到对的地方。什么时候该订什么、在哪里能找到好价格，我会告诉你。',
  ko: '좋은 특가는 딱 맞는 때에 딱 맞는 곳으로 데려다줍니다. 언제 무엇을 예약할지, 좋은 가격은 어디서 찾을 수 있는지 알려드립니다.',
  fr: 'Un bon plan, c\'est celui qui vous emmène au bon endroit, au bon moment. Je vous dis quoi réserver et quand, et où dénicher un prix intéressant.',
  it: 'Una buona offerta porta nel posto giusto al momento giusto. Le dico cosa conviene prenotare e quando, e dove trovare un buon prezzo.',
  nl: 'Een goede aanbieding brengt u op het juiste moment naar de juiste plek. Ik vertel u wat u wanneer boekt en waar u een scherpe prijs vindt.',
  sv: 'Ett bra erbjudande tar dig till rätt plats vid rätt tid. Jag visar vad det lönar sig att boka och när, och var du hittar ett bra pris.',
};

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

/** Yläväri on sama kuin yllä olevassa tummassa osiossa. Etusivun viimeinen osio on muita sivuja tummempi. */
export default function NewsletterSection({ topColor = 'var(--color-deep-night)' }: { topColor?: string }) {
  const lang = useLang();
  return (
    <UutiskirjeKortti
      siteId="laplanddeals"
      source="laplanddeals-section"
      lang={lang}
      intro={JOHDANTO}
      topColor={topColor}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={trackNewsletterSignup}
    />
  );
}
