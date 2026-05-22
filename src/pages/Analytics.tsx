import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useShop } from '../context/ShopContext';
import { RevenueChart } from '../components/charts/RevenueChart';
import { TrendingProducts } from '../components/charts/TrendingProducts';
import { TimeFilterTabs } from '../components/TimeFilterTabs';
import {
  formatCurrency,
  getTotalRevenue,
  getTotalProfit,
  getTrendingProducts,
} from '../lib/calculations';
import {
  filterSalesByPeriod,
  buildChartData,
  filterSalesByHistoricalPeriod,
} from '../lib/dateFilters';
import type { TimeFilter } from '../types';

const PIE_COLORS = ['#22c55e', '#16a34a', '#15803d', '#86efac', '#4ade80', '#bbf7d0'];

export function Analytics() {
  const { sales } = useShop();
  const [filter, setFilter] = useState<TimeFilter>('year');

  const filteredSales = useMemo(
    () => filterSalesByPeriod(sales, filter),
    [sales, filter]
  );

  const allTimeSales = sales;
  const chartData = useMemo(
    () => buildChartData(filteredSales, filter),
    [filteredSales, filter]
  );

  const trending = useMemo(
    () => getTrendingProducts(filteredSales, 8),
    [filteredSales]
  );

  const revenue = getTotalRevenue(filteredSales);
  const profit = getTotalProfit(filteredSales);
  const margin = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : '0';

  const categoryData = useMemo(() => {
    const map = new Map<string, number>();
    for (const sale of filteredSales) {
      for (const item of sale.items) {
        const key = item.productName;
        map.set(key, (map.get(key) ?? 0) + item.total);
      }
    }
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [filteredSales]);

  const monthlyComparison = useMemo(() => {
    const months = [0, 1, 2, 3, 4, 5].map((offset) => {
      const monthSales = filterSalesByHistoricalPeriod(sales, 'month', offset);
      return {
        label: offset === 0 ? 'This month' : `${offset}mo ago`,
        revenue: getTotalRevenue(monthSales),
        profit: getTotalProfit(monthSales),
      };
    });
    return months.reverse();
  }, [sales]);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-earth-900">
            Analytics
          </h1>
          <p className="text-earth-800/70 mt-1">
            Deep insights into how your business is performing
          </p>
        </div>
        <TimeFilterTabs value={filter} onChange={setFilter} />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-leaf-600 to-leaf-800 rounded-2xl p-6 text-white">
          <p className="text-leaf-100 text-sm">Total Revenue</p>
          <p className="font-display text-3xl font-bold mt-1">
            {formatCurrency(revenue)}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-earth-200 p-6">
          <p className="text-earth-800/70 text-sm">Total Profit</p>
          <p className="font-display text-3xl font-bold text-leaf-700 mt-1">
            {formatCurrency(profit)}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-earth-200 p-6">
          <p className="text-earth-800/70 text-sm">Profit Margin</p>
          <p className="font-display text-3xl font-bold text-earth-900 mt-1">
            {margin}%
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-earth-200 p-6 shadow-sm">
        <h2 className="font-display text-lg font-semibold text-earth-900 mb-4">
          Revenue & Profit Trend
        </h2>
        <RevenueChart data={chartData} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-earth-200 p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-earth-900 mb-4">
            Last 6 Months Comparison
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) =>
                  `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`
                }
              />
              <Tooltip
                formatter={(v) => formatCurrency(Number(v ?? 0))}
                contentStyle={{ borderRadius: '12px' }}
              />
              <Bar dataKey="revenue" name="Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="profit" name="Profit" fill="#15803d" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-earth-200 p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-earth-900 mb-4">
            Top Products by Revenue
          </h2>
          {categoryData.length === 0 ? (
            <p className="text-earth-800/50 py-8 text-center">No data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ name, percent }) => {
                    const n = name ?? '';
                    return `${n.slice(0, 12)}${n.length > 12 ? '…' : ''} ${((percent ?? 0) * 100).toFixed(0)}%`;
                  }}
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(Number(v ?? 0))} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-earth-200 p-6 shadow-sm">
        <h2 className="font-display text-lg font-semibold text-earth-900 mb-4">
          Trending Products
        </h2>
        <TrendingProducts products={trending} />
      </div>

      <div className="bg-leaf-50 rounded-2xl border border-leaf-200 p-5 text-sm text-leaf-900">
        <strong>All-time totals:</strong> {allTimeSales.length} sale records ·{' '}
        {formatCurrency(getTotalRevenue(allTimeSales))} revenue ·{' '}
        {formatCurrency(getTotalProfit(allTimeSales))} profit
      </div>
    </div>
  );
}
