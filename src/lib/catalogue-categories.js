/** Known legacy product categories for the customer-facing category names. */
export function productCategoriesForFilter(category) {
  if (category === "Shoes") return ["Shoes", "Sneakers"];
  if (category === "Fashion") return ["Fashion", "Clothing"];
  return [category];
}
