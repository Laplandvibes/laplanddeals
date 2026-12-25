// Runs on GitHub Actions against the live preview URL to capture 390/1280/1920/2560 px screenshots
// and verify interactive filter, Back button preservation, empty state, alignment at 1920px, and intercepted newsletter POST.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
const { chromium } = req(process.env.PW_MODULE || 'playwright');

const BASE = (process.argv[2] || '').replace(/\/+$/, '');
const OUT = process.argv[3] || 'preview-shots';
if (!BASE) { console.error('Usage: node scripts/preview-verify.mjs <preview-url> [out-dir]'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const report = { base: BASE, shots: [], checks: [], failures: [] };

async function capture(name, urlPath, width, height, opts = {}) {
  const mobile = width < 700;
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: opts.locale || (urlPath === '/' || /^\/(flights|cars|packages|summer)\/?$/.test(urlPath) ? 'en-US' : 'fi-FI'),
    timezoneId: 'Europe/Helsinki',
  });
  await ctx.addInitScript(() => {
    try { localStorage.setItem('lv_locale_choice', 'x'); } catch {}
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));

  if (opts.api) await page.route('**/api/tanaan', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(opts.api) }));
  await page.goto(`${BASE}${urlPath}`, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForSelector('main h1', { timeout: 20000 });
  await page.waitForFunction(() => !document.querySelector('[data-loading]'), null, { timeout: 25000 });
  await page.waitForFunction(() => { const p = document.getElementById('lv-prerender'); return !p || getComputedStyle(p).display === 'none'; }, null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  if (!opts.keepCookie) {
    await page.getByRole('button', { name: /^(Hylkää|Vain välttämättömät|Reject|Decline|Necessary only|Only necessary|Ablehnen|拒否)/ }).first().click({ timeout: 1200 }).catch(() => {});
    await page.waitForTimeout(250);
  }

  // Force lazy images to load and decode before measuring and capturing the full page.
  await page.evaluate(async () => {
    for (const img of document.images) {
      if (img.loading === 'lazy') img.loading = 'eager';
    }
    const visible = [...document.images].filter((i) => {
      const r = i.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    });
    await Promise.all(visible.map(async (img) => {
      if (!img.complete) {
        await new Promise((resolve) => {
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 8000);
        });
      }
      try { await img.decode(); } catch {}
    }));
    await new Promise((r) => setTimeout(r, 250));
  });

  const metrics = await page.evaluate(() => {
    const de = document.documentElement;
    const overflow = de.scrollWidth > window.innerWidth + 1;
    const brokenImgs = [...document.images].filter((i) => {
      const r = i.getBoundingClientRect();
      return r.width > 1 && r.height > 1 && i.complete && i.naturalWidth === 0;
    }).map((i) => i.src);
    const navLeft = document.querySelector('header .ev-sisus')?.getBoundingClientRect().left ?? null;
    const mainLeft = document.querySelector('main .ev-sisus')?.getBoundingClientRect().left ?? null;
    const h1Count = document.querySelectorAll('h1').length;
    return { overflow, scrollWidth: de.scrollWidth, innerWidth: window.innerWidth, brokenImgs, navLeft, mainLeft, h1Count };
  });

  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 82, fullPage: !opts.aboveFold });
  report.shots.push({ name, urlPath, width, height, ...metrics, errs });
  if (metrics.overflow) report.failures.push(`${name}: horizontal overflow ${metrics.scrollWidth} > ${metrics.innerWidth}`);
  if (metrics.brokenImgs.length) report.failures.push(`${name}: broken images ${metrics.brokenImgs.join(', ')}`);
  if (metrics.h1Count !== 1) report.failures.push(`${name}: h1Count=${metrics.h1Count}`);
  if (width >= 1280 && metrics.navLeft !== null && metrics.mainLeft !== null && Math.abs(metrics.navLeft - metrics.mainLeft) > 2) {
    report.failures.push(`${name}: navLeft ${metrics.navLeft} != mainLeft ${metrics.mainLeft}`);
  }
  if (errs.length) report.failures.push(`${name}: pageerror ${errs[0]}`);
  await ctx.close();
}

// 1. Kuvat. Etusivu näyttää oikeat lähdöt järjestäjien kalentereista, koetarjoukset vain osoitteella ?demo=1.
const VIRHE = { luettu: new Date().toISOString(), lahdot: [], luetut: [], saa: {}, revontulet: {} };
const TYHJA = '/fi/?dest=Saariselk%C3%A4&kind=tour';
const KUVAT = [
  ...[[390, 844], [1280, 800], [1920, 1000], [2560, 1270]].flatMap(([w, h]) => [
    [`home-fi-${w}`, '/fi/', w, h], [`home-fi-hero-${w}`, '/fi/', w, h, { aboveFold: true }],
  ]),
  ['home-fi-cookie-390', '/fi/', 390, 844, { aboveFold: true, keepCookie: true }],
  ['home-fi-tyhja-390', TYHJA, 390, 844], ['home-fi-tyhja-1280', TYHJA, 1280, 800],
  ['home-fi-virhe-1280', '/fi/?kind=tour', 1280, 800, { api: VIRHE }],
  ['home-fi-levi-1280', '/fi/?dest=Levi', 1280, 800], ['home-fi-levi-390', '/fi/?dest=Levi', 390, 844],
  ['home-fi-koe-390', '/fi/?demo=1', 390, 844], ['home-fi-koe-1280', '/fi/?demo=1', 1280, 800],
  ['home-fi-koe-1920', '/fi/?demo=1', 1920, 1000], ['home-fi-koe-2560', '/fi/?demo=1', 2560, 1270],
  ['home-en-1280', '/', 1280, 800], ['home-en-390', '/', 390, 844], ['home-de-1280', '/de/', 1280, 800], ['home-ja-1280', '/ja/', 1280, 800],
  ...['hotels', 'activities'].flatMap((p) => [[390, 844], [1280, 800], [1920, 1000], [2560, 1270]].map(([w, h]) => [`${p}-fi-${w}`, `/fi/${p}/`, w, h])),
  ['levi-fi-1280', '/fi/levi/', 1280, 800], ['ruka-fi-390', '/fi/ruka/', 390, 844],
  ['levi-fi-390', '/fi/levi/', 390, 844], ['home-fi-huoneet-390', '/fi/?kind=room&when=tomorrow', 390, 844],
  ...['flights', 'cars', 'packages', 'summer'].flatMap((p) => [
    ...[390, 1280, 1920, 2560].map((w) => [`${p}-fi-${w}`, `/fi/${p}/`, w, w === 390 ? 844 : w === 1280 ? 800 : w === 1920 ? 1000 : 1270]),
    [`${p}-en-1280`, `/${p}/`, 1280, 800, { locale: 'en-US' }],
  ]),
];
// Neljä sivua kerrallaan: sama tarkistus lyhyemmässä ajassa.
{
  const jono = [...KUVAT];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let k = jono.shift(); k; k = jono.shift()) {
      try { await capture(...k); } catch (e) { report.failures.push(`${k[0]}: ${String(e).split('\n')[0]}`); }
    }
  }));
}

// 2. Toiminnot: luvut ovat samat kuin rajapinnassa, valinnat rajaavat, takaisin-nappi säilyttää ne, vanhaa lukua ei näytetä.
{
  const uusi = async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'fi-FI', timezoneId: 'Europe/Helsinki' });
    await ctx.addInitScript(() => { try { localStorage.setItem('lv_locale_choice', 'x'); } catch {} });
    return { ctx, page: await ctx.newPage() };
  };
  const avaa = async (page, polku) => {
    await page.goto(`${BASE}${polku}`, { waitUntil: 'networkidle', timeout: 45000 });
    await page.getByRole('button', { name: /^(Hylkää|Vain välttämättömät)/ }).first().click({ timeout: 1200 }).catch(() => {});
    await page.waitForFunction(() => !document.querySelector('[data-loading]'), null, { timeout: 25000 });
  };
  const vaadi = (ehto, viesti) => { if (!ehto) report.failures.push(viesti); };
  const kortit = (page) => page.locator('[data-departure-card]').evaluateAll((els) => els.map((e) => ({
    id: e.getAttribute('data-departure-card'), teksti: e.innerText.replace(/\u00a0/g, ' '), href: e.querySelector('a').getAttribute('href'), kuva: e.querySelector('img').getAttribute('src').split('?')[0],
    ale: !!e.querySelector('del, .ld-kortti-ale'),
  })));

  {
    const { ctx, page } = await uusi();
    const vastaus = page.waitForResponse((r) => r.url().endsWith('/api/tanaan'));
    await avaa(page, '/fi/');
    const api = await (await vastaus).json();
    const nappi = await page.locator('.ld-hakunappi').innerText();
    const ensin = await kortit(page);
    vaadi(api.lahdot.length > 0, 'rajapinta ei palauttanut lähtöjä');
    vaadi(ensin.length <= 9, `liikaa kortteja alussa: ${ensin.length}`);
    while (await page.locator('[data-show-more]').count()) await page.locator('[data-show-more]').click();
    const kaikki = await kortit(page);
    vaadi(nappi.includes(`(${kaikki.length})`), `napin luku "${nappi}" ei ole ${kaikki.length}`);
    vaadi(new Set(kaikki.map((k) => k.kuva)).size === kaikki.length, 'sama kuva kahdessa lähtökortissa');
    const paiva = (h) => new URL(h).searchParams.get('date_from');
    for (const k of kaikki) {
      const omat = api.lahdot.filter((l) => l.id === k.id);
      const osuu = omat.some((l) => (k.teksti.includes('Hinta näkyy varaussivulla') || k.teksti.includes(`${l.aikuinen} €`)) && k.teksti.includes(l.klo.replace(':', '.')) && (l.paikkoja === null ? k.teksti.includes('Tilaa on') : k.teksti.includes(`${l.paikkoja} paikka`)));
      vaadi(osuu, `kortti ${k.id} ei vastaa rajapintaa: ${k.teksti.replace(/\n/g, ' | ')}`);
      vaadi(k.href === `https://go.laplandvibes.com/go/activities/fi-fi/-t${k.id}/?sid=laplanddeals_open_t${k.id}&date_from=${paiva(k.href)}&date_to=${paiva(k.href)}` && omat.some((l) => l.pv === paiva(k.href)), `linkki ${k.href}`);
      vaadi(!k.ale, `alennusmerkki lähtökortissa ${k.id}`);
    }
    vaadi((await page.locator('[data-offer-card]').count()) === 0, 'koetarjous näkyy ilman ?demo=1');
    vaadi((await page.locator('[data-stay-card]').count()) === 6, 'majoituskortteja ei ole kuusi');
    vaadi((await page.locator('[data-empty-state]').count()) === 0, 'tyhjän listan laatikko näkyy, vaikka lähtöjä on');

    await page.selectOption('select[data-filter="when"]', 'tomorrow');
    await page.selectOption('select[data-filter="dest"]', 'Rovaniemi');
    const huominen = await page.evaluate(() => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki' }).format(Date.now() + 86400000));
    const roi = await kortit(page);
    vaadi(roi.every((k) => k.teksti.includes('Rovaniemi') && api.lahdot.some((l) => l.id === k.id && l.pv === huominen)), 'huominen ja Rovaniemi eivät rajaa');
    const majoitus = await page.locator('[data-stay-card] a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    vaadi(majoitus.length === 1 && majoitus[0].includes(`checkin=${huominen}`) && majoitus[0].includes('ss=Rovaniemi'), `majoituslinkki ${majoitus}`);

    await page.locator('header a[href="/fi/hotels/"]').first().click();
    await page.waitForURL('**/fi/hotels/**');
    await page.waitForFunction(() => document.querySelector('[data-lastminute="room"]'), null, { timeout: 15000 });
    vaadi((await page.locator('[data-departure-card]').count()) === 0, 'retkiä hotellisivulla');
    await page.goBack();
    await page.waitForFunction(() => document.querySelector('.ld-hakunappi'));
    const takaisin = [await page.locator('select[data-filter="when"]').inputValue(), await page.locator('select[data-filter="dest"]').inputValue()];
    vaadi(takaisin.join() === 'tomorrow,Rovaniemi', `takaisin-nappi hukkasi valinnat: ${takaisin}`);

    await page.selectOption('select[data-filter="dest"]', 'Saariselkä');
    await page.selectOption('select[data-filter="kind"]', 'tour');
    const tyhja = await page.locator('[data-empty-state]').innerText();
    vaadi(/Seuraava vapaa lähtö on /.test(tyhja), `lähin päivä puuttuu: ${tyhja}`);
    await page.locator('[data-show-nearest]').click();
    vaadi((await page.locator('[data-departure-card]').count()) > 0, 'lähimmän päivän nappi ei tuonut lähtöjä');

    // Uutiskirje: pyyntö pysäytetään, joten oikeaa viestiä ei lähde.
    let kirje = null;
    await page.route('**/functions/v1/send-welcome-email', async (route) => { kirje = route.request().postDataJSON(); await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
    const kentta = page.locator('.lvuk input[type="email"]');
    await kentta.scrollIntoViewIfNeeded();
    await kentta.fill('testi@esimerkki.fi');
    await page.locator('.lvuk input[type="checkbox"]').check();
    await page.locator('.lvuk button[type="submit"]').click();
    await page.waitForTimeout(400);
    vaadi(kirje?.email === 'testi@esimerkki.fi', 'uutiskirjeen pyyntö ei lähtenyt');
    report.checks.push({ luettu: api.luettu, lahtoja: api.lahdot.length, luetut: api.luetut.length, nappi, kortteja: kaikki.length, huomennaRovaniemi: roi.length, takaisin, tyhja });
    await ctx.close();

    // Vanha luku (16 min) ja kalenterivirhe: ei yhtään korttia eikä lukua.
    await Promise.all([['vanha', { ...api, luettu: new Date(Date.now() - 16 * 60000).toISOString() }], ['virhe', VIRHE]].map(async ([nimi, body]) => {
      const u = await uusi();
      await u.page.route('**/api/tanaan', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) }));
      await avaa(u.page, '/fi/');
      vaadi((await u.page.locator('[data-departure-card]').count()) === 0, `${nimi}: kortteja näkyy`);
      vaadi((await u.page.locator('[data-empty-state="error"]').count()) === 1, `${nimi}: virheteksti puuttuu`);
      vaadi(!/\(\d+\)/.test(await u.page.locator('.ld-hakunappi').innerText()), `${nimi}: napissa on luku`);
      await u.ctx.close();
    }));
  }
  {
    const { ctx, page } = await uusi();
    await avaa(page, '/fi/?demo=1');
    const jarjestys = await page.locator('.ld-korttirivi').first().locator('> li').evaluateAll((els) => els.map((e) => (e.hasAttribute('data-offer-card') ? 'a' : 'l')).join(''));
    vaadi(/^a{6}l{1,3}$/.test(jarjestys), `alennetut eivät ole ensin: ${jarjestys}`);
    report.checks.push({ jarjestys });
    await ctx.close();
  }
}

// 3. Slow 4G: raw prerender text must not be visible to a JS browser.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fi-FI', timezoneId: 'Europe/Helsinki' });
  await ctx.addInitScript(() => {
    window.__rawVisibleMs = null;
    window.__appMs = null;
    const check = () => {
      const el = document.getElementById('lv-prerender');
      if (el && window.__rawVisibleMs === null) {
        const cs = getComputedStyle(el);
        if (cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0') window.__rawVisibleMs = Math.round(performance.now());
      }
      if (window.__appMs === null && document.querySelector('main h1')) window.__appMs = Math.round(performance.now());
    };
    setInterval(check, 20);
  });
  const page = await ctx.newPage();
  const client = await ctx.newCDPSession(page);
  await client.send('Network.enable');
  await client.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8, cacheDisabled: false });
  await page.goto(`${BASE}/fi/`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('main h1', { timeout: 45000 });
  await page.waitForTimeout(1200);
  const slow = await page.evaluate(() => ({ rawVisibleMs: window.__rawVisibleMs, appMs: window.__appMs, loadMs: Math.round(performance.now()) }));
  report.slow4g = slow;
  if (slow.rawVisibleMs !== null && slow.rawVisibleMs > 1000) report.failures.push(`slow 4G raw text visible ${slow.rawVisibleMs} ms`);
  await ctx.close();
}

// 4. Palvelimen noindex ja sivukartta: kolme sivua ovat noindex-otsakkeella ja poissa sivukartasta vain, kun paikkoja on alle kolme.
{
  const sm = await fetch(`${BASE}/sitemap.xml`).then((r) => r.text());
  for (const p of ['/hotels/', '/ruka/', '/levi/']) {
    const r = await fetch(`${BASE}${p}`, { headers: { 'user-agent': 'laplanddeals-preview-verify' } });
    const header = r.headers.get('x-robots-tag') || '';
    const lvNoindex = r.headers.get('x-lv-noindex') === '1';
    const html = await r.text();
    const meta = /<meta[^>]*name=["']robots["'][^>]*>/i.exec(html)?.[0] || '';
    const inSitemap = sm.includes(`<loc>https://laplanddeals.com${p}</loc>`);
    if (/name=["']robots["'][^>]*noindex/i.test(meta)) report.failures.push(`${p}: kiinteä noindex staattisessa HTML:ssä`);
    if (lvNoindex && !/noindex, follow/i.test(header)) report.failures.push(`${p}: X-Robots-Tag noindex puuttuu (${header || 'tyhjä'})`);
    if (lvNoindex === inSitemap) report.failures.push(`${p}: noindex ja sivukartta ovat ristiriidassa (noindex=${lvNoindex}, sitemap=${inSitemap})`);
    report.checks.push({ robots: p, header, meta, lvNoindex, inSitemap });
  }
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
console.log('SUMMARY:', report.shots.length, 'shots,', report.failures.length, 'failures');
if (report.failures.length) {
  console.error('FAILURES:\n' + report.failures.join('\n'));
  process.exit(1);
}
