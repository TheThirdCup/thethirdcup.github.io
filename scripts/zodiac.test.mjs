import {test} from 'node:test';
import assert from 'node:assert/strict';
import {animals, daysInMonth, zodiacFor} from '../events/zodiac/zodiac.mjs';
import {cardArt} from '../events/zodiac/card.mjs';
import {readFileSync} from 'node:fs';
import {drawWishes} from '../events/zodiac/wishes.mjs';

test('each sign rotates paired card translations and three distinct categories between reveals', () => {
  for (const animal of animals) {
    const a = drawWishes(animal, undefined, () => 0);
    const b = drawWishes(animal, a, () => 0);
    assert.equal(a.wish, animal.wish);
    assert.equal(a.cn, animal.cn);
    assert.equal(b.key, animal.key);
    assert.notEqual(b.wish, a.wish);
    assert.notEqual(b.cn, a.cn);
    assert.equal(b.wishes.length, 3);
    b.wishes.forEach((wish, i) => assert.notEqual(wish, a.wishes[i]));
  }
});

test('every sign exposes five main wishes and eighteen bilingual options per theme', () => {
  for (const animal of animals) {
    const main = new Map();
    const themes = Array.from({length:3}, () => new Map());
    for (let i = 0; i < 90; i++) {
      const draw = drawWishes(animal, undefined, () => (i + .5) / 90);
      assert.match(draw.cn, /\p{Script=Han}/u);
      main.set(draw.wish, draw.cn);
      draw.wishes.forEach((en, j) => {
        assert.match(draw.wishesCn[j], /\p{Script=Han}/u);
        themes[j].set(en, draw.wishesCn[j]);
      });
    }
    assert.equal(main.size, 5);
    assert.deepEqual(themes.map(theme => theme.size), [18, 18, 18]);
  }
});

test('uses Chinese New Year, including dates where ICU differs from the Hong Kong Observatory', () => {
  for (const [year, month, day, before, after] of [
    [1954, 2, 3, 'snake', 'horse'], [1991, 2, 15, 'horse', 'goat'],
    [2020, 1, 25, 'pig', 'rat'], [2027, 2, 6, 'horse', 'goat'],
  ]) {
    assert.equal(zodiacFor(year, month, day - 1).animal.key, before);
    assert.equal(zodiacFor(year, month, day).animal.key, after);
  }
});

test('covers every supported year and changes zodiac exactly at the recorded boundary', () => {
  for (let year = 1901; year <= 2027; year++) {
    const {newYear} = zodiacFor(year, 3, 1);
    const month = Math.floor(newYear / 100);
    const day = newYear % 100;
    assert.ok((month === 1 && day >= 21) || (month === 2 && day <= 20));
    assert.equal(zodiacFor(year, month, day).zodiacYear, year);
    const previous = new Date(Date.UTC(year, month - 1, day - 1));
    assert.equal(zodiacFor(year, previous.getUTCMonth() + 1, previous.getUTCDate()).zodiacYear, year - 1);
  }
  assert.deepEqual(animals.map((_, i) => zodiacFor(2008 + i, 3, 1).animal.key), animals.map(a => a.key));
});

test('rejects invalid dates and accepts Gregorian leap days', () => {
  for (const date of [[1900,1,1],[2028,1,1],[2001,2,29],[2000,4,31],[2000,13,1],[2000,1,0]]) {
    assert.equal(zodiacFor(...date), null);
  }
  assert.ok(zodiacFor(2000, 2, 29));
});

test('birthday month lengths follow Gregorian leap and century rules', () => {
  assert.deepEqual(Array.from({length:12}, (_, i) => daysInMonth(2024, i + 1)), [31,29,31,30,31,30,31,31,30,31,30,31]);
  assert.equal(daysInMonth(2023, 2), 28);
  assert.equal(daysInMonth(1900, 2), 28);
  assert.equal(daysInMonth(2000, 2), 29);
});

test('all 12 signs have three wishes and a distinct local PNG tile', () => {
  const scenes = animals.map(animal => {
    assert.equal(animal.wishes.length, 3);
    const url = new URL(cardArt(animal.key));
    assert.ok(url.pathname.endsWith(`/tiles/${animal.key}.png`));
    const png = readFileSync(url);
    assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 380);
    assert.equal(png.readUInt32BE(20), 338);
    return url.href;
  });
  assert.equal(new Set(scenes).size, 12);
});
