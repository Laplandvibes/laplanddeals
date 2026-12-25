import { useLang } from '../i18n/useLang';
import { DEALS_UI } from '../locales/dealsUi';
import { departuresCopy } from '../locales/departures';
import { DEPARTURE_PHOTOS } from '../data/departurePhotos';
import { ORGANISERS, type DepartureCard as Card } from '../lib/departures';
import { naytettavaHinta } from '../shared/tanaan/gygHinnat';
import { gygDeepLink } from '../lib/gyg';
import { formatDuration, formatEur, formatStart } from '../lib/lastMinute';
import type { Lang } from '../i18n/useLang';

const eur = (n: number, lang: Lang) => formatEur(Math.round(n * 100), lang);

/** Vapaa lähtö järjestäjän kalenterista. Sama kortti kuin tarjouksella, mutta ilman alennusta, koska hinta on järjestäjän normaalihinta. */
export default function DepartureCard({ card, index, now }: { card: Card; index: number; now: number }) {
  const lang = useLang();
  const ui = DEALS_UI[lang];
  const t = departuresCopy(lang);
  const { retki, lahto } = card;
  const photo = DEPARTURE_PHOTOS[retki.id];
  const name = t.names[retki.id];
  const sep = lang === 'ja' || lang === 'zh-CN' ? '、' : ', ';
  const when = (ms: number) => formatStart(new Date(ms).toISOString(), lang);
  const [next] = card.others;
  const price = naytettavaHinta(lahto, now);

  return (
    <li className="ld-kortti" data-departure-card={retki.id}>
      <div className="ld-kortti-kuva">
        <img src={photo.src} alt="" width={photo.width} height={photo.height} loading={index < 3 ? 'eager' : 'lazy'} decoding="async" style={photo.pos ? { objectPosition: photo.pos } : undefined} />
      </div>
      <div className="ld-kortti-runko">
        <h3 className="ld-kortti-otsikko">{name}</h3>
        <div className="ld-kortti-meta">
          <span className="ld-kortti-laji">{ui.board.tourTag}</span>
          <span>{card.dest}</span>
        </div>
        <p className="ld-kortti-ala">{ORGANISERS[retki.id]}</p>

        <dl className="ld-tiedot">
          <div className="ld-tieto-rivi">
            <dt>{ui.board.whenRow}</dt>
            <dd>{when(card.start)}{sep}{formatDuration(retki.kesto, lang)}</dd>
          </div>
          <div className="ld-tieto-rivi">
            <dt>{ui.board.seatsRow}</dt>
            <dd className={lahto.paikkoja !== null && lahto.paikkoja <= 3 ? 'ld-paikat-niukka' : undefined}>
              {lahto.paikkoja === null ? t.seatsOpen : t.seats(lahto.paikkoja)}
            </dd>
          </div>
          {next && (
            <div className="ld-tieto-rivi">
              <dt>{t.others}</dt>
              <dd>{t.othersValue(when(next.start), card.others.length - 1)}</dd>
            </div>
          )}
        </dl>

        <div className="ld-kortti-pohja">
          <div className="ld-hintarivi">
            {price !== null ? (
              <>
                <span className="ld-hinta-nyt">{eur(price, lang)}</span>
                <span className="ld-hinta-yksikko">{card.day === 0 ? `${t.orLess}${sep}` : ''}{t.adult}</span>
              </>
            ) : (
              <p className="ld-hinta-ikkuna">{t.priceAtBooking}</p>
            )}
          </div>
          {retki.vahintaan && <p className="ld-muut-hintahuomio">{t.minGroup.replace('{n}', String(retki.vahintaan))}</p>}
          <a
            className="ld-varaa-nappi"
            href={gygDeepLink(`-t${retki.id}`, `laplanddeals_open_t${retki.id}`, lang) + `&date_from=${lahto.pv}&date_to=${lahto.pv}`}
            target="_blank"
            rel="sponsored nofollow noopener"
            aria-label={t.bookLabel.replace('{name}', name)}
            data-umami-event="lastminute_click"
            data-umami-event-surface="deals"
            data-umami-event-kind="departure"
            data-umami-event-offer={retki.id}
          >
            {t.book}
          </a>
          <p className="ld-kumppani">{t.partner}</p>
        </div>
      </div>
    </li>
  );
}
