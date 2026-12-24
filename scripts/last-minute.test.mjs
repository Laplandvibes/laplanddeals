// node --test scripts/last-minute.test.mjs
// "Viime tingan paikat" (7.12.2026): the reading, filtering and formatting rules of src/lib/lastMinute.ts (the same
// file as in laplandhoteldeals-new), and this site's copy in all 12 languages. Node 22.18+/23.6+ loads the .ts
// modules directly (types are stripped).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseList,
  visibleOffers,
  nextChange,
  struckPrice,
  discountPercent,
  tourPrice,
  tourTitle,
  tourBookHref,
  formatStart,
  formatDay,
  formatEur,
  helsinkiToday,
  telHref,
  cardGridClass,
  filterOffers,
  matchesWhen,
  isPreviewHost,
  sortMixedOffers,
} from "../src/lib/lastMinute.ts";
import { SEO_META } from "../src/locales/seoMeta.ts";
import { DEALS_UI } from "../src/locales/dealsUi.ts";
import { buildPreviewDemoOffers } from "../src/lib/lastMinuteDemo.ts";
import { LASTMINUTE_TOURS } from "../src/locales/lastMinuteTours.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Built from code points: an editor can turn an escape into the character itself (OHJE-NATIIVIKAANNOS §12).
const DASH = new RegExp(`[${String.fromCharCode(0x2014, 0x2013)}]`);
const NBSP = String.fromCharCode(0xa0);
const NOW = Date.parse("2026-12-09T10:00:00Z"); // 12.00 in Helsinki

const tour = (over = {}) => ({
  id: "t1",
  kind: "tour",
  dest: "Levi",
  postedAt: "2026-12-08T10:00:00Z",
  until: "2026-12-09T15:00:00Z",
  image: "https://yrittaja.laplandvibes.com/img/t1.webp",
  company: { name: "Arctic Huskies Oy", businessId: "1234567-8" },
  productId: "p1",
  booking: "instant",
  lang: "fi",
  title: "Huskysafari 10 km",
  summary: null,
  texts: { en: { title: "Husky safari 10 km" }, de: { title: "Husky-Safari 10 km" } },
  category: "husky",
  durationMinutes: 120,
  startsAt: "2026-12-09T16:00:00Z",
  seatsLeft: 2,
  pricing: "person",
  prices: [
    { label: "Lapsi", cents: 6000, normalCents: 8000 },
    { label: "Aikuinen", cents: 9900, normalCents: 12900 },
  ],
  bookUrl: "https://yrittaja.laplandvibes.com/varaa/p1?offer=t1",
  ...over,
});

const room = (over = {}) => ({
  id: "r1",
  kind: "room",
  dest: "Saariselkä",
  postedAt: "2026-12-08T10:00:00Z",
  until: "2026-12-10T20:00:00Z",
  image: "https://yrittaja.laplandvibes.com/img/r1.webp",
  company: { name: "Hotelli Esimerkki", businessId: null },
  roomType: "double",
  roomName: "Revontulihuone",
  guests: 2,
  checkIn: "2026-12-10",
  nights: 2,
  cents: 15900,
  normalCents: 21900,
  per: "night",
  contactUrl: "https://hotelli.example/varaa",
  contactPhone: null,
  ...over,
});

test("parseList keeps well-formed rows of the asked kind and leaves the rest out", () => {
  const rows = [
    tour(),
    tour({ id: "t1" }), // duplicate id
    tour({ id: "t2", seatsLeft: 0 }), // sold out
    tour({ id: "t3", bookUrl: "https://evil.example/varaa/p1" }), // own calendar off the portal
    tour({ id: "t4", image: "http://yrittaja.laplandvibes.com/x.webp" }), // not https
    tour({ id: "t5", booking: "external", bookUrl: null }), // Bókun: kept, prices dropped
    tour({ id: "t6", until: "not a date" }),
    room(),
  ];
  const tours = parseList({ offers: rows }, "tour");
  assert.deepEqual(tours.map((o) => o.id), ["t1", "t5"]);
  assert.deepEqual(tours[1].prices, []);
  assert.equal(parseList({ offers: rows }, "room").length, 1);
  assert.deepEqual(parseList("<!doctype html>", "tour"), []);
  assert.deepEqual(parseList({ reason: "unavailable" }, "tour"), []);
  assert.deepEqual(parseList({ offers: [room({ contactUrl: null, contactPhone: null })] }, "room"), []);
  assert.deepEqual(parseList({ offers: [room({ nights: 15 })] }, "room"), []);
  assert.equal(parseList({ offers: [room({ contactUrl: null, contactPhone: "040 123 4567" })] }, "room").length, 1);
});

test("an expired offer, a started tour and a past check-in day never show; tours soonest first", () => {
  const list = parseList(
    {
      offers: [
        tour({ id: "late", startsAt: "2026-12-10T16:00:00Z", until: "2026-12-10T12:00:00Z" }),
        tour({ id: "soon" }),
        tour({ id: "expired", until: "2026-12-09T09:59:59Z" }),
        tour({ id: "started", startsAt: "2026-12-09T09:00:00Z", until: "2026-12-09T20:00:00Z" }),
      ],
    },
    "tour",
  );
  assert.deepEqual(visibleOffers(list, NOW).map((o) => o.id), ["soon", "late"]);
  // At the moment `until` passes, the offer is gone.
  assert.deepEqual(visibleOffers(list, Date.parse("2026-12-09T15:00:00Z")).map((o) => o.id), ["late"]);
  const rooms = parseList({ offers: [room({ id: "past", checkIn: "2026-12-08" }), room()] }, "room");
  assert.deepEqual(visibleOffers(rooms, NOW).map((o) => o.id), ["r1"]);
  assert.equal(helsinkiToday(Date.parse("2026-12-09T22:30:00Z")), "2026-12-10"); // 00.30 in Helsinki
});

test("the timer fires when the first shown offer expires", () => {
  const list = parseList({ offers: [tour(), tour({ id: "t9", until: "2026-12-09T11:00:00Z" })] }, "tour");
  assert.equal(nextChange(list, NOW), 60 * 60 * 1000);
  assert.equal(nextChange([], NOW), null);
});

test("the normal price is struck and the percentage shown only when the normal price is higher", () => {
  assert.equal(struckPrice(9900, 12900), 12900);
  assert.equal(struckPrice(9900, 9900), null);
  assert.equal(struckPrice(9900, 0), null);
  assert.equal(discountPercent(9900, 12900), 23);
  assert.equal(discountPercent(9900, 9900), null);
  assert.equal(discountPercent(12900, 9900), null);
});

test("a tour card leads with the adult price, else the only price, else the lowest marked 'from'", () => {
  const [o] = parseList({ offers: [tour()] }, "tour");
  assert.deepEqual(tourPrice(o), { label: "Aikuinen", cents: 9900, normalCents: 12900, from: false });
  const [one] = parseList({ offers: [tour({ prices: [{ label: "Ryhmä", cents: 40000, normalCents: 50000 }] })] }, "tour");
  assert.equal(tourPrice(one).from, false);
  const [two] = parseList(
    { offers: [tour({ prices: [{ label: "Pitkä", cents: 15000, normalCents: 18000 }, { label: "Lyhyt", cents: 9000, normalCents: 11000 }] })] },
    "tour",
  );
  assert.deepEqual(tourPrice(two), { label: "Lyhyt", cents: 9000, normalCents: 11000, from: true });
  const [ext] = parseList({ offers: [tour({ booking: "external", bookUrl: null })] }, "tour");
  assert.equal(tourPrice(ext), null);
});

test("the title comes in the reader's language, else English, else as written", () => {
  const [o] = parseList({ offers: [tour()] }, "tour");
  assert.deepEqual(tourTitle(o, "de"), { text: "Husky-Safari 10 km", lang: "de" });
  assert.deepEqual(tourTitle(o, "fr"), { text: "Husky safari 10 km", lang: "en" });
  assert.deepEqual(tourTitle(o, "fi"), { text: "Huskysafari 10 km", lang: "fi" });
});

test("booking links: the portal window keeps its offer id; Bókun opens laplandactivities.fi in the reader's language", () => {
  const [own] = parseList({ offers: [tour()] }, "tour");
  const href = new URL(tourBookHref(own, "pt-BR", "laplanddeals.com", "lastminute_list"));
  assert.equal(href.origin + href.pathname, "https://yrittaja.laplandvibes.com/varaa/p1");
  assert.equal(href.searchParams.get("offer"), "t1");
  assert.equal(href.searchParams.get("lang"), "pt");
  assert.equal(href.searchParams.get("src"), "link");
  assert.equal(href.searchParams.get("site"), "laplanddeals.com");
  assert.equal(href.searchParams.get("sid"), "lastminute_list");
  const [ext] = parseList({ offers: [tour({ booking: "external", bookUrl: null })] }, "tour");
  assert.equal(tourBookHref(ext, "en", "laplanddeals.com", "lastminute_list"), "https://laplandactivities.fi/varaa/p1?src=link&site=laplanddeals.com&sid=lastminute_list");
  assert.equal(tourBookHref(ext, "pt-BR", "laplanddeals.com", "lastminute_list"), "https://laplandactivities.fi/br/varaa/p1?src=link&site=laplanddeals.com&sid=lastminute_list");
  assert.equal(tourBookHref(ext, "ko", "laplanddeals.com", "lastminute_list"), "https://laplandactivities.fi/kr/varaa/p1?src=link&site=laplanddeals.com&sid=lastminute_list");
});

test("times are Finnish time on a 24-hour clock, days are the Helsinki date, prices in euros", () => {
  assert.equal(formatStart("2026-12-09T16:00:00Z", "fi"), "ke 9.12. klo 18.00");
  assert.equal(formatStart("2026-12-09T16:00:00Z", "en"), "Wed 9 Dec, 18:00");
  assert.match(formatStart("2026-12-09T16:00:00Z", "ko"), /18:00/);
  assert.equal(formatDay("2026-12-10", "fi"), "to 10.12.");
  assert.equal(formatEur(9900, "fi"), `99${NBSP}€`);
  assert.equal(formatEur(9950, "en"), "€99.50");
  assert.equal(telHref("+358 40 123 4567"), "tel:+358401234567");
  assert.equal(telHref("abc"), null);
});

test("the card grid's columns follow the number of offers; the fade only where the row scrolls", () => {
  assert.ok(!cardGridClass(1).includes("mask-image:linear"));
  assert.ok(cardGridClass(2).includes(" lg:grid-cols-2") && cardGridClass(2).includes("sm:[mask-image:none]"));
  assert.ok(cardGridClass(3).includes(" lg:grid-cols-3") && !cardGridClass(3).includes("sm:[mask-image:none]"));
  assert.ok(cardGridClass(4).includes(" lg:grid-cols-2 xl:grid-cols-4"));
  assert.ok(cardGridClass(6).includes(" lg:grid-cols-3"));
});

test("the copy is complete in all 12 languages, with plurals and without dashes", () => {
  const langs = Object.keys(LASTMINUTE_TOURS);
  assert.equal(langs.length, 12);
  for (const lang of langs) {
    const c = LASTMINUTE_TOURS[lang];
    for (const [k, v] of Object.entries(c)) {
      const s = typeof v === "function" ? v(3) : v;
      assert.ok(typeof s === "string" && s.trim() !== "", `${lang}.${k} empty`);
      assert.ok(!DASH.test(s), `${lang}.${k} has a dash: ${s}`);
    }
    assert.ok(c.from.includes("{p}"), `${lang}.from`);
    assert.ok(c.off.includes("{n}"), `${lang}.off`);
    assert.ok(c.seatsLeft(3).includes("3"), `${lang}.seatsLeft`);
  }
});

test("same lastMinute.ts as laplandhoteldeals-new (when that checkout is next to this one)", (t) => {
  const sibling = resolve(ROOT, "../laplandhoteldeals-new/src/lib/lastMinute.ts");
  if (!existsSync(sibling)) return t.skip("laplandhoteldeals-new not checked out next to this repo");
  const norm = (p) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  assert.equal(norm(resolve(ROOT, "src/lib/lastMinute.ts")), norm(sibling));
});


test("unified filter: filters by day, place and kind", () => {
  const list = buildPreviewDemoOffers(NOW);
  assert.equal(list.length, 6);
  assert.equal(filterOffers(list, { when: "all", dest: "", kind: "room" }, NOW).length, 3);
  assert.equal(filterOffers(list, { when: "all", dest: "", kind: "tour" }, NOW).length, 3);
  assert.equal(filterOffers(list, { when: "today", dest: "", kind: "all" }, NOW).length, 1);
  assert.equal(filterOffers(list, { when: "tomorrow", dest: "", kind: "all" }, NOW).length, 3);
  assert.equal(filterOffers(list, { when: "all", dest: "Levi", kind: "all" }, NOW).length, 1);
  assert.equal(matchesWhen(list[0], "week", NOW), true);
  assert.equal(sortMixedOffers(list).length, 6);
});

test("isPreviewHost: false on production laplanddeals.com, true on pages.dev and localhost", () => {
  assert.equal(isPreviewHost("laplanddeals.com"), false);
  assert.equal(isPreviewHost("www.laplanddeals.com"), false);
  assert.equal(isPreviewHost("esikatselu-uusi-ilme.laplanddeals.pages.dev"), true);
  assert.equal(isPreviewHost("localhost"), true);
});

test("SEO_META and DEALS_UI cover all 12 languages without years or forbidden dashes", () => {
  const langs = ["en", "fi", "de", "ja", "es", "pt-BR", "zh-CN", "ko", "fr", "it", "nl", "sv"];
  for (const route of ["/", "/hotels/", "/activities/"]) {
    for (const lang of langs) {
      const m = SEO_META[route][lang];
      assert.ok(m.title && m.h1 && m.description, `${route} ${lang}`);
      assert.ok(!/202[4-9]/.test(m.title + m.h1 + m.description), `year in ${route} ${lang}`);
    }
  }
  for (const lang of langs) {
    const u = DEALS_UI[lang];
    assert.ok(u.filter.dayLabel && u.empty.title && u.empty.appCta, `DEALS_UI ${lang}`);
    assert.ok(!DASH.test(u.empty.title + u.empty.lead + u.how.lead), `dash in DEALS_UI ${lang}`);
  }
});
