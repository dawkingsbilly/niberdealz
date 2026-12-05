import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { productCategoriesForFilter } from '../src/lib/catalogue-categories.js';

test('Shoes includes both current and legacy category names', () => {
  assert.deepEqual(productCategoriesForFilter('Shoes'), ['Shoes', 'Sneakers']);
});
test('other filters do not include unrelated products', () => {
  assert.deepEqual(productCategoriesForFilter('Fashion'), ['Fashion', 'Clothing']);
  assert.deepEqual(productCategoriesForFilter('Beauty'), ['Beauty']);
});
