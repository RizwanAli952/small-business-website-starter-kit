// Replace the fictional sample values to adapt the starter to your project.
// Use integer currency amounts and unique, simple IDs. Do not place secrets or personal data here.
export const settings = {
  locale: 'en-PK',
  currencyPrefix: 'Rs ',
  priceThreshold: 50000,
  salon: {
    name: 'Studio Rose — sample salon',
    services: [
      { id: 'makeup', name: 'Party makeup', price: 3500 },
      { id: 'hair', name: 'Hair styling', price: 1200 },
      { id: 'facial', name: 'Facial', price: 2000 },
    ],
    days: ['Friday', 'Saturday', 'Sunday'],
    times: ['5:00 PM', '11:00 AM', '2:00 PM'],
  },
  shop: {
    name: 'Mobile Corner — sample catalogue',
    products: [
      { id: 'model-a', name: 'Model A', details: '128 GB · Sample stock', price: 38900, style: 'dark' },
      { id: 'model-b', name: 'Model B', details: '256 GB · Sample stock', price: 62900, style: 'silver' },
      { id: 'model-c', name: 'Model C', details: '128 GB · Sample stock', price: 44900, style: 'sand' },
    ],
  },
  restaurant: {
    name: 'Kitchen 01 — sample counter',
    menu: [
      { id: 'burger', name: 'Zinger Burger', price: 450 },
      { id: 'fries', name: 'Fries', price: 200 },
      { id: 'drink', name: 'Soft drink', price: 100 },
    ],
  },
};
