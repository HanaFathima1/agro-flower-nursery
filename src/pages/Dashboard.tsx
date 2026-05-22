import { useMemo, useState } from 'react';
import {
  IndianRupee,
  TrendingUp,
  Package,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { StatCard } from '../components/StatCard';
import { RevenueChart } from '../components/charts/RevenueChart';
import { TrendingProducts } from '../components/charts/TrendingProducts';
import { TimeFilterTabs } from '../components/TimeFilterTabs';
import {
  formatCurrency,
  getTotalRevenue,
  getTotalProfit,
  getTrendingProducts,
  getTotalInventoryValue,
} from '../lib/calculations';
import {
  filterSalesByPeriod,
  buildChartData,
} from '../lib/dateFilters';
import type { TimeFilter } from '../types';

export function Dashboard() {
  const { products, sales } = useShop();
  const [filter, setFilter] = useState<TimeFilter>('month');

  const filteredSales = useMemo(
    () => filterSalesByPeriod(sales, filter),
    [sales, filter]
  );

  const chartData = useMemo(
    () => buildChartData(filteredSales, filter),
    [filteredSales, filter]
  );

  const trending = useMemo(
    () => getTrendingProducts(filteredSales, 5),
    [filteredSales]
  );

  const revenue = getTotalRevenue(filteredSales);
  const profit = getTotalProfit(filteredSales);
  const inventoryValue = getTotalInventoryValue(products);
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.quantity > 0 && p.quantity <= 5).length;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-earth-900">
            Dashboard
          </h1>
          <p className="text-earth-800/70 mt-1">
            മണ്ണുത്തി ആഗ്രോ ഫ്ലവർ നഴ്സറി — business overview
          </p>
        </div>
        <TimeFilterTabs value={filter} onChange={setFilter} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Revenue"
          value={formatCurrency(revenue)}
          subtitle={`${filteredSales.length} sale records`}
          icon={IndianRupee}
          accent="green"
        />
        <StatCard
          title="Profit"
          value={formatCurrency(profit)}
          subtitle="From recorded sales"
          icon={TrendingUp}
          accent="blue"
        />
        <StatCard
          title="Products"
          value={String(totalProducts)}
          subtitle={lowStock > 0 ? `${lowStock} low in stock` : 'In inventory'}
          icon={Package}
          accent="amber"
        />
        <StatCard
          title="Stock Value"
          value={formatCurrency(inventoryValue)}
          subtitle="Cost of unsold inventory"
          icon={ShoppingBag}
          accent="rose"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-earth-200 p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-earth-900 mb-4">
            Business Performance
          </h2>
          <RevenueChart data={chartData} />
        </div>

        <div className="bg-white rounded-2xl border border-earth-200 p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-earth-900 mb-4">
            Trending Products
          </h2>
          <TrendingProducts products={trending} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          to="/inventory"
          className="group flex items-center justify-between p-5 bg-gradient-to-br from-leaf-600 to-leaf-800 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all"
        >
          <div>
            <p className="font-display font-semibold text-lg">Manage Inventory</p>
            <p className="text-leaf-100 text-sm mt-1">Add & edit plants and items</p>
          </div>
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          to="/sales"
          className="group flex items-center justify-between p-5 bg-white border-2 border-leaf-200 rounded-2xl hover:border-leaf-400 hover:bg-leaf-50 transition-all"
        >
          <div>
            <p className="font-display font-semibold text-lg text-earth-900">
              Record Daily Sale
            </p>
            <p className="text-earth-800/70 text-sm mt-1">Log what you sold today</p>
          </div>
          <ArrowRight className="w-6 h-6 text-leaf-600 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
