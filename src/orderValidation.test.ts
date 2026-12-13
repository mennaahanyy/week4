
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

    expect(issues).toEqual(
      expect.arrayContaining([
        {
          sku: "SKU-103",
          message: "Insufficient stock for SKU-103",
        },
        {
          sku: "SKU-999",
          message: "Product not found: SKU-999",
        },
        {
          sku: "SKU-102",
          message: "Insufficient stock for SKU-102",
        },
        {
          sku: "SKU-101",
          message: "Invalid quantity for SKU-101",
        },
      ])
    );
  });

  it("detects insufficient stock for duplicate products", () => {
    const order = [
      { sku: "SKU-101", quantity: 5 },
      { sku: "SKU-101", quantity: 4 },
    ];

    const issues = validateOrder(order);

    expect(issues).toContainEqual({
      sku: "SKU-101",
      message: "Insufficient stock for SKU-101",
    });
  });
});
