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
    locale: 'fi-FI',
    timezoneId: 'Europe/Helsinki',
  });
  await ctx.addInitScript(() => {
    try { localStorage.setItem('lv_locale_choice', 'x'); } catch {}
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));

  await page.goto(`${BASE}${urlPath}`, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForSelector('main h1', { timeout: 20000 });
  await page.waitForFunction(() => { const p = document.getElementById('lv-prerender'); return !p || getComputedStyle(p).display === 'none'; }, null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  if (!opts.keepCookie) {
    await page.getByRole('button', { name: /^(Hylkää|Vain välttämättömät|Reject|Decline|Ablehnen|拒否)/ }).first().click({ timeout: 1200 }).catch(() => {});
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

// 1. Core screenshots: 390, 1280, 1920, 2560 px
await capture('home-fi-390', '/fi/', 390, 844);
await capture('home-fi-hero-390', '/fi/', 390, 844, { aboveFold: true });
await capture('home-fi-1280', '/fi/', 1280, 800);
await capture('home-fi-hero-1280', '/fi/', 1280, 800, { aboveFold: true });
await capture('home-fi-hero-1920', '/fi/', 1920, 1000, { aboveFold: true });
await capture('home-fi-1920', '/fi/', 1920, 1000);
await capture('home-fi-2560', '/fi/', 2560, 1270);
await capture('home-fi-hero-2560', '/fi/', 2560, 1270, { aboveFold: true });
await capture('home-fi-cookie-390', '/fi/', 390, 844, { aboveFold: true, keepCookie: true });

// Empty state screenshots
await capture('home-fi-empty-390', '/fi/?empty=1', 390, 844);
await capture('home-fi-empty-1280', '/fi/?empty=1', 1280, 800);
await capture('home-fi-empty-1920', '/fi/?empty=1', 1920, 1000);
await capture('home-fi-empty-2560', '/fi/?empty=1', 2560, 1270);

// Other languages
await capture('home-en-1280', '/', 1280, 800);
await capture('home-de-1280', '/de/', 1280, 800);
await capture('home-ja-1280', '/ja/', 1280, 800);

// Subpages
await capture('hotels-fi-390', '/fi/hotels/', 390, 844);
await capture('hotels-fi-1280', '/fi/hotels/', 1280, 800);
await capture('hotels-fi-1920', '/fi/hotels/', 1920, 1000);
await capture('hotels-fi-2560', '/fi/hotels/', 2560, 1270);

await capture('activities-fi-390', '/fi/activities/', 390, 844);
await capture('activities-fi-1280', '/fi/activities/', 1280, 800);
await capture('activities-fi-1920', '/fi/activities/', 1920, 1000);
await capture('activities-fi-2560', '/fi/activities/', 2560, 1270);

await capture('flights-fi-1280', '/fi/flights/', 1280, 800);
await capture('cars-fi-1280', '/fi/cars/', 1280, 800);
await capture('packages-fi-1280', '/fi/packages/', 1280, 800);
await capture('summer-fi-1280', '/fi/summer/', 1280, 800);

// 2. Interactive E2E: filter updates immediately, Back button preserves selections, newsletter POST intercepted
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'fi-FI', timezoneId: 'Europe/Helsinki' });
  await ctx.addInitScript(() => { try { localStorage.setItem('lv_locale_choice', 'x'); } catch {} });
  const page = await ctx.newPage();

  // Intercept newsletter POST so no real email is sent
  let interceptedNl = null;
  await page.route('**/functions/v1/send-welcome-email', async (route) => {
    interceptedNl = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
  });

  await page.goto(`${BASE}/fi/`, { waitUntil: 'networkidle', timeout: 45000 });
  await page.getByRole('button', { name: /^(Hylkää|Vain välttämättömät)/ }).first().click({ timeout: 1200 }).catch(() => {});

  const initialCards = await page.locator('[data-offer-card]').count();
  const initialAlt = await page.locator('[data-alternative-card]').count();
  await page.selectOption('select[data-filter="kind"]', 'room');
  const roomCards = await page.locator('[data-offer-card]').count();
  const roomAlt = await page.locator('[data-alternative-card]').count();
  await page.selectOption('select[data-filter="dest"]', 'Levi');
  const leviRoomCards = await page.locator('[data-offer-card]').count();
  const altCards = await page.locator('[data-alternative-card]').count();
  const altHrefs = await page.locator('[data-alternative-card] a').evaluateAll((els) => els.map((e) => e.getAttribute('href') || ''));
  const altText = await page.locator('[data-alternatives]').innerText().catch(() => '');

  // Navigate to /fi/hotels/ and hit browser Back -> selections must persist!
  await page.locator('header a[href="/fi/hotels/"]').first().click();
  await page.waitForURL('**/fi/hotels/**');
  await page.goBack();
  await page.waitForURL('**/fi/**');
  const kindAfterBack = await page.locator('select[data-filter="kind"]').inputValue();
  const destAfterBack = await page.locator('select[data-filter="dest"]').inputValue();

  // Test newsletter form submission (intercepted)
  const nlInput = page.locator('.lvuk input[type="email"]');
  await nlInput.scrollIntoViewIfNeeded();
  await nlInput.fill('testi@esimerkki.fi');
  await page.locator('.lvuk input[type="checkbox"]').check();
  await page.locator('.lvuk button[type="submit"]').click();
  await page.waitForTimeout(400);

  report.checks.push({ initialCards, roomCards, leviRoomCards, initialAlt, roomAlt, altCards, altHrefs, kindAfterBack, destAfterBack, interceptedNl });
  if (!(initialCards === 6 && roomCards === 3 && leviRoomCards === 1)) {
    report.failures.push(`filter counts unexpected: ${initialCards}/${roomCards}/${leviRoomCards}`);
  }
  if (!(initialAlt === 0 && roomAlt === 0 && altCards === 2)) {
    report.failures.push(`alternative cards unexpected: ${initialAlt}/${roomAlt}/${altCards}`);
  }
  if (!altText.includes('Muut vapaat paikat samoille päiville') || !altText.includes('Hinta ja vapaat paikat näkyvät varaussivulla.')) {
    report.failures.push('alternative copy missing');
  }
  if (!altHrefs.every((h) => h.startsWith('https://go.laplandvibes.com/go/'))) {
    report.failures.push(`alternative hrefs unexpected: ${altHrefs.join(', ')}`);
  }
  if (kindAfterBack !== 'room' || destAfterBack !== 'Levi') {
    report.failures.push(`Back button lost filter: kind=${kindAfterBack}, dest=${destAfterBack}`);
  }
  if (!interceptedNl || interceptedNl.email !== 'testi@esimerkki.fi') {
    report.failures.push('Newsletter form POST was not intercepted');
  }
  await ctx.close();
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

await browser.close();
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
console.log('SUMMARY:', report.shots.length, 'shots,', report.failures.length, 'failures');
if (report.failures.length) {
  console.error('FAILURES:\n' + report.failures.join('\n'));
  process.exit(1);
}
