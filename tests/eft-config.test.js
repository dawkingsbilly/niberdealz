import { strict as assert } from "node:assert";
import { test } from "node:test";
import { readEftBankDetails } from "../src/lib/eft-config.js";

const completeEnv = {
  EFT_CHECKOUT_ENABLED: "true",
  EFT_MANUAL_RECONCILIATION_READY: "true",
  EFT_BANK_NAME: "  Standard Bank  ",
  EFT_ACCOUNT_HOLDER: "NiberDealz (Pty) Ltd",
  EFT_ACCOUNT_NUMBER: "1234567890",
  EFT_ACCOUNT_TYPE: "Business Current",
  EFT_BRANCH_CODE: "051001",
};

test("unconfigured or disabled EFT settings fail closed", () => {
  assert.equal(readEftBankDetails({}), null);
  assert.equal(readEftBankDetails({ ...completeEnv, EFT_CHECKOUT_ENABLED: "false" }), null);
  assert.equal(
    readEftBankDetails({ ...completeEnv, EFT_MANUAL_RECONCILIATION_READY: "false" }),
    null,
  );
  const { EFT_CHECKOUT_ENABLED: _omitted, ...detailsWithoutActivation } = completeEnv;
  assert.equal(readEftBankDetails(detailsWithoutActivation), null);
  const { EFT_MANUAL_RECONCILIATION_READY: _readinessOmitted, ...detailsWithoutReadiness } =
    completeEnv;
  assert.equal(readEftBankDetails(detailsWithoutReadiness), null);
});

test("incomplete or placeholder EFT settings fail closed", () => {
  const { EFT_BRANCH_CODE: _omitted, ...incomplete } = completeEnv;
  assert.equal(readEftBankDetails(incomplete), null);
  assert.equal(readEftBankDetails({ ...completeEnv, EFT_ACCOUNT_NUMBER: "CHANGE_ME" }), null);
});

test("configured EFT settings return only the trimmed public transfer details", () => {
  assert.deepEqual(readEftBankDetails(completeEnv), {
    bankName: "Standard Bank",
    accountHolder: "NiberDealz (Pty) Ltd",
    accountNumber: "1234567890",
    accountType: "Business Current",
    branchCode: "051001",
  });
});
