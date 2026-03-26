'use client';

import { useLivePNL } from '@/hooks/useLivePNL';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo } from 'react';

export function PNLTicker() {
  const { totalPNL, delta, percentChange } = useLivePNL();

  // Memoize formatted values to prevent unnecessary recalculations
  const formattedPNL = useMemo(() => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(totalPNL);
  }, [totalPNL]);

  const formattedDelta = useMemo(() => {
    const sign = delta >= 0 ? '+' : '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(delta)
      .replace(/^/, sign);
  }, [delta]);

  const isDeltaPositive = delta >= 0;
  const isPercentChangePositive = percentChange >= 0;

  return (
    <motion.div
      className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Label */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Total PNL
        </p>
      </div>

      {/* Main PNL Display */}
      <motion.div
        className="flex items-end justify-between mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <motion.h2
          key={totalPNL}
          className="text-4xl font-bold text-white font-mono"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, type: 'spring', stiffness: 100 }}
        >
          {formattedPNL}
        </motion.h2>

        {/* 24h Change Badge */}
        <motion.div
          className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 backdrop-blur-sm ${
            isPercentChangePositive
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-red-500/20 text-red-300 border border-red-500/30'
          }`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {isPercentChangePositive ? (
            <ArrowUp className="w-3 h-3" />
          ) : (
            <ArrowDown className="w-3 h-3" />
          )}
          {Math.abs(percentChange).toFixed(2)}%
        </motion.div>
      </motion.div>

      {/* Delta Display */}
      <motion.div
        className={`flex items-center gap-2 ${
          isDeltaPositive ? 'text-emerald-400' : 'text-red-400'
        }`}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        {isDeltaPositive ? (
          <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
        ) : (
          <ArrowDown className="w-4 h-4" strokeWidth={2.5} />
        )}
        <span className="text-sm font-semibold font-mono">{formattedDelta}</span>
        <span className="text-xs text-slate-400 ml-1">this session</span>
      </motion.div>
    </motion.div>
  );
}
