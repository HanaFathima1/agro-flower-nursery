import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { ChartDataPoint } from '../../lib/calculations';

interface RevenueChartProps {
  data: ChartDataPoint[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-earth-800/50">
        <p>No sales data yet. Record sales to see your business trend.</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#15803d" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: '#3d3830' }}
          axisLine={{ stroke: '#e8e0d4' }}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#3d3830' }}
          axisLine={{ stroke: '#e8e0d4' }}
          tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: '1px solid #e8e0d4',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
          formatter={(value) => [`₹${Number(value ?? 0).toLocaleString('en-IN')}`, '']}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="revenue"
          name="Revenue"
          stroke="#22c55e"
          fill="url(#revenueGrad)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="profit"
          name="Profit"
          stroke="#15803d"
          fill="url(#profitGrad)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
