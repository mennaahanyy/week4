# Week 04 – TypeScript Inventory and Order Rules

## 1. Project Overview

This project implements an inventory and order management system using TypeScript.

The main goal is to model products, calculate basket totals, and validate orders against inventory rules.

The project is divided into three tasks:

- **TS-401 – Model the Domain:** Define the main data types and product data.
- **TS-402 – Calculate a Correct Basket:** Calculate subtotal, shipping, total, and VAT.
- **TS-403 – Order Validation Errors:** Identify all invalid order items and return clear validation messages.

## 2. Technologies Used

- TypeScript
- Node.js
- npm
- Vitest – Unit testing
- tsx – Running TypeScript files directly

## 3. Project Structure

```text
week4/
│
├── src/
│   ├── data/
│   │   └── products.ts
│   ├── models.ts
│   ├── basket.ts
│   ├── orderValidation.ts
│   ├── demo.ts
│   ├── basket.test.ts
│   └── orderValidation.test.ts
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## 4. Domain Model – TS-401

The project defines the following interfaces in `models.ts`:

- **Product:** Represents a product with its SKU, name, price, and available stock.
- **CartItem:** Represents a product added to the cart and its requested quantity.
- **OrderSummary:** Contains the calculated subtotal, shipping, total, and VAT amounts.
- **ValidationIssue:** Represents a validation error with the related SKU and a human-readable message.

Product records are stored separately in `src/data/products.ts`.

### Sample Product Data

| SKU | Product | Price (minor units) | Stock |
|---|---|---:|---:|
| SKU-101 | Mouse | 2599 | 8 |
| SKU-102 | Keyboard | 7999 | 2 |
| SKU-103 | Monitor | 45999 | 0 |

Prices are stored as integer minor units (para) in RSD. This avoids floating-point precision problems when working with money.

100 para = 1 RSD.

## 5. Basket Calculation – TS-402

The `calculateBasket()` function calculates the order summary based on the requested cart items.

### Business Rules

- Shipping costs 500 para.
- Shipping is free when the subtotal is greater than 10,000 para.
- A subtotal of exactly 10,000 para still has a shipping fee.
- VAT is 20% and is already included in displayed item prices.
- VAT is extracted from the subtotal, not added on top.
- The VAT amount is rounded to the nearest para.
- Invalid products, invalid quantities, and insufficient stock are rejected.
- Duplicate SKU quantities are combined before checking available stock.
- The original cart input is not modified.

### VAT Calculation

Since VAT is already included in displayed prices:

`VAT = subtotal × 20 / 120`

The result is rounded using `Math.round()`.

### Sample Basket Input

```json
[
  { "sku": "SKU-101", "quantity": 2 },
  { "sku": "SKU-102", "quantity": 1 }
]
```

### Expected Calculation

| Description | Amount |
|---|---:|
| Subtotal | 13,197 para |
| Shipping | 0 para |
| Total | 13,197 para |
| VAT component | 2,200 para |

### Duplicate SKU Example

Input:

```json
[
  { "sku": "SKU-101", "quantity": 5 },
  { "sku": "SKU-101", "quantity": 4 }
]
```

Since the total requested quantity is 9 and the available stock is 8, the basket calculation rejects the request with an insufficient stock error.

## 6. Order Validation – TS-403

The `validateOrder()` function checks every item in an order and returns a list of validation issues.

Unlike the basket calculation, which throws an error when it encounters an invalid item, order validation collects the issues and returns them together.

### Validation Rules

- Check whether the product exists.
- Check that the quantity is a positive integer.
- Check whether the combined requested quantity for a SKU exceeds available stock.
- Return a clear message for each validation issue.
- Continue checking the remaining order items even when an issue is found.

### Sample Input

```json
[
  { "sku": "SKU-103", "quantity": 1 },
  { "sku": "SKU-999", "quantity": 1 },
  { "sku": "SKU-102", "quantity": 3 },
  { "sku": "SKU-101", "quantity": 0 }
]
```

### Expected Validation Issues

```text
Product not found: SKU-999
Invalid quantity for SKU-101
Insufficient stock for SKU-103
Insufficient stock for SKU-102
```

The validation function returns these issues as an array of objects containing the SKU and the corresponding message.

### Duplicate SKU Example

Input:

```json
[
  { "sku": "SKU-101", "quantity": 5 },
  { "sku": "SKU-101", "quantity": 4 }
]
```

The function combines both quantities and returns an insufficient stock issue because the total requested quantity exceeds the available stock.

## 7. Installation and Setup

### Prerequisites

- Node.js installed
- npm installed

### Install Dependencies

Clone the repository and navigate to the project folder.

Run:

```bash
npm install
```

## 8. Running the Project

### Run Unit Tests

```bash
npm test
```

### Run the CLI Demo

```bash
npm run demo
```

### Check TypeScript Compilation

```bash
npx tsc --noEmit
```

## 9. Testing

Vitest is used to test the project.

### TS-402 Test Coverage

The basket tests cover:

- Normal basket calculation.
- Empty basket.
- Duplicate products.
- Duplicate products exceeding available stock.
- Out-of-stock products.
- Invalid quantities.
- Shipping when subtotal is below the threshold.
- Free shipping when subtotal is above the threshold.

### TS-403 Test Coverage

The order validation tests cover:

- Returning all issues in an invalid order.
- Checking actual SKUs and validation messages.
- Detecting insufficient stock for duplicate products.

### Test Execution

The latest test execution after the code corrections:

- Test files: 2 passed.
- Total tests: 10 passed.
- Failed tests: 0.

## 10. Design Decisions

### 1. Using Integer Minor Units

Prices are stored as integer para instead of decimal numbers to avoid floating-point precision issues when calculating money.

### 2. Separating Product Data from Models

Interfaces are defined in `models.ts`, while product records are stored in `data/products.ts`.

This separates data definitions from actual product records and makes the project easier to maintain.

### 3. Using Map for Duplicate SKUs

A `Map` is used to combine quantities belonging to the same SKU before checking available stock.

This prevents duplicate cart entries from bypassing stock validation.

### 4. Different Error-Handling Approaches

The basket calculation throws an error when it encounters an invalid item because it cannot calculate a valid basket.

The order validation function collects all validation issues and returns them in an array, allowing the user to see multiple problems in the order at once.

### 5. Using Interfaces

Interfaces define the expected structure of products, cart items, order summaries, and validation issues. This makes the code easier to understand and helps TypeScript detect incorrect data structures.

## 11. Known Limitations and Future Improvements

- Product data is currently stored in a static array rather than a database.
- The project does not include a persistent order-management system.
- The CLI demo uses a predefined sample order.
- Future improvements could include accepting order input dynamically and adding more validation scenarios.

## 12. Mentor Review Notes

To be completed after the mentor review.

- Feedback:
- Suggested improvements:
- Follow-up tasks:

---

**End of Week 04 Assignment**
