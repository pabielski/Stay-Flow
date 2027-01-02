// 180 -> 180,00 zł
export function formatPrice(amount: number): string {
  return amount.toLocaleString("pl-PL", { style: "currency", currency: "PLN" });
}
