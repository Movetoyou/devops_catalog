import test from 'node:test';
import assert from 'node:assert/strict';
import { news, getCategories, filterNews } from '../src/catalog.js';

test('empty query returns all news', () => {
  assert.equal(filterNews(news, '').length, 99);
});

test('search ignores case and spaces', () => {
  assert.equal(filterNews(news, '  ХАКАТОН ')[0].title,
    'Студентський хакатон з веб-розробки');
});

test('unknown query returns no results', () => {
  assert.deepEqual(filterNews(news, 'xyz'), []);
});

test('category filter returns only selected category', () => {
  const found = filterNews(news, '', 'Наука');
  assert.equal(found.length, 2);
  assert.ok(found.every(item => item.category === 'Наука'));
});

test('search and category filter work together', () => {
  assert.equal(filterNews(news, 'турнір', 'Спорт').length, 1);
  assert.equal(filterNews(news, 'турнір', 'Наука').length, 0);
});

test('categories are listed without duplicates', () => {
  assert.deepEqual(getCategories(news), ['Події', 'Навчання', 'Наука', 'Спорт']);
});
