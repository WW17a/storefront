import nawab from "./nawab";
import gear from "./gear";

export const brands = {
  nawab,
  gear,
};

export function getBrand(brandId) {
  if (!brandId) return null;
  return brands[brandId] || null;
}
