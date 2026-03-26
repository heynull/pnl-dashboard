'use client';

interface TimeRangeFilterProps {
  value: '1m' | '5m' | '1h' | '1d';
  onChange: (value: '1m' | '5m' | '1h' | '1d') => void;
}

const timeRanges: Array<{ label: string; value: '1m' | '5m' | '1h' | '1d' }> = [
  { label: '1m', value: '1m' },
  { label: '5m', value: '5m' },
  { label: '1h', value: '1h' },
  { label: '1d', value: '1d' },
];

export function TimeRangeFilter({ value, onChange }: TimeRangeFilterProps) {
  return (
    <div className="flex gap-2">
      {timeRanges.map((range) => (
        <button
          key={range.value}
          onClick={() => onChange(range.value)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            value === range.value
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-slate-200'
          }`}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}
