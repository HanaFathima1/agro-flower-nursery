import type { Product, DailySale, SaleItem } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductProfit(product: Product): number {
  const sold = product.quantitySold;
  return (product.price - product.costPrice) * sold;
}

export function getProductLoss(product: Product): number {
  const unsold = Math.max(0, product.quantity);
  return product.costPrice * unsold;
}

export function getProductRevenue(product: Product): number {
  return product.price * product.quantitySold;
}

export function getUnsoldQuantity(product: Product): number {
  return product.quantity;
}

export function getSaleProfit(items: SaleItem[]): number {
  return items.reduce(
    (sum, item) => sum + (item.pricePerUnit - item.costPerUnit) * item.quantity,
    0
  );
}

export function getTotalInventoryValue(products: Product[]): number {
  return products.reduce((sum, p) => sum + p.costPrice * p.quantity, 0);
}

export function getTotalRevenue(sales: DailySale[]): number {
  return sales.reduce((sum, s) => sum + s.totalRevenue, 0);
}

export function getTotalProfit(sales: DailySale[]): number {
  return sales.reduce((sum, s) => sum + s.totalProfit, 0);
}

export interface TrendingProduct {
  productId: string;
  productName: string;
  totalQuantity: number;
  totalRevenue: number;
}

export function getTrendingProducts(
  sales: DailySale[],
  limit = 5
): TrendingProduct[] {
  const map = new Map<string, TrendingProduct>();

  for (const sale of sales) {
    for (const item of sale.items) {
      const existing = map.get(item.productId);
      if (existing) {
        existing.totalQuantity += item.quantity;
        existing.totalRevenue += item.total;
      } else {
        map.set(item.productId, {
          productId: item.productId,
          productName: item.productName,
          totalQuantity: item.quantity,
          totalRevenue: item.total,
        });
      }
    }
  }

  return [...map.values()]
    .sort((a, b) => b.totalQuantity - a.totalQuantity)
    .slice(0, limit);
}

export interface ChartDataPoint {
  label: string;
  revenue: number;
  profit: number;
  salesCount: number;
}
