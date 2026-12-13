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

