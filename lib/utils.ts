export function formatPrice(amount: number, currency = '$'): string {
  if (currency === '$') {
    return `$${amount.toFixed(2)}`;
  }
  return `${currency}${amount.toLocaleString('en-US')}`;
}

export function calculateDiscount(regularPrice: number, salePrice?: number): number {
  if (!salePrice || salePrice >= regularPrice) return 0;
  return Math.round(((regularPrice - salePrice) / regularPrice) * 100);
}
