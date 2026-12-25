import { ExternalLink } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import { departuresCopy } from '../locales/departures';
import { alternativeLinks } from '../lib/alternatives';
import { stayPlaces } from '../lib/stayPlaces';
import type { OfferFilter } from '../lib/lastMinute';

/** Majoitus paikkakunnittain: haku kumppanin sivulla valituille päiville. Ei hintaa eikä huonemäärää, koska niitä ei ole luettu. */
export default function StayCards({ filter, now }: { filter: OfferFilter; now: number }) {
  const lang = useLang();
  const t = departuresCopy(lang);
  const places = stayPlaces(filter.dest);
  return (
    <div className="ld-muut-paikat" data-stays>
      <h3 className="ld-muut-paikat-otsikko">{t.staysTitle}</h3>
      {filter.when !== 'all' && <p className="ld-muut-johdanto">{t.staysLead}</p>}
      <ul className="ld-korttirivi ld-majoitus" data-count={places.length}>
        {places.map((p) => (
          <li key={p.name} className="ld-kortti" data-stay-card={p.name}>
            {p.photo && (
              <div className="ld-kortti-kuva">
                <img src={p.photo.src} alt="" width={p.photo.width} height={p.photo.height} loading="lazy" decoding="async" />
              </div>
            )}
            <div className="ld-kortti-runko">
              <h4 className="ld-kortti-otsikko">{p.name}</h4>
              <p className="ld-kortti-ala">{t.staysNote}</p>
              <div className="ld-kortti-pohja">
                <a
                  className="ev-nappi ev-nappi--toinen ld-majoitus-nappi"
                  href={alternativeLinks(lang, p.search, filter.when, now).hotels}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  aria-label={`${t.staysCta}, ${p.name}`}
                  data-umami-event="lastminute_alt_click"
                  data-umami-event-kind="hotels"
                >
                  {t.staysCta}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
