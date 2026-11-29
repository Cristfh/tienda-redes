// lib/utils.ts
export function formatCurrency(amount: number | string) {
  const numericAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("es-PA", {
    style: "currency",
    currency: "USD",
  }).format(numericAmount);
}