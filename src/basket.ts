import { products } from "./data/products.js";
import type { CartItem, OrderSummary } from "./models.js";

const SHIPPING_FEE = 500;
const FREE_SHIPPING_THRESHOLD = 10000;
const VAT_RATE = 0.20;

export function calculateBasket(cart: CartItem[]): OrderSummary {
  let subtotalCents = 0;

  const quantitiesBySku = new Map<string, number>();

  // First: validate items and aggregate quantities.
  for (const item of cart) {
    const product = products.find((p) => p.sku === item.sku);

    if (!product) {
      throw new Error(`Product not found: ${item.sku}`);
    }

    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error(`Invalid quantity for ${item.sku}`);
    }

    const currentQuantity = quantitiesBySku.get(item.sku) ?? 0;

    quantitiesBySku.set(
      item.sku,
      currentQuantity + item.quantity
    );
  }

  // Second: validate total stock and calculate subtotal.
  for (const [sku, quantity] of quantitiesBySku) {
    const product = products.find((p) => p.sku === sku)!;

    if (quantity > product.stock) {
      throw new Error(`Insufficient stock for ${sku}`);
    }

    subtotalCents += product.priceCents * quantity;
  }

  const shippingCents =
    subtotalCents > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  const totalCents = subtotalCents + shippingCents;

  // VAT is already included in the displayed prices.
  const vatCents = Math.round(
    (subtotalCents * VAT_RATE) / (1 + VAT_RATE)
  );

  return {
    subtotalCents,
    shippingCents,
    totalCents,
    vatCents,
  };
}
