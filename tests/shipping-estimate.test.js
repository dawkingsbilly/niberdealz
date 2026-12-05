import { strict as assert } from "node:assert";
import { test } from "node:test";
import { estimateDeliveryBeforePromotion } from "../src/lib/shipping-estimate.js";

test("R1,200 cart keeps the listed courier fee before server-side eligibility", () => {
  assert.deepEqual(estimateDeliveryBeforePromotion(1200, 150, "courier"), {
    deliveryFee: 150,
    total: 1350,
  });
});

test("subtotal alone does not change the listed courier estimate", () => {
  assert.deepEqual(estimateDeliveryBeforePromotion(999, 150, "courier"), {
    deliveryFee: 150,
    total: 1149,
  });
});

test("collection remains free", () => {
  assert.deepEqual(estimateDeliveryBeforePromotion(1200, 150, "pickup"), {
    deliveryFee: 0,
    total: 1200,
  });
});
