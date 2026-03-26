'use client';

import { useState, useEffect } from 'react';

interface LivePNL {
  totalPNL: number;
  delta: number;
  percentChange: number;
}

export function useLivePNL() {
  const [pnl, setPnl] = useState<LivePNL>({
    totalPNL: 124830.5,
    delta: 0,
    percentChange: 0,
  });

  useEffect(() => {
    let previousPNL = 124830.5;

    const interval = setInterval(() => {
      setPnl((prev) => {
        // Generate random fluctuation: +/- 0.5% of current value
        const maxFluctuation = prev.totalPNL * 0.005;
        const randomChangeAmount = (Math.random() - 0.5) * 2 * maxFluctuation;
        const newPNL = Math.max(0, prev.totalPNL + randomChangeAmount);

        const delta = newPNL - previousPNL;
        const percentChange = (delta / previousPNL) * 100;

        previousPNL = newPNL;

        return {
          totalPNL: newPNL,
          delta,
          percentChange,
        };
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return pnl;
}
