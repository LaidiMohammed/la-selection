/**
 * Currency: Algerian Dinar (DA).
 * Prices in the catalogue are entered directly in DA (admin style),
 * e.g. 45000 -> "45 000 DA".
 */
export const CURRENCY = "DZD";

/** Free shipping threshold in DA. */
export const FREE_SHIPPING_THRESHOLD = 15000;

export function formatPrice(value: number): string {
  const formatted = new Intl.NumberFormat("fr-DZ", {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
  return `${formatted} DA`;
}

export function formatPriceWithCents(value: number): string {
  const formatted = new Intl.NumberFormat("fr-DZ", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  return `${formatted} DA`;
}

export function discountPercent(price: number, compareAtPrice?: number): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
