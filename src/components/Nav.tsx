import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import EcosystemMenu from '../shared/EcosystemMenu';
import '../shared/uusiIlme/ylapalkki.css';
import { useLang, useLocalePath, pick } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { DEALS_UI } from '../locales/dealsUi';
import LanguageSwitcher from '../i18n/LanguageSwitcher';

const samePath = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].nav;
  const ui = DEALS_UI[lang];

  // Puhelimen valikko: valikko vierii itse, sivu ei vieri alla (Vesa 2.1.2027). Escape sulkee, ja leveäksi käännetty ruutu vapauttaa sivun.
  useEffect(() => {
    if (!open) return;
    const ennen = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const levea = window.matchMedia('(min-width: 1280px)');
    const onLeveys = () => { if (levea.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    levea.addEventListener('change', onLeveys);
    return () => {
      document.body.style.overflow = ennen;
      document.removeEventListener('keydown', onKey);
      levea.removeEventListener('change', onLeveys);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const homeAria = pick(
    lang,
    'LaplandDeals home',
    'LaplandDeals, etusivu',
    'LaplandDeals, Startseite',
    'LaplandDeals ホーム',
    'LaplandDeals, página de inicio',
    'LaplandDeals, página inicial',
    'LaplandDeals 首页',
    'LaplandDeals 홈',
    'LaplandDeals, page d’accueil',
    'LaplandDeals, pagina iniziale',
    'LaplandDeals, startpagina',
    'LaplandDeals, startsida',
  );

  const navLinks = [
    { label: c.hotels, to: to('/hotels') },
    { label: c.activities, to: to('/activities') },
    { label: c.flights, to: to('/flights') },
    { label: c.cars, to: to('/cars') },
    { label: c.packages, to: to('/packages') },
    { label: c.summer, to: to('/summer') },
  ];

  return (
    <>
      <header className={`yp sticky top-0 z-50${scrolled ? ' yp--vieritetty' : ''}`}>
        <div className="ev-sisus lv-navrivi ld-nav-sisus">
          <div className="lv-navvasen flex shrink-0 items-center gap-3 xl:gap-5">
            <div className="lv-eco-nohint">
              <EcosystemMenu lang={lang} currentDomain="laplanddeals.com" variant="light" />
            </div>
            <div className="lv-wm-paikka">
              <Link to={to('/')} className="no-underline inline-flex items-center min-h-11" aria-label={homeAria}>
                <Logo nav />
              </Link>
            </div>
          </div>

          <nav aria-label={ui.navMenu} className="ld-nav-linkit">
            {navLinks.map((link) => {
              const active = samePath(pathname, link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className="ld-nav-linkki"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="ld-nav-oikea">
            <LanguageSwitcher tone="light" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="deals-menu"
              aria-label={open ? ui.navClose : ui.navMenu}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold sm:px-4 xl:hidden yp-nappi"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              <span className="max-sm:sr-only">{ui.navMenu}</span>
            </button>
          </div>
        </div>

        {open && (
          <div
            id="deals-menu"
            className="max-h-[calc(100vh_-_4.5rem)] supports-[height:100dvh]:max-h-[calc(100dvh_-_4.5rem)] overflow-y-auto overscroll-contain relative z-[45] border-t border-[#D5E2F0] bg-gradient-to-b from-white to-[#F1F6FC] text-[#0F172A] shadow-[0_30px_50px_-20px_rgba(0,47,108,0.5)] xl:hidden"
          >
            <nav aria-label={ui.navMenu} className="ev-sisus py-3 sm:grid sm:grid-cols-2 sm:gap-x-6">
              {navLinks.map((link) => {
                const active = samePath(pathname, link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-12 items-center border-b border-[#D5E2F0] text-base font-semibold no-underline last:border-0 ${
                      active ? 'text-[#BE185D]' : 'text-[#14325C]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-[#0F172A]/50 backdrop-blur-[2px] xl:hidden"
        />
      )}
    </>
  );
}
