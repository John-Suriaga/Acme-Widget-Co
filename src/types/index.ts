export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface DeliveryRule {
  minAmount: number;
  cost: number;
}

export interface Offer {
  productCode: string;
  description: string;
  apply: (items: string[]) => number;
}
