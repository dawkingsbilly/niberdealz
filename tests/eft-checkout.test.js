import { strict as assert } from "node:assert";
import { test } from "node:test";
import { getEftPaymentReference, isEftBankDetailsComplete } from "../src/lib/eft-checkout.js";

const completeDetails = {
  bankName: "Example Bank",
  accountHolder: "NiberDealz",
  accountNumber: "0123456789",
  accountType: "Current",
  branchCode: "123456",
};

test("EFT details are ready only when all configured bank fields are present", () => {
  assert.equal(isEftBankDetailsComplete(completeDetails), true);
  assert.equal(isEftBankDetailsComplete(null), false);
  assert.equal(isEftBankDetailsComplete({ ...completeDetails, branchCode: " " }), false);
});

test("payment reference comes from the server order reference", () => {
  assert.equal(getEftPaymentReference({ reference: "ND-123", order_id: "uuid" }), "ND-123");
});

test("order id is the only fallback and no reference is invented", () => {
  assert.equal(
    getEftPaymentReference({ reference: "", order_id: "server-order-id" }),
    "server-order-id",
  );
  assert.equal(getEftPaymentReference({ reference: "", order_id: "" }), null);
  assert.equal(getEftPaymentReference(null), null);
});
