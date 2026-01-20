import { Product, DeliveryRule, Offer } from '../types';

export class Basket {
  private items: string[] = [];
  private products: Map<string, Product>;
  private deliveryRules: DeliveryRule[];
  private offers: Offer[];

  constructor(
    products: Product[],
    deliveryRules: DeliveryRule[],
    offers: Offer[]
  ) {
    this.products = new Map(products.map((p) => [p.code, p]));
    this.deliveryRules = [...deliveryRules].sort((a, b) => b.minAmount - a.minAmount);
    this.offers = offers;
  }

  add(productCode: string): void {
    if (!this.products.has(productCode)) {
      throw new Error(`Product code "${productCode}" not found`);
    }
    this.items.push(productCode);
  }

  total(): number {
    const subtotal = this.items.reduce((sum, code) => {
      const product = this.products.get(code);
      return sum + (product?.price || 0);
    }, 0);

    let discount = 0;
    for (const offer of this.offers) {
      discount += offer.apply([...this.items]);
    }

    const totalAfterDiscounts = Math.round((subtotal - discount) * 100) / 100;
    const deliveryCost = this.calculateDeliveryCost(totalAfterDiscounts);

    return Math.round((totalAfterDiscounts + deliveryCost) * 100) / 100;
  }

  private calculateDeliveryCost(orderTotal: number): number {
    for (const rule of this.deliveryRules) {
      if (orderTotal >= rule.minAmount) {
        return rule.cost;
      }
    }
    return this.deliveryRules[this.deliveryRules.length - 1]?.cost || 0;
  }

  getItems(): string[] {
    return [...this.items];
  }

  clear(): void {
    this.items = [];
  }
}
