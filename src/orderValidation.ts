import { products } from "./models.js";
import type { CartItem, ValidationIssue } from "./models.js";
export function validateOrder(order: CartItem[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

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

    if (item.quantity > product.stock) {
      issues.push({
        sku: item.sku,
        message: `Insufficient stock for ${item.sku}`,
      });
    }
  }

  return issues;
}