
import { products } from "./data/products.js";
import type { CartItem, ValidationIssue } from "./models.js";

export function validateOrder(order: CartItem[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const quantitiesBySku = new Map<string, number>();

  // First: validate individual items and aggregate quantities.
  for (const item of order) {
    const product = products.find((p) => p.sku === item.sku);

    if (!product) {
      issues.push({
        sku: item.sku,
        message: `Product not found: ${item.sku}`,
      });
      continue;
    }

    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      issues.push({
        sku: item.sku,
        message: `Invalid quantity for ${item.sku}`,
      });
      continue;
    }

    const currentQuantity = quantitiesBySku.get(item.sku) ?? 0;

    quantitiesBySku.set(
      item.sku,
      currentQuantity + item.quantity
    );
  }

  // Second: check the combined quantity against stock.
  for (const [sku, quantity] of quantitiesBySku) {
    const product = products.find((p) => p.sku === sku)!;

    if (quantity > product.stock) {
      issues.push({
        sku,
        message: `Insufficient stock for ${sku}`,
      });
    }
  }

  return issues;
}
