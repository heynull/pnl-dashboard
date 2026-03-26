'use client';

import { motion } from 'framer-motion';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export function Skeleton({
  width = 'w-full',
  height = 'h-12',
  className = '',
}: SkeletonProps) {
  return (
    <motion.div
      className={`${width} ${height} bg-slate-800 rounded-lg ${className}`}
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
  );
}

export function PNLTickerSkeleton() {
  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm space-y-4">
      <Skeleton height="h-4" width="w-24" />
      <Skeleton height="h-12" width="w-full" className="mb-4" />
      <Skeleton height="h-6" width="w-40" />
    </div>
  );
}

export function VolumeChartSkeleton() {
  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm space-y-4">
      <Skeleton height="h-4" width="w-32" />
      <Skeleton height="h-64" width="w-full" />
      <Skeleton height="h-4" width="w-48" />
    </div>
  );
}

export function ExposureHeatmapSkeleton() {
  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm space-y-4">
      <Skeleton height="h-4" width="w-32" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} height="h-32" width="w-full" />
        ))}
      </div>
    </div>
  );
}

export function AlertFeedSkeleton() {
  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm space-y-3">
      <Skeleton height="h-4" width="w-32" />
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} height="h-16" width="w-full" />
        ))}
      </div>
    </div>
  );
}

export function TradersTableSkeleton() {
  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm space-y-4">
      <Skeleton height="h-4" width="w-32" />
      <div className="space-y-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} height="h-12" width="w-full" />
        ))}
      </div>
    </div>
  );
}
