import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// Verkoston uusi ilme (hubin malli): fontti ja etusivun järjestelmä yhteisistä osista, sivuston omat osiot ld.css:ssä.
import './shared/uusiIlme/fontti.css';
import './shared/uusiIlme/osat.css';
import './ld.css';
import './alasivut.css';
import App from './App.tsx';
import { adoptPrerenderedHead } from './shared/seo/adoptPrerenderedHead';

adoptPrerenderedHead();

window.addEventListener('vite:preloadError', (e) => {
  const avain = 'lv_chunk_reloaded';
  try {
    if (Date.now() - Number(sessionStorage.getItem(avain) || 0) < 30000) return;
    sessionStorage.setItem(avain, String(Date.now()));
  } catch {
    return;
  }
  e.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
