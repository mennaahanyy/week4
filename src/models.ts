export interface Product {
  sku: string;
  name: string;
  priceCents: number;
  stock: number;
}

export interface CartItem {
  sku: string;
  quantity: number;
}

export interface OrderSummary {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  vatCents: number;
  
}

export interface ValidationIssue {
  sku: string | null;
  message: string;
}

export const products: Product[] = [
  {
    sku: "SKU-101",
    name: "Mouse",
    priceCents: 2599,
    stock: 8
  },
  {
    sku: "SKU-102",
    name: "Keyboard",
    priceCents: 7999,
    stock: 2
  },
  {
    sku: "SKU-103",
    name: "Monitor",
    priceCents: 45999,
    stock: 0
  }
];
