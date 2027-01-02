import SharedNewsletterPopup from '../shared/NewsletterPopup';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';
import { POPUP_COPY } from './newsletterPopupSite';
import { trackNewsletterSignup } from '../lib/analytics';
import { useLang } from '../i18n/useLang';


export default function NewsletterPopup() {
  const lang = useLang() as 'en' | 'fi' | 'de' | 'ja' | 'es' | 'pt-BR' | 'zh-CN' | 'ko' | 'fr' | 'it' | 'nl' | 'sv';
  return (
    <SharedNewsletterPopup
      copy={POPUP_COPY}
      siteId="laplanddeals"
      brandWord="DEALS"
      lang={lang}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={(s) => trackNewsletterSignup(s)}
    />
  );
}
