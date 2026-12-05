/** True only when every bank field needed for a manual EFT is present. */
export function isEftBankDetailsComplete(details) {
  if (!details || typeof details !== "object") return false;
  return [
    details.bankName,
    details.accountHolder,
    details.accountNumber,
    details.accountType,
    details.branchCode,
  ].every((value) => typeof value === "string" && value.trim().length > 0);
}

/** Use an identifier returned by order creation; never invent a payment reference. */
export function getEftPaymentReference(order) {
  if (!order || typeof order !== "object") return null;
  for (const candidate of [order.reference, order.order_id]) {
    if (typeof candidate === "string" && candidate.trim().length > 0) return candidate.trim();
  }
  return null;
}
