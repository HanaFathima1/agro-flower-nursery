export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  costPrice: number;
  quantitySold: number;
  createdAt: string;
  updatedAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  costPerUnit: number;
  total: number;
}

export interface DailySale {
  id: string;
  date: string;
  items: SaleItem[];
  totalRevenue: number;
  totalProfit: number;
  createdAt: string;
}

export type TimeFilter = 'week' | 'month' | 'year' | 'all';

export interface ShopData {
  products: Product[];
  sales: DailySale[];
}
