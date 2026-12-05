/**
 * Cart estimates show listed delivery cost before server-side promotion eligibility is known.
 * The R1,000 threshold is not a shipping-promotion rule; eligibility is checked on submission.
 */
export function estimateDeliveryBeforePromotion(subtotal, listedFee, method) {
  const deliveryFee = method === "pickup" ? 0 : listedFee;
  return {
    deliveryFee,
    total: subtotal + deliveryFee,
  };
}
