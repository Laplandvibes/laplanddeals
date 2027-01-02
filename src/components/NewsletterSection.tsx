import { useLang } from '../i18n/useLang';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';
import { DEALS_UI } from '../locales/dealsUi';
import { trackNewsletterSignup } from '../lib/analytics';
import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';


export default function NewsletterSection() {
  const lang = useLang();
  const intro = DEALS_UI[lang].newsletterIntro;

  return (
    <UutiskirjeKortti
      siteId="laplanddeals"
      source="laplanddeals-section"
      lang={lang}
      intro={{ [lang]: intro }}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={() => trackNewsletterSignup('laplanddeals-section')}
    />
  );
}
