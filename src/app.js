'use strict';
import { settings } from './config.js';
import { clampQuantity, calculateBill, filterProducts, formatMoney, appointmentEnquiry, productEnquiry } from './core.js';

const q = s => document.querySelector(s);
const money = n => formatMoney(n, settings);
const make = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};
function options(select, values) {
  select.replaceChildren(...values.map(({ value, label }) => {
    const option = make('option', label);
    option.value = value;
    return option;
  }));
}
function copyPreview(button, status, value) {
  button.addEventListener('click', async () => {
    if (!value()) return;
    try {
      await navigator.clipboard.writeText(value());
      status.textContent = 'Enquiry copied. No message was sent.';
    } catch {
      status.textContent = 'Clipboard unavailable. You can select and copy the preview manually.';
    }
  });
}

q('#salonHeading').textContent = settings.salon.name;
options(q('#salonService'), settings.salon.services.map(s => ({ value: s.id, label: s.name + ' — ' + money(s.price) })));
options(q('#salonDay'), settings.salon.days.map(day => ({ value: day, label: day })));
options(q('#salonTime'), settings.salon.times.map(time => ({ value: time, label: time })));
let salonText = '', productText = '';
q('#salonBtn').addEventListener('click', () => {
  const service = settings.salon.services.find(s => s.id === q('#salonService').value);
  if (!service) return;
  salonText = appointmentEnquiry(service, q('#salonDay').value, q('#salonTime').value, money);
  q('#salonResult').textContent = 'DEMO • Not sent\n' + salonText;
  q('#copySalon').disabled = false;
  q('#salonCopyStatus').textContent = '';
});
copyPreview(q('#copySalon'), q('#salonCopyStatus'), () => salonText);
for (const field of ['#salonService', '#salonDay', '#salonTime']) q(field).addEventListener('change', () => {
  salonText = '';
  q('#copySalon').disabled = true;
  q('#salonResult').textContent = 'Selection updated. Preview the new enquiry.';
  q('#salonCopyStatus').textContent = '';
});

q('#shopHeading').textContent = settings.shop.name;
q('#budgetOption').textContent = 'Under ' + money(settings.priceThreshold);
q('#premiumOption').textContent = money(settings.priceThreshold) + ' and above';
function renderProducts() {
  const products = filterProducts(settings.shop.products, q('#phoneFilter').value, settings.priceThreshold);
  q('#phoneItems').replaceChildren();
  q('#catalogueEmpty').hidden = products.length !== 0;
  for (const product of products) {
    const card = make('article', undefined, 'prod');
    const style = ['silver','sand'].includes(product.style) ? product.style : '';
    const art = make('div', undefined, 'device ' + style);
    art.setAttribute('aria-hidden', 'true');
    art.append(make('i'));
    const ask = make('button', 'Ask about this');
    ask.type = 'button';
    ask.setAttribute('aria-label', 'Ask about ' + product.name);
    ask.addEventListener('click', () => {
      productText = productEnquiry(product, money);
      q('#phoneResult').textContent = 'DEMO • Not sent\n' + productText;
      q('#copyProduct').disabled = false;
      q('#productCopyStatus').textContent = '';
    });
    card.append(art, make('strong', product.name), make('small', product.details), make('span', money(product.price), 'pill'), ask);
    q('#phoneItems').append(card);
  }
  productText = '';
  q('#copyProduct').disabled = true;
  q('#phoneResult').textContent = 'Select a product to preview the enquiry.';
  q('#productCopyStatus').textContent = '';
}
q('#phoneFilter').addEventListener('change', renderProducts);
copyPreview(q('#copyProduct'), q('#productCopyStatus'), () => productText);
renderProducts();

q('#posHeading').textContent = settings.restaurant.name;
const quantities = Object.fromEntries(settings.restaurant.menu.map(item => [item.id, 0]));
const fields = new Map();
for (const item of settings.restaurant.menu) {
  const line = make('div', undefined, 'orderline');
  const label = make('span', item.name);
  label.append(make('br'), make('small', money(item.price) + ' each'));
  const qty = make('div', undefined, 'qty'), count = make('strong', '0');
  const subtract = make('button', '−', 'secondary');
  const add = make('button', '+', 'secondary');
  for (const [button, delta, action] of [[subtract, -1, 'Remove'], [add, 1, 'Add']]) {
    button.type = 'button';
    button.setAttribute('aria-label', action + ' ' + item.name);
    button.addEventListener('click', () => {
      quantities[item.id] = clampQuantity(quantities[item.id] + delta);
      renderBill();
    });
  }
  qty.append(subtract, count, add);
  const subtotal = make('span', money(0));
  line.append(label, qty, subtotal);
  q('#orderLines').append(line);
  fields.set(item.id, { count, subtotal });
}
function renderBill() {
  const bill = calculateBill(settings.restaurant.menu, quantities, q('#cashReceived').value);
  for (const line of bill.lines) {
    const field = fields.get(line.id);
    field.count.textContent = line.quantity;
    field.subtotal.textContent = money(line.subtotal);
  }
  q('#totalSale').textContent = money(bill.sale);
  q('#received').textContent = money(bill.received);
  q('#due').textContent = money(bill.due);
  q('#change').textContent = money(bill.change);
  q('#posResult').textContent = bill.sale === 0
    ? 'Add items and enter cash received.'
    : bill.due > 0 ? 'Demo balance: ' + money(bill.due) + ' outstanding.'
    : bill.change > 0 ? 'Demo bill fully paid. Change: ' + money(bill.change) + '.'
    : 'Demo bill fully paid.';
}
q('#cashReceived').addEventListener('input', renderBill);
q('#resetPos').addEventListener('click', () => {
  Object.keys(quantities).forEach(id => quantities[id] = 0);
  q('#cashReceived').value = 0;
  renderBill();
});
q('#loadExample').addEventListener('click', () => {
  Object.keys(quantities).forEach(id => quantities[id] = 0);
  const first = settings.restaurant.menu[0];
  if (!first) return;
  quantities[first.id] = 2;
  q('#cashReceived').value = Math.round(first.price * 2 * 5 / 9);
  renderBill();
});
renderBill();
