import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  accent?: 'green' | 'amber' | 'blue' | 'rose';
}

const accentStyles = {
  green: 'bg-leaf-100 text-leaf-700 border-leaf-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  blue: 'bg-sky-50 text-sky-700 border-sky-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'green',
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-earth-200 p-5 shadow-sm hover:shadow-md transition-shadow animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-earth-800/70 font-medium">{title}</p>
          <p className="text-2xl font-bold text-earth-900 mt-1 font-display">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-earth-800/60 mt-1">{subtitle}</p>
          )}
        </div>
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center border ${accentStyles[accent]}`}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
