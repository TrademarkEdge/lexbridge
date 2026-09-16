/**
 * "$625" | "From $625" | "$775 per letter" | "From $1,750" -> 625 / 625 / 775 / 1750
 * "Custom Pricing" -> null (payment nahi ho sakti)
 */
export function parsePriceAmount(price: string): number | null {
  const match = price.match(/\$\s*([\d,]+(?:\.\d+)?)/);
  if (!match) return null;
  return Number(match[1].replace(/,/g, ""));
}