'use client';

import { useState, useEffect } from 'react';

interface VolumeDataPoint {
  time: string;
  volume: number;
}

interface UseVolumeHistoryProps {
  timeRange?: '1m' | '5m' | '1h' | '1d';
}

const TICK_INTERVALS = {
  '1m': 1000, // 1 second
  '5m': 1000,
  '1h': 1000,
  '1d': 1000,
};

export function useVolumeHistory({
  timeRange = '1m',
}: UseVolumeHistoryProps = {}) {
  const [data, setData] = useState<VolumeDataPoint[]>([]);

  useEffect(() => {
    const tickInterval = TICK_INTERVALS[timeRange];
    let tickCount = 0;

    const interval = setInterval(() => {
      setData((prev) => {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });

        // Generate realistic volume: between 500K and 2.5M
        const baseVolume = 1500000;
        const variance = baseVolume * 0.4;
        const newVolume = Math.floor(
          baseVolume + (Math.random() - 0.5) * 2 * variance
        );

        const newData = [
          ...prev,
          {
            time: timeString,
            volume: newVolume,
          },
        ];

        // Keep only last 60 ticks
        if (newData.length > 60) {
          newData.shift();
        }

        return newData;
      });

      tickCount++;
    }, tickInterval);

    return () => clearInterval(interval);
  }, [timeRange]);

  return { data };
}
