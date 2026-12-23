import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplanddeals.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplanddeals_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplanddeals.com',
  palvelut: {
    googleAnalytics: 'G-VDS011Y67X',
    getYourGuide: 'VRMKD7N',
  },
};
