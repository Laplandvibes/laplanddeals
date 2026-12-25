// node --test scripts/departures.test.mjs
// Vapaat lähdöt listalla (src/lib/departures.ts): valinnat, yksi kortti retkeä kohden, lähin päivä ja tuoreusraja.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { DEPARTURE_PLACES, ORGANISERS, openDepartures, selectDepartures } from '../src/lib/departures.ts';
import { GYG_AIKUINEN, GYG_TARKISTETTU, naytettavaHinta } from '../src/shared/tanaan/gygHinnat.ts';
import { DEPARTURE_PHOTOS } from '../src/data/departurePhotos.ts';
import { DEPARTURES } from '../src/locales/departures.ts';
import { TANAAN_RETKET } from '../src/shared/tanaan/retket.ts';

const NYT = Date.parse('2026-12-28T06:00:00Z'); // maanantai klo 8.00 Suomen aikaa
const [T, H, K] = ['2026-12-28', '2026-12-29', '2026-12-31'];
const L = (id, pv, klo, aikuinen = 100, yli = {}) => ({ id, pv, klo, paikkoja: 8, aikuinen, lapsi: null, ...yli });
const V = (lahdot, min = 5) => ({ luettu: new Date(NYT - min * 60_000).toISOString(), lahdot, luetut: ['300556'], saa: {}, revontulet: {} });
const F = (yli = {}) => ({ when: 'all', dest: '', kind: 'all', ...yli });
const ids = (r) => r.cards.map((c) => c.retki.id);

test('jokaisella luettavalla retkellä on nimi, järjestäjä, kuva ja paikka', () => {
  for (const r of TANAAN_RETKET) {
    assert.ok(ORGANISERS[r.id], r.id);
    assert.ok(DEPARTURE_PLACES[r.paikka], r.id);
    assert.ok(existsSync(new URL('../public' + DEPARTURE_PHOTOS[r.id].src, import.meta.url)), r.id);
    for (const [lang, c] of Object.entries(DEPARTURES)) assert.ok(c.names[r.id], lang + ' ' + r.id);
  }
});

test('retkestä on yksi kortti, aikaisin lähtö ensin ja muut lähdöt mukana', () => {
  const r = selectDepartures(V([L('195392', H, '14:00'), L('195392', T, '14:00'), L('195392', H, '08:30'), L('300556', T, '13:45')]), F(), NYT);
  assert.deepEqual(ids(r), ['300556', '195392']);
  assert.deepEqual(r.cards[1].others.map((o) => o.lahto.pv + ' ' + o.lahto.klo), [H + ' 08:30', H + ' 14:00']);
  assert.equal(r.nearest, null);
});

test('eri mittaisina myytävä retki on yksi kortti eikä sekoita hintoja', () => {
  const r = selectDepartures(V([L('1103626', T, '10:30', 105), L('1107299', T, '12:00', 159)]), F(), NYT);
  assert.deepEqual(ids(r), ['1103626']);
  assert.equal(r.cards[0].others.length, 0);
});

test('päivä, paikka ja laji rajaavat', () => {
  const v = V([L('195392', T, '14:00'), L('300556', H, '13:45'), L('96006', K, '10:00')]);
  assert.deepEqual(ids(selectDepartures(v, F({ when: 'today' }), NYT)), ['195392']);
  assert.deepEqual(ids(selectDepartures(v, F({ when: 'tomorrow' }), NYT)), ['300556']);
  assert.deepEqual(ids(selectDepartures(v, F({ when: 'week' }), NYT)), ['195392', '300556', '96006']);
  assert.deepEqual(ids(selectDepartures(v, F({ dest: 'Ylläs' }), NYT)), ['96006']);
  assert.deepEqual(selectDepartures(v, F({ kind: 'room' }), NYT).cards, []);
});

test('tyhjällä valinnalla kerrotaan lähin päivä, ensin samasta paikasta', () => {
  const v = V([L('195392', T, '14:00'), L('96006', K, '10:00')]);
  const y = selectDepartures(v, F({ dest: 'Ylläs', when: 'today' }), NYT).nearest;
  assert.deepEqual([y.scope, y.when, y.retki.id], ['place', 'week', '96006']);
  const s = selectDepartures(v, F({ dest: 'Saariselkä' }), NYT).nearest;
  assert.deepEqual([s.scope, s.when, s.dest], ['any', 'today', 'Rovaniemi']);
  assert.equal(selectDepartures(V([]), F(), NYT).nearest, null);
});

test('hinta näkyy vain, kun se on sama varaussivulla ja tarkistus on tuore', () => {
  const nyt = Date.parse(GYG_TARKISTETTU + 'T12:00:00Z');
  assert.equal(naytettavaHinta(L('300556', T, '13:45', GYG_AIKUINEN['300556']), nyt), GYG_AIKUINEN['300556']);
  assert.equal(naytettavaHinta(L('300556', T, '13:45', GYG_AIKUINEN['300556'] - 7), nyt), null, 'järjestäjä muutti hintaa');
  assert.equal(naytettavaHinta(L('495459', T, '15:00', GYG_AIKUINEN['495459'] - 20), nyt), null, 'eri hinta varaussivulla');
  assert.equal(naytettavaHinta(L('300556', T, '13:45', GYG_AIKUINEN['300556']), nyt + 8 * 86_400_000), null, 'vanha tarkistus');
});

test('vanhaa, täyttä tai liian pian lähtevää ei näytetä', () => {
  const v = [L('195392', T, '14:00')];
  assert.equal(selectDepartures(V(v, 14), F(), NYT).cards.length, 1);
  const vanha = selectDepartures(V(v, 16), F(), NYT);
  assert.deepEqual([vanha.fresh, vanha.cards.length, vanha.nearest], [false, 0, null]);
  assert.equal(selectDepartures(null, F(), NYT).fresh, false);
  assert.equal(openDepartures(V([L('195392', T, '09:29'), L('300556', T, '13:45', 87, { paikkoja: 0 }), L('96006', '2027-01-04', '10:00')]), NYT).length, 0);
  assert.equal(openDepartures(V([L('195392', T, '09:30', 89, { paikkoja: null })]), NYT).length, 1);
});

test('tekstit 12 kielellä: muuttujat täyttyvät ja monikko toimii', () => {
  assert.equal(Object.keys(DEPARTURES).length, 12);
  for (const [lang, c] of Object.entries(DEPARTURES)) {
    const valmiit = [c.count(1, 0), c.count(1, 1), c.count(14, 0), c.count(14, 1), c.count(20, 6), c.seats(1), c.seats(7), c.othersValue('X', 0), c.othersValue('X', 3), c.more(5)];
    for (const s of valmiit) assert.ok(s && !/[{}]|undefined/.test(s), lang + ': ' + s);
    assert.ok(c.count(20, 6).includes('20') && c.count(20, 6).includes('6') && c.seats(7).includes('7'), lang);
    assert.ok(c.readNote.includes('{t}') && c.priceNote.includes('{d}') && c.nearestAny.includes('{when}') && c.nearestAny.includes('{place}') && c.bookLabel.includes('{name}'), lang);
  }
});
