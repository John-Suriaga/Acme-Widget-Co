import { Product, DeliveryRule, Offer } from '../types';

export const products: Product[] = [
  { code: 'R01', name: 'Red Widget', price: 32.95 },
  { code: 'G01', name: 'Green Widget', price: 24.95 },
  { code: 'B01', name: 'Blue Widget', price: 7.95 },
];

export const deliveryRules: DeliveryRule[] = [
  { minAmount: 90, cost: 0 },
  { minAmount: 50, cost: 2.95 },
  { minAmount: 0, cost: 4.95 },
];

export const offers: Offer[] = [
  {
    productCode: 'R01',
    description: 'Buy one red widget, get the second half price',
    apply: (items: string[]) => {
      const redWidgets = items.filter((code) => code === 'R01');
      if (redWidgets.length >= 2) {
        const redWidget = products.find((p) => p.code === 'R01');
        if (redWidget) {
          const discountCount = Math.floor(redWidgets.length / 2);
          return discountCount * (redWidget.price / 2);
        }
      }
      return 0;
    },
  },
];
