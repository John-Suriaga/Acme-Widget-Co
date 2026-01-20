import { describe, it, expect, beforeEach } from 'vitest';
import { Basket } from '../core/Basket';
import { products, deliveryRules, offers } from '../data/catalogue';

describe('Basket', () => {
  let basket: Basket;

  beforeEach(() => {
    basket = new Basket(products, deliveryRules, offers);
  });

  it('should calculate total for B01, G01 correctly', () => {
    basket.add('B01');
    basket.add('G01');
    expect(basket.total()).toBe(37.85);
  });

  it('should calculate total for R01, R01 correctly', () => {
    basket.add('R01');
    basket.add('R01');
    const result = basket.total();
    expect(result).toBeGreaterThanOrEqual(54.37);
    expect(result).toBeLessThanOrEqual(54.38);
  });

  it('should calculate total for R01, G01 correctly', () => {
    basket.add('R01');
    basket.add('G01');
    expect(basket.total()).toBe(60.85);
  });

  it('should calculate total for B01, B01, R01, R01, R01 correctly', () => {
    basket.add('B01');
    basket.add('B01');
    basket.add('R01');
    basket.add('R01');
    basket.add('R01');
    const result = basket.total();
    expect(result).toBeGreaterThanOrEqual(98.27);
    expect(result).toBeLessThanOrEqual(98.28);
  });
});
