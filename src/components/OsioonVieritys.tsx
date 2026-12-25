import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SYOTTEET = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

/**
 * Vie osoitteen #osioon, kun selain ei tee sitä itse. React Routerin linkki vaihtaa vain osoitteen, ja toiselta
 * sivulta tultaessa etusivun osiot piirtyvät vasta latauksen jälkeen. Mitattu 25.12.2026: alaosan "Tarina" ei
 * liikuttanut sivua lainkaan, ja tietosuojasivulta valikon linkki jätti lukijan etusivun yläreunaan.
 *
 * Kohta tarkistetaan uudelleen, kun sivun korkeus muuttuu (kuvat ja mainospaikka latautuvat osion yläpuolelle),
 * kolmen sekunnin ajan tai kunnes lukija itse vierittää, koskee tai painaa näppäintä.
 */
export default function OsioonVieritys() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash.length < 2) return;
    let viety = false;
    const vie = () => {
      const osio = document.getElementById(hash.slice(1));
      if (!osio) return;
      osio.scrollIntoView({ block: 'start', behavior: viety ? 'instant' : 'auto' });
      viety = true;
    };
    const korkeus = new ResizeObserver(vie);
    const lopeta = () => {
      korkeus.disconnect();
      window.clearTimeout(ajastin);
      SYOTTEET.forEach((s) => window.removeEventListener(s, lopeta));
    };
    const ajastin = window.setTimeout(lopeta, 3000);
    SYOTTEET.forEach((s) => window.addEventListener(s, lopeta, { passive: true }));
    // Tarkkailija kutsuu vie-funktion heti kerran, joten ensimmäistä kutsua ei tarvita erikseen.
    korkeus.observe(document.body);
    return lopeta;
  }, [hash, key]);

  return null;
}
