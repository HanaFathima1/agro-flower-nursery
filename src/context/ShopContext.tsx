import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Product, DailySale, SaleItem } from '../types';
import { loadShopData, saveShopData, generateId } from '../lib/storage';
import { getSaleProfit } from '../lib/calculations';

interface ShopContextValue {
  products: Product[];
  sales: DailySale[];
  addProduct: (data: Omit<Product, 'id' | 'quantitySold' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  recordSale: (date: string, items: Omit<SaleItem, 'total'>[]) => void;
  deleteSale: (id: string) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<DailySale[]>([]);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const data = loadShopData();
    setProducts(data.products);
    setSales(data.sales);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      saveShopData({ products, sales });
    }
  }, [products, sales, loaded]);

  const addProduct = useCallback(
    (data: Omit<Product, 'id' | 'quantitySold' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const product: Product = {
        ...data,
        id: generateId(),
        quantitySold: 0,
        createdAt: now,
        updatedAt: now,
      };
      setProducts((prev) => [...prev, product]);
    },
    []
  );

  const updateProduct = useCallback((id: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, ...data, updatedAt: new Date().toISOString() }
          : p
      )
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const recordSale = useCallback(
    (date: string, items: Omit<SaleItem, 'total'>[]) => {
      const saleItems: SaleItem[] = items.map((item) => ({
        ...item,
        total: item.pricePerUnit * item.quantity,
      }));

      const totalRevenue = saleItems.reduce((s, i) => s + i.total, 0);
      const totalProfit = getSaleProfit(saleItems);

      const sale: DailySale = {
        id: generateId(),
        date,
        items: saleItems,
        totalRevenue,
        totalProfit,
        createdAt: new Date().toISOString(),
      };

      setSales((prev) => [sale, ...prev]);

      setProducts((prev) =>
        prev.map((p) => {
          const sold = saleItems.find((i) => i.productId === p.id);
          if (!sold) return p;
          return {
            ...p,
            quantity: Math.max(0, p.quantity - sold.quantity),
            quantitySold: p.quantitySold + sold.quantity,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    []
  );

  const deleteSale = useCallback((id: string) => {
    const sale = sales.find((s) => s.id === id);
    if (!sale) return;

    setProducts((prev) =>
      prev.map((p) => {
        const item = sale.items.find((i) => i.productId === p.id);
        if (!item) return p;
        return {
          ...p,
          quantity: p.quantity + item.quantity,
          quantitySold: Math.max(0, p.quantitySold - item.quantity),
          updatedAt: new Date().toISOString(),
        };
      })
    );

    setSales((prev) => prev.filter((s) => s.id !== id));
  }, [sales]);

  return (
    <ShopContext.Provider
      value={{
        products,
        sales,
        addProduct,
        updateProduct,
        deleteProduct,
        recordSale,
        deleteSale,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
