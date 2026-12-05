const EFT_FIELDS = [
  ["EFT_BANK_NAME", "bankName"],
  ["EFT_ACCOUNT_HOLDER", "accountHolder"],
  ["EFT_ACCOUNT_NUMBER", "accountNumber"],
  ["EFT_ACCOUNT_TYPE", "accountType"],
  ["EFT_BRANCH_CODE", "branchCode"],
];

const PLACEHOLDER_VALUE =
  /(?:placeholder|change[\s_-]*me|your[\s_-]+|insert[\s_-]+|replace[\s_-]+|example|dummy|to[\s_-]*do|\btodo\b|\btest\b|<[^>]*>)/i;

/** Return public EFT transfer details only when every value is explicitly configured. */
export function readEftBankDetails(env) {
  // EFT remains disabled until bank details are set AND an owner has explicitly
  // confirmed the manual-reconciliation safeguards are ready.
  if (env.EFT_CHECKOUT_ENABLED !== "true" || env.EFT_MANUAL_RECONCILIATION_READY !== "true")
    return null;
  const values = {};

  for (const [envName, resultName] of EFT_FIELDS) {
    const value = env[envName]?.trim();
    if (!value || PLACEHOLDER_VALUE.test(value)) return null;
    values[resultName] = value;
  }

  return values;
}
