console.log("DEMO FILE STARTED");
import { validateOrder } from "./orderValidation.js";
import type { CartItem } from "./models.js";

const badOrder: CartItem[] = [
  { sku: "SKU-103", quantity: 1 },
  { sku: "SKU-999", quantity: 1 },
  { sku: "SKU-102", quantity: 3 },
  { sku: "SKU-101", quantity: 0 },
];

console.log("Validating order...\n");

const issues = validateOrder(badOrder);

if (issues.length === 0) {
  console.log("Order is valid!");
} else {
  console.log("Order has the following issues:");

  for (const issue of issues) {
    console.log(`- ${issue.message}`);
  }
}