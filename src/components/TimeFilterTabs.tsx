import type { TimeFilter } from '../types';

interface TimeFilterTabsProps {
  value: TimeFilter;
  onChange: (filter: TimeFilter) => void;
  showAll?: boolean;
}

const filters: { key: TimeFilter; label: string }[] = [
  { key: 'week', label: 'This Week' },
  { key: 'month', label: 'This Month' },
  { key: 'year', label: 'This Year' },
  { key: 'all', label: 'All Time' },
];

export function TimeFilterTabs({
  value,
  onChange,
  showAll = true,
}: TimeFilterTabsProps) {
  const options = showAll ? filters : filters.filter((f) => f.key !== 'all');

  return (
    <div className="flex flex-wrap gap-2">
      {options.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            value === key
              ? 'bg-leaf-600 text-white shadow-md shadow-leaf-600/25'
              : 'bg-white border border-earth-200 text-earth-800 hover:border-leaf-300 hover:bg-leaf-50'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
