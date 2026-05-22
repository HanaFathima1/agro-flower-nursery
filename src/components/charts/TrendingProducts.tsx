import { TrendingUp, Package } from 'lucide-react';
import { formatCurrency } from '../../lib/calculations';
import type { TrendingProduct } from '../../lib/calculations';

interface TrendingProductsProps {
  products: TrendingProduct[];
}

export function TrendingProducts({ products }: TrendingProductsProps) {
  if (products.length === 0) {
    return (
      <div className="py-8 text-center text-earth-800/50">
        <Package className="w-12 h-12 mx-auto mb-2 opacity-40" />
        <p>No sales yet. Trending products will appear here.</p>
      </div>
    );
  }

  const maxQty = Math.max(...products.map((p) => p.totalQuantity));

  return (
    <div className="space-y-3">
      {products.map((product, index) => (
        <div
          key={product.productId}
          className="flex items-center gap-3 p-3 rounded-xl bg-earth-50 hover:bg-leaf-50 transition-colors"
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
              index === 0
                ? 'bg-amber-100 text-amber-800'
                : index === 1
                  ? 'bg-earth-200 text-earth-800'
                  : index === 2
                    ? 'bg-orange-100 text-orange-800'
                    : 'bg-leaf-100 text-leaf-800'
            }`}
          >
            {index + 1}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-earth-900 truncate">
              {product.productName}
            </p>
            <div className="mt-1 h-2 bg-earth-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-leaf-500 rounded-full transition-all duration-500"
                style={{
                  width: `${(product.totalQuantity / maxQty) * 100}%`,
                }}
              />
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-sm font-semibold text-leaf-700 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              {product.totalQuantity} sold
            </p>
            <p className="text-xs text-earth-800/60">
              {formatCurrency(product.totalRevenue)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
