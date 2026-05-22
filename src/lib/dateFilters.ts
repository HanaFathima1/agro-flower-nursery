import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  subWeeks,
  subMonths,
  subYears,
  isWithinInterval,
  parseISO,
  format,
  eachDayOfInterval,
  eachWeekOfInterval,
  eachMonthOfInterval,
} from 'date-fns';
import type { DailySale, TimeFilter } from '../types';
import type { ChartDataPoint } from './calculations';

export function filterSalesByPeriod(
  sales: DailySale[],
  filter: TimeFilter
): DailySale[] {
  const now = new Date();

  if (filter === 'all') return sales;

  let start: Date;
  let end: Date = now;

  switch (filter) {
    case 'week':
      start = startOfWeek(subWeeks(now, 0), { weekStartsOn: 1 });
      end = endOfWeek(now, { weekStartsOn: 1 });
      break;
    case 'month':
      start = startOfMonth(now);
      end = endOfMonth(now);
      break;
    case 'year':
      start = startOfYear(now);
      end = endOfYear(now);
      break;
    default:
      return sales;
  }

  return sales.filter((sale) => {
    const date = parseISO(sale.date);
    return isWithinInterval(date, { start, end });
  });
}

export function filterSalesByHistoricalPeriod(
  sales: DailySale[],
  filter: TimeFilter,
  offset: number = 0
): DailySale[] {
  const now = new Date();
  let start: Date;
  let end: Date;

  switch (filter) {
    case 'week': {
      const ref = subWeeks(now, offset);
      start = startOfWeek(ref, { weekStartsOn: 1 });
      end = endOfWeek(ref, { weekStartsOn: 1 });
      break;
    }
    case 'month': {
      const ref = subMonths(now, offset);
      start = startOfMonth(ref);
      end = endOfMonth(ref);
      break;
    }
    case 'year': {
      const ref = subYears(now, offset);
      start = startOfYear(ref);
      end = endOfYear(ref);
      break;
    }
    default:
      return sales;
  }

  return sales.filter((sale) => {
    const date = parseISO(sale.date);
    return isWithinInterval(date, { start, end });
  });
}

export function getPeriodLabel(filter: TimeFilter, offset: number = 0): string {
  const now = new Date();
  switch (filter) {
    case 'week': {
      const ref = subWeeks(now, offset);
      const start = startOfWeek(ref, { weekStartsOn: 1 });
      const end = endOfWeek(ref, { weekStartsOn: 1 });
      return `${format(start, 'dd MMM')} – ${format(end, 'dd MMM yyyy')}`;
    }
    case 'month': {
      const ref = subMonths(now, offset);
      return format(ref, 'MMMM yyyy');
    }
    case 'year': {
      const ref = subYears(now, offset);
      return format(ref, 'yyyy');
    }
    default:
      return 'All time';
  }
}

export function buildChartData(
  sales: DailySale[],
  filter: TimeFilter
): ChartDataPoint[] {
  if (sales.length === 0) return [];

  const dates = sales.map((s) => parseISO(s.date));
  const minDate = new Date(Math.min(...dates.map((d) => d.getTime())));
  const maxDate = new Date(Math.max(...dates.map((d) => d.getTime())));

  if (filter === 'week' || filter === 'all') {
    const days = eachDayOfInterval({ start: minDate, end: maxDate });
    return days.map((day) => {
      const dayStr = format(day, 'yyyy-MM-dd');
      const daySales = sales.filter((s) => s.date === dayStr);
      return {
        label: format(day, 'EEE dd'),
        revenue: daySales.reduce((s, d) => s + d.totalRevenue, 0),
        profit: daySales.reduce((s, d) => s + d.totalProfit, 0),
        salesCount: daySales.length,
      };
    });
  }

  if (filter === 'month') {
    const weeks = eachWeekOfInterval(
      { start: minDate, end: maxDate },
      { weekStartsOn: 1 }
    );
    return weeks.map((weekStart) => {
      const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
      const weekSales = sales.filter((s) => {
        const d = parseISO(s.date);
        return isWithinInterval(d, { start: weekStart, end: weekEnd });
      });
      return {
        label: format(weekStart, 'dd MMM'),
        revenue: weekSales.reduce((s, d) => s + d.totalRevenue, 0),
        profit: weekSales.reduce((s, d) => s + d.totalProfit, 0),
        salesCount: weekSales.length,
      };
    });
  }

  const months = eachMonthOfInterval({ start: minDate, end: maxDate });
  return months.map((monthStart) => {
    const monthEnd = endOfMonth(monthStart);
    const monthSales = sales.filter((s) => {
      const d = parseISO(s.date);
      return isWithinInterval(d, { start: monthStart, end: monthEnd });
    });
    return {
      label: format(monthStart, 'MMM yyyy'),
      revenue: monthSales.reduce((s, d) => s + d.totalRevenue, 0),
      profit: monthSales.reduce((s, d) => s + d.totalProfit, 0),
      salesCount: monthSales.length,
    };
  });
}

export function getAllHistoricalPeriods(
  sales: DailySale[],
  filter: TimeFilter
): { offset: number; label: string; count: number }[] {
  if (filter === 'all' || sales.length === 0) {
    return [{ offset: 0, label: 'All time', count: sales.length }];
  }

  const periods: { offset: number; label: string; count: number }[] = [];
  const maxPeriods = filter === 'year' ? 10 : filter === 'month' ? 24 : 12;

  for (let offset = 0; offset < maxPeriods; offset++) {
    const filtered = filterSalesByHistoricalPeriod(sales, filter, offset);
    if (filtered.length === 0 && offset > 0) break;
    periods.push({
      offset,
      label: getPeriodLabel(filter, offset),
      count: filtered.length,
    });
    if (offset > 0 && filtered.length === 0) break;
  }

  return periods;
}
