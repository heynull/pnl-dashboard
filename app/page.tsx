'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { TimeRangeFilter } from '@/components/TimeRangeFilter';
import { PNLTicker } from '@/components/PNLTicker';
import { VolumeChart } from '@/components/VolumeChart';
import { ExposureHeatmap } from '@/components/ExposureHeatmap';
import { AlertFeed } from '@/components/AlertFeed';
import { TradersTable } from '@/components/TradersTable';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import {
  PNLTickerSkeleton,
  VolumeChartSkeleton,
  ExposureHeatmapSkeleton,
  AlertFeedSkeleton,
  TradersTableSkeleton,
} from '@/components/Skeleton';

export default function Home() {
  const [timeRange, setTimeRange] = useState<'1m' | '5m' | '1h' | '1d'>('1m');
  const [isLoading, setIsLoading] = useState(true);

  // Show loading skeletons for 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
          {/* Time Range Filter */}
          <div className="flex justify-end">
            <TimeRangeFilter value={timeRange} onChange={setTimeRange} />
          </div>

          {/* Row 1: PNL Ticker (1/3 desktop, 1/2 tablet, full mobile) + Volume Chart (2/3 desktop, 1/2 tablet, full mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="md:col-span-1">
              <ErrorBoundary>
                {isLoading ? <PNLTickerSkeleton /> : <PNLTicker />}
              </ErrorBoundary>
            </div>
            <div className="md:col-span-1 lg:col-span-2">
              <ErrorBoundary>
                {isLoading ? (
                  <VolumeChartSkeleton />
                ) : (
                  <VolumeChart timeRange={timeRange} />
                )}
              </ErrorBoundary>
            </div>
          </div>

          {/* Row 2: Exposure Heatmap (Full Width) */}
          <div>
            <ErrorBoundary>
              {isLoading ? <ExposureHeatmapSkeleton /> : <ExposureHeatmap />}
            </ErrorBoundary>
          </div>

          {/* Row 3: Alert Feed (1/2 desktop, full tablet/mobile) + Traders Table (1/2 desktop, full tablet/mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <ErrorBoundary>
                {isLoading ? <AlertFeedSkeleton /> : <AlertFeed />}
              </ErrorBoundary>
            </div>
            <div>
              <ErrorBoundary>
                {isLoading ? <TradersTableSkeleton /> : <TradersTable />}
              </ErrorBoundary>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
