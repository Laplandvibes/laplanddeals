import { noindexSivuPolusta, pidetaanNoindexissa, suodataSivukartta } from '../src/shared/noindex/luvut.ts';

/**
 * Palvelimen ehto /hotels/, /ruka/ ja /levi/ -sivuille (Hero 25.12.2026):
 * - X-Robots-Tag: noindex, follow vain niin kauan kuin sivulla on alle kolme oikeaa paikkaa.
 *   Kun paikkoja on kolme, otsake jää pois itsestään, eikä staattisessa HTML:ssä ole kiinteää noindexia.
 * - /sitemap.xml jättää samat sivut pois ja lisää ne takaisin, kun ehto täyttyy.
 */
export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname.replace(/\/+$/, '') === '/sitemap.xml') {
    const vastaus = await next();
    if (!vastaus.ok) return vastaus;
    const xml = await vastaus.text();
    const suodatettu = await suodataSivukartta(xml, url.origin);
    return new Response(request.method === 'HEAD' ? null : suodatettu, {
      status: vastaus.status,
      headers: {
        'Content-Type': 'application/xml; charset=UTF-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  const sivu = noindexSivuPolusta(url.pathname);
  if (!sivu || (request.method !== 'GET' && request.method !== 'HEAD')) return next();

  const vastaus = await next();
  if (!vastaus.ok) return vastaus;
  let noindex = true;
  try {
    noindex = await pidetaanNoindexissa(sivu, url.origin);
  } catch {
    noindex = true;
  }
  if (!noindex) return vastaus;
  const headers = new Headers(vastaus.headers);
  headers.set('X-Robots-Tag', 'noindex, follow');
  headers.set('X-Lv-Noindex', '1');
  return new Response(vastaus.body, { status: vastaus.status, statusText: vastaus.statusText, headers });
}
