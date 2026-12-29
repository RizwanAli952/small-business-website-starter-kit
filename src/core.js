'use strict';
export const normalizeAmount = value => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(9999999, Math.max(0, Math.round(n))) : 0;
};
export const clampQuantity = value => Math.min(99, normalizeAmount(value));
export const formatMoney = (amount, { locale = 'en-PK', currencyPrefix = 'Rs ' } = {}) =>
  currencyPrefix + Number(amount).toLocaleString(locale, { maximumFractionDigits: 0 });

export function filterProducts(products, filter, threshold) {
  if (filter === 'budget') return products.filter(p => p.price < threshold);
  if (filter === 'premium') return products.filter(p => p.price >= threshold);
  return [...products];
}

export function calculateBill(menu, quantities, payment) {
  const lines = menu.map(item => {
    const quantity = clampQuantity(quantities[item.id] ?? 0);
    return { ...item, quantity, subtotal: quantity * normalizeAmount(item.price) };
  });
  const sale = lines.reduce((sum, line) => sum + line.subtotal, 0);
  const received = normalizeAmount(payment);
  return { lines, sale, received, due: Math.max(0, sale - received), change: Math.max(0, received - sale) };
}

export function appointmentEnquiry(service, day, time, format) {
  return `Hello! I would like to enquire about ${service.name} (${format(service.price)}) for ${day} at ${time}. Is this time available?`;
}
export function productEnquiry(product, format) {
  return `Hello! Is ${product.name} available at the sample price of ${format(product.price)}? Please confirm the details.`;
}
