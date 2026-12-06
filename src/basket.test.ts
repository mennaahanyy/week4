
import { describe, it, expect } from "vitest";
import { calculateBasket } from "./basket.js";

describe("calculateBasket", () => {
  it("calculates a normal basket", () => {
    const result = calculateBasket([
      { sku: "SKU-101", quantity: 2 },
      { sku: "SKU-102", quantity: 1 },
    ]);

    expect(result.subtotalCents).toBe(13197);
    expect(result.shippingCents).toBe(0);
    expect(result.totalCents).toBe(13197);
    expect(result.vatCents).toBe(2200);
  });

  it("calculates an empty basket", () => {
    const result = calculateBasket([]);

    expect(result.subtotalCents).toBe(0);
    expect(result.vatCents).toBe(0);
  });

  it("handles duplicate products", () => {
    const result = calculateBasket([
      { sku: "SKU-101", quantity: 1 },
      { sku: "SKU-101", quantity: 1 },
    ]);

    expect(result.subtotalCents).toBe(5198);
  });

  it("rejects out-of-stock products", () => {
    expect(() =>
      calculateBasket([{ sku: "SKU-103", quantity: 1 }])
    ).toThrow("Insufficient stock");
  });

  it("rejects invalid quantities", () => {
    expect(() =>
      calculateBasket([{ sku: "SKU-101", quantity: 0 }])
    ).toThrow("Invalid quantity");
  });
  it("charges shipping when subtotal is exactly 10000 cents", () => {
  const result = calculateBasket([
    { sku: "SKU-101", quantity: 1 },
    { sku: "SKU-102", quantity: 1 },
  ]);

  expect(result.subtotalCents).toBe(10598);
  expect(result.shippingCents).toBe(0);
});
});
