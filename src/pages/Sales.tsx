import { useState, useMemo } from 'react';
import { Plus, Calendar, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useShop } from '../context/ShopContext';
import { SaleFormModal } from '../components/SaleFormModal';
import { TimeFilterTabs } from '../components/TimeFilterTabs';
import { formatCurrency } from '../lib/calculations';
import {
  filterSalesByHistoricalPeriod,
  getAllHistoricalPeriods,
  getPeriodLabel,
} from '../lib/dateFilters';
import type { TimeFilter } from '../types';

export function Sales() {
  const { sales, deleteSale } = useShop();
  const [modalOpen, setModalOpen] = useState(false);
  const [filter, setFilter] = useState<TimeFilter>('month');
  const [periodOffset, setPeriodOffset] = useState(0);

  const periods = useMemo(
    () => getAllHistoricalPeriods(sales, filter),
    [sales, filter]
  );

  const filteredSales = useMemo(
    () => filterSalesByHistoricalPeriod(sales, filter, periodOffset),
    [sales, filter, periodOffset]
  );

  const canGoOlder = periodOffset < periods.length - 1;
  const canGoNewer = periodOffset > 0;

  const handleFilterChange = (f: TimeFilter) => {
    setFilter(f);
    setPeriodOffset(0);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-earth-900">
            Daily Sales
          </h1>
          <p className="text-earth-800/70 mt-1">
            Record and view sales by day, week, month, or year
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-leaf-600 text-white rounded-xl hover:bg-leaf-700 font-medium shadow-lg shadow-leaf-600/25"
        >
          <Plus className="w-5 h-5" />
          Record Sale
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-earth-200 p-5 shadow-sm space-y-4">
        <div>
          <p className="text-sm font-medium text-earth-800 mb-2">View period</p>
          <TimeFilterTabs
            value={filter}
            onChange={handleFilterChange}
            showAll={false}
          />
        </div>

        {filter !== 'all' && (
          <div className="flex items-center justify-between pt-2 border-t border-earth-100">
            <button
              onClick={() => setPeriodOffset((o) => o + 1)}
              disabled={!canGoOlder}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border border-earth-200 hover:bg-earth-50 disabled:opacity-40 text-sm font-medium"
            >
              <ChevronLeft className="w-4 h-4" />
              Older
            </button>
            <div className="flex items-center gap-2 text-center">
              <Calendar className="w-5 h-5 text-leaf-600" />
              <span className="font-display font-semibold text-earth-900">
                {getPeriodLabel(filter, periodOffset)}
              </span>
              <span className="text-sm text-earth-800/60">
                ({filteredSales.length} records)
              </span>
            </div>
            <button
              onClick={() => setPeriodOffset((o) => Math.max(0, o - 1))}
              disabled={!canGoNewer}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border border-earth-200 hover:bg-earth-50 disabled:opacity-40 text-sm font-medium"
            >
              Newer
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <p className="text-xs text-earth-800/50">
          Navigate Older/Newer to view sales from previous weeks, months, or years.
        </p>
      </div>

      {filteredSales.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-earth-200 p-12 text-center">
          <Calendar className="w-16 h-16 mx-auto text-leaf-300 mb-4" />
          <h2 className="font-display text-xl font-semibold text-earth-900">
            No sales in this period
          </h2>
          <p className="text-earth-800/60 mt-2">
            Record a sale or browse a different time period.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-leaf-600 text-white rounded-xl hover:bg-leaf-700 font-medium"
          >
            <Plus className="w-5 h-5" />
            Record Sale
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSales.map((sale) => (
            <div
              key={sale.id}
              className="bg-white rounded-2xl border border-earth-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between px-5 py-4 bg-earth-50 border-b border-earth-100">
                <div>
                  <p className="font-display font-semibold text-earth-900">
                    {format(parseISO(sale.date), 'EEEE, dd MMMM yyyy')}
                  </p>
                  <p className="text-sm text-earth-800/60 mt-0.5">
                    {sale.items.length} product{sale.items.length !== 1 ? 's' : ''}{' '}
                    sold
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-leaf-700">
                      {formatCurrency(sale.totalRevenue)}
                    </p>
                    <p className="text-xs text-earth-800/60">
                      Profit: {formatCurrency(sale.totalProfit)}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteSale(sale.id)}
                    className="p-2 rounded-lg hover:bg-rose-50 text-rose-600"
                    title="Delete sale"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="divide-y divide-earth-100">
                {sale.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-5 py-3 text-sm"
                  >
                    <span className="font-medium text-earth-900">
                      {item.productName}
                    </span>
                    <span className="text-earth-800/70">
                      {item.quantity} × {formatCurrency(item.pricePerUnit)} ={' '}
                      <strong className="text-earth-900">
                        {formatCurrency(item.total)}
                      </strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <SaleFormModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
