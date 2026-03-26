'use client';

import { useState, useEffect } from 'react';
import { AssetExposure } from '@/types';
import { mockAssets } from '@/data/mockAssets';

export function useExposure() {
  const [exposures, setExposures] = useState<AssetExposure[]>(
    mockAssets.map((asset) => ({
      ...asset,
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setExposures((prev) =>
        prev.map((exposure) => {
          // Re-randomize risk scores every 5 seconds within realistic bounds
          // Min 4.0, Max 9.0 for most assets, crypto stays higher (7.0-9.0)
          let minRisk = 4.0;
          let maxRisk = 9.0;

          if (exposure.category === 'crypto') {
            minRisk = 7.0;
            maxRisk = 9.0;
          } else if (exposure.category === 'commodities') {
            minRisk = 5.5;
            maxRisk = 8.5;
          } else if (exposure.category === 'indices') {
            minRisk = 4.5;
            maxRisk = 7.5;
          }

          const newRiskScore =
            Math.random() * (maxRisk - minRisk) + minRisk;

          return {
            ...exposure,
            riskScore: parseFloat(newRiskScore.toFixed(1)),
          };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return { exposures };
}
