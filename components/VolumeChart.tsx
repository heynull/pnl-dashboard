'use client';

import { useVolumeHistory } from '@/hooks/useVolumeHistory';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
} from 'recharts';
import { useMemo } from 'react';

interface VolumeChartProps {
  timeRange?: '1m' | '5m' | '1h' | '1d';
}

const formatVolumeAxis = (value: number) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`;
  }
  return value.toString();
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const { time, volume } = payload[0].payload;
    return (
      <div className="bg-slate-800/95 border border-slate-700 rounded-lg px-3 py-2 backdrop-blur-sm">
        <p className="text-xs text-slate-300 font-medium">{time}</p>
        <p className="text-sm font-semibold text-blue-400">
          {new Intl.NumberFormat('en-US', {
            notation: 'compact',
            compactDisplay: 'short',
          }).format(volume)}
        </p>
      </div>
    );
  }
  return null;
};

export function VolumeChart({ timeRange = '1m' }: VolumeChartProps) {
  const { data } = useVolumeHistory({ timeRange });

  // Memoize chart data to prevent unnecessary re-renders
  const chartData = useMemo(() => {
    return data.map((point) => ({
      ...point,
      volumeFormatted: point.volume / 1000000,
    }));
  }, [data]);

  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm">
      {/* Label */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Trading Volume
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Last {timeRange === '1m' ? '60 seconds' : timeRange === '5m' ? '5 minutes' : timeRange === '1h' ? '1 hour' : '1 day'}
        </p>
      </div>

      {/* Chart Container */}
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              opacity={0.3}
              vertical={false}
            />

            <XAxis
              dataKey="time"
              stroke="#94a3b8"
              style={{
                fontSize: '12px',
                fill: '#94a3b8',
              }}
              tick={{ fill: '#94a3b8' }}
              interval={Math.max(0, Math.floor(data.length / 6))}
            />

            <YAxis
              stroke="#94a3b8"
              style={{
                fontSize: '12px',
                fill: '#94a3b8',
              }}
              tick={{ fill: '#94a3b8' }}
              tickFormatter={formatVolumeAxis}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1 }} />

            <Area
              type="monotone"
              dataKey="volumeFormatted"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#volumeGradient)"
              dot={false}
              isAnimationActive={true}
              animationDuration={300}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Info Footer */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <p className="text-xs text-slate-400">
          {data.length > 0
            ? `Latest: ${formatVolumeAxis(data[data.length - 1].volume)}`
            : 'Waiting for data...'}
        </p>
      </div>
    </div>
  );
}
