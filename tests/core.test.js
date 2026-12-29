import test from 'node:test';
import assert from 'node:assert/strict';
import { settings } from '../src/config.js';
import { normalizeAmount, clampQuantity, calculateBill, filterProducts, formatMoney, appointmentEnquiry, productEnquiry } from '../src/core.js';
const menu = settings.restaurant.menu;
const products = settings.shop.products;
const money = n => formatMoney(n, settings);
test('sample bill separates sale, received, and due', () => {
  const bill = calculateBill(menu, { burger: 2 }, 500);
  assert.deepEqual([bill.sale, bill.received, bill.due, bill.change], [900, 500, 400, 0]);
});
test('overpayment calculates change without negative due', () => {
  const bill = calculateBill(menu, { fries: 1 }, 250);
  assert.deepEqual([bill.sale, bill.due, bill.change], [200, 0, 50]);
});
test('exact payment produces no balance or change', () => {
  const bill = calculateBill(menu, { burger: 1, drink: 1 }, 550);
  assert.deepEqual([bill.sale, bill.due, bill.change], [550, 0, 0]);
});
test('reset case and invalid payment', () => {
  assert.equal(calculateBill(menu, {}, 'invalid').sale, 0);
  assert.equal(calculateBill(menu, {}, 'invalid').received, 0);
  assert.equal(normalizeAmount(-500), 0);
  assert.equal(normalizeAmount(Infinity), 0);
});
test('quantity cannot go negative or beyond 99', () => {
  assert.equal(clampQuantity(-3), 0);
  assert.equal(clampQuantity(100), 99);
  assert.equal(calculateBill(menu, {burger: -3, fries: 100}, 0).sale, 19800);
});
test('catalogue threshold includes equality in upper category', () => {
  const edge = [...products, {id: 'edge', price: 50000}];
  assert.deepEqual(filterProducts(edge, 'budget', 50000).map(p=>p.id), ['model-a','model-c']);
  assert.deepEqual(filterProducts(edge, 'premium', 50000).map(p=>p.id), ['model-b','edge']);
});
test('enquiries contain selected details without implying booking or sending', () => {
  const message = appointmentEnquiry(settings.salon.services[0], 'Friday', '5:00 PM', money);
  assert.match(message, /Party makeup/);
  assert.match(message, /Friday at 5:00 PM/);
  assert.match(message, /Is this time available/);
  assert.match(productEnquiry(products[0], money), /Model A.*sample price/);
});
