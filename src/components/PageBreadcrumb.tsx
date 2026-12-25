import Breadcrumbs from '../shared/Breadcrumbs';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';

export default function PageBreadcrumb() {
  const lang = useLang();
  const c = COPY[lang];
  const to = useLocalePath();
  const labelMap: Record<string, string> = {
    '/hotels': c.nav.hotels,
    '/activities': c.nav.activities,
    '/flights': c.nav.flights,
    '/cars': c.nav.cars,
    '/packages': c.nav.packages,
    '/summer': c.nav.summer,
    '/ruka': 'Ruka',
    '/levi': 'Levi',
  };
  return (
    <div className="ld-muru-nauha">
      <Breadcrumbs
        lang={lang}
        to={to}
        labelMap={labelMap}
        className="text-[#334155]"
        accentClassName="hover:text-[#DB2777] hover:opacity-100"
        containerClassName="ev-sisus"
      />
    </div>
  );
}
