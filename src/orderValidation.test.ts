import { describe, it, expect } from "vitest";
import { validateOrder } from "./orderValidation.js";

describe("validateOrder", () => {
  it("returns all issues in a bad order", () => {
    const badOrder = [
      { sku: "SKU-103", quantity: 1 },
      { sku: "SKU-999", quantity: 1 },
      { sku: "SKU-102", quantity: 3 },
      { sku: "SKU-101", quantity: 0 },
    ];

    const issues = validateOrder(badOrder);

    expect(issues).toHaveLength(4);
  });
});