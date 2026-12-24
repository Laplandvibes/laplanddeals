import { useLang } from '../i18n/useLang';
import { DEALS_UI } from '../locales/dealsUi';
import { trackNewsletterSignup } from '../lib/analytics';
import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? '';
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? '';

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
