import type { ShopData } from '../types';

const STORAGE_KEY = 'paneri-shop-data';

const defaultData: ShopData = {
  products: [],
  sales: [],
};

export function loadShopData(): ShopData {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem('greenleaf-shop-data');
      if (raw) localStorage.setItem(STORAGE_KEY, raw);
    }
    if (!raw) return { ...defaultData };
    const parsed = JSON.parse(raw) as ShopData;
    return {
      products: parsed.products ?? [],
      sales: parsed.sales ?? [],
    };
  } catch {
    return { ...defaultData };
  }
}

export function saveShopData(data: ShopData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
