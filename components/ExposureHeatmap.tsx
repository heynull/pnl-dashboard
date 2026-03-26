'use client';

import { useExposure } from '@/hooks/useExposure';
import { motion } from 'framer-motion';
import { useMemo } from 'react';

const getCategoryColor = (riskScore: number) => {
  // Scale risk score (0-10) to 0-100
  const scaledScore = riskScore * 10;

  if (scaledScore <= 30) {
    return 'bg-green-900 border-green-700';
  } else if (scaledScore <= 60) {
    return 'bg-yellow-900 border-yellow-700';
  } else if (scaledScore <= 80) {
    return 'bg-orange-900 border-orange-700';
  } else {
    return 'bg-red-900 border-red-700';
  }
};

const getTextColor = (riskScore: number) => {
  // Scale risk score (0-10) to 0-100
  const scaledScore = riskScore * 10;

  if (scaledScore <= 30) {
    return 'text-green-100';
  } else if (scaledScore <= 60) {
    return 'text-yellow-100';
  } else if (scaledScore <= 80) {
    return 'text-orange-100';
  } else {
    return 'text-red-100';
  }
};

interface GroupedAssets {
  [key: string]: Array<{
    asset: string;
    category: string;
    exposure: number;
    riskScore: number;
  }>;
}

export function ExposureHeatmap() {
  const { exposures } = useExposure();

  // Group assets by category
  const groupedAssets = useMemo(() => {
    return exposures.reduce<GroupedAssets>((acc, exposure) => {
      if (!acc[exposure.category]) {
        acc[exposure.category] = [];
      }
      acc[exposure.category].push(exposure);
      return acc;
    }, {});
  }, [exposures]);

  const categoryOrder = ['forex', 'indices', 'crypto', 'commodities'];
  const categoryLabels: Record<string, string> = {
    forex: 'Forex',
    indices: 'Indices',
    crypto: 'Crypto',
    commodities: 'Commodities',
  };

  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm">
      {/* Label */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Asset Exposure
        </p>
      </div>

      {/* Categories Grid */}
      <div className="space-y-6">
        {categoryOrder.map((category) => {
          const assets = groupedAssets[category] || [];
          if (assets.length === 0) return null;

          return (
            <div key={category}>
              {/* Category Header */}
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-3">
                {categoryLabels[category]}
              </h3>

              {/* Assets Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {assets.map((asset) => (
                  <motion.div
                    key={`${asset.category}-${asset.asset}`}
                    className={`rounded-lg p-4 border-2 transition-colors duration-300 ${getCategoryColor(
                      asset.riskScore
                    )}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    layoutId={`${asset.category}-${asset.asset}`}
                  >
                    {/* Asset Name */}
                    <div className="mb-3">
                      <p className={`text-sm font-bold ${getTextColor(asset.riskScore)}`}>
                        {asset.asset}
                      </p>
                    </div>

                    {/* Risk Score and Exposure */}
                    <div className="space-y-2">
                      {/* Risk Score */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-300 font-medium">
                          Risk
                        </span>
                        <motion.span
                          className={`text-sm font-bold ${getTextColor(asset.riskScore)}`}
                          key={asset.riskScore}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          {asset.riskScore.toFixed(1)}
                        </motion.span>
                      </div>

                      {/* Exposure */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-300 font-medium">
                          Exposure
                        </span>
                        <span className={`text-xs font-bold ${getTextColor(asset.riskScore)}`}>
                          {new Intl.NumberFormat('en-US', {
                            notation: 'compact',
                            compactDisplay: 'short',
                          }).format(asset.exposure)}
                        </span>
                      </div>
                    </div>

                    {/* Risk Level Bar */}
                    <motion.div
                      className="mt-3 w-full h-1.5 bg-slate-700/40 rounded-full overflow-hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                    >
                      <motion.div
                        className={`h-full ${
                          asset.riskScore * 10 <= 30
                            ? 'bg-green-400'
                            : asset.riskScore * 10 <= 60
                              ? 'bg-yellow-400'
                              : asset.riskScore * 10 <= 80
                                ? 'bg-orange-400'
                                : 'bg-red-400'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(asset.riskScore * 10, 100)}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
