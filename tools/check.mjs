import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { filterCards, normalize, searchCards } from '../search.js';
const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const cards = await json('../cards.json');
assert.equal(filterCards(cards, 'first', 'all').length, 36);
assert.equal(filterCards(cards, 'second-wind', 'racer').length, 36);
assert.equal(filterCards(cards, 'second-wind', 'twist').length, 13);
assert.equal(filterCards(cards, 'both', 'all').length, cards.length);
assert.equal(new Set(cards.map(card => card.id)).size, cards.length);
for (const card of cards) {
  assert.ok(card.name && (card.power || card.type === 'twist'));
  assert.ok(!('page' in card));
  await access(new URL(`../assets/cards/${card.id}.png`, import.meta.url));
}
const keys = cards.map(card => card.id).sort();
let uiKeys;
const languages = ['en', 'fa', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'pl', 'cs', 'sv', 'fi'];
for (const language of languages) {
  const locale = await json(`../locales/${language}.json`);
  assert.equal(locale.language, language);
  assert.equal(locale.direction, language === 'fa' ? 'rtl' : 'ltr');
  assert.deepEqual(Object.keys(locale.cards).sort(), keys);
  if (!uiKeys) uiKeys = Object.keys(locale.ui).sort();
  assert.deepEqual(Object.keys(locale.ui).sort(), uiKeys);
  for (const card of cards) {
    assert.ok(locale.cards[card.id].description, `${language}: ${card.id}`);
    assert.equal(typeof locale.cards[card.id].notes, 'string');
    // Only names and powers printed in an official localized edition belong in a locale.
    for (const key of ['name', 'power']) {
      if (key in locale.cards[card.id]) assert.ok(locale.cards[card.id][key], `${language}: empty ${key} for ${card.id}`);
    }
    assert.equal(searchCards(cards, locale.cards, card.name).includes(card), true, `${language}: ${card.id} not found by its English name`);
  }
  assert.equal(searchCards(cards, locale.cards, 'Alchemist')[0].id, 'alchemist');
  assert.equal(searchCards(cards, locale.cards, 'M.O.U.T.H.')[0].id, 'mouth');
  assert.equal(searchCards(cards, locale.cards, 'no-such-card').length, 0);
}
const french = await json('../locales/fr.json');
assert.equal(searchCards(cards, french.cards, 'Dirigeable')[0].id, 'blimp');
const polish = await json('../locales/pl.json');
assert.equal(searchCards(cards, polish.cards, 'maz glutek')[0].id, 'gunk');
assert.equal(normalize('główne'), normalize('glowne'));
assert.equal(normalize('förflyttning'), normalize('forflyttning'));
assert.equal(normalize('pääliike'), normalize('paaliike'));
assert.equal(normalize('déplacement'), normalize('deplacement'));
assert.equal(normalize('teletransportación'), normalize('teletransportacion'));
assert.equal(normalize('Fähigkeit'), normalize('Fahigkeit'));
assert.equal(normalize('كارت ١'), normalize('کارت ۱'));
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(html.includes('id="language"'));
for (const language of languages) assert.ok(html.includes(`<option value="${language}"`), `${language} missing from the language menu`);
assert.ok(!html.includes('search-shortcut'));
assert.ok(!html.includes('صفحه‌های'));
for (const file of ['app.js', 'search.js', 'cards.json', 'styles.css']) await access(new URL(`../${file}`, import.meta.url));
console.log('Validated 85 cards in two editions, all images, twelve complete language JSON files, and multilingual search.');
