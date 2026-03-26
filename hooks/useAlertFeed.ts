'use client';

import { useState, useEffect } from 'react';
import { Alert } from '@/types';

const ALERT_MESSAGES = [
  {
    severity: 'high' as const,
    messages: [
      'Large position opened on EUR/USD',
      'Drawdown threshold breached on GBP/JPY',
      'High volatility detected in S&P 500',
      'Margin requirement increased on Bitcoin',
      'Unusual volume spike in DAX 40',
      'Stop loss triggered on Gold',
      'Leverage ratio exceeded on Ethereum',
      'Feed delay detected on USD/JPY',
    ],
  },
  {
    severity: 'medium' as const,
    messages: [
      'Position size adjustment recommended',
      'Risk threshold approaching on Crude Oil',
      'Correlation change detected',
      'Liquidity warning on Cardano',
      'Spread widening on GBP/USD',
      'API rate limit near threshold',
    ],
  },
  {
    severity: 'low' as const,
    messages: [
      'Daily limit reset complete',
      'Portfolio rebalancing suggested',
      'News event scheduled for EUR/USD',
      'Implied volatility increased',
      'Market hours ending soon',
      'Data synchronization complete',
    ],
  },
  {
    severity: 'critical' as const,
    messages: [
      'Margin call initiated',
      'Account equity critical',
      'Trading halted on position',
      'Automatic liquidation triggered',
    ],
  },
];

const ASSETS = [
  'EUR/USD',
  'GBP/USD',
  'USD/JPY',
  'S&P 500',
  'DAX 40',
  'FTSE 100',
  'Bitcoin',
  'Ethereum',
  'Cardano',
  'Crude Oil',
  'Gold',
  'Natural Gas',
];

export function useAlertFeed() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const generateAlert = () => {
      // Random severity with weighted distribution
      const severityRand = Math.random();
      let severity: Alert['severity'];
      if (severityRand < 0.5) severity = 'low';
      else if (severityRand < 0.8) severity = 'medium';
      else if (severityRand < 0.95) severity = 'high';
      else severity = 'critical';

      const severityGroup = ALERT_MESSAGES.find((m) => m.severity === severity);
      const messages = severityGroup?.messages || [];
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      const randomAsset = ASSETS[Math.floor(Math.random() * ASSETS.length)];

      const newAlert: Alert = {
        id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        severity,
        message: randomMessage,
        asset: randomAsset,
      };

      setAlerts((prev) => {
        const updated = [newAlert, ...prev];
        // Keep only last 20 alerts
        if (updated.length > 20) {
          updated.pop();
        }
        return updated;
      });
    };

    // Fire alert every 3-8 seconds
    const scheduleNextAlert = () => {
      const delay = Math.floor(Math.random() * 5000) + 3000; // 3-8 seconds
      return setTimeout(() => {
        generateAlert();
        scheduleNextAlert();
      }, delay);
    };

    const timeoutId = scheduleNextAlert();

    return () => clearTimeout(timeoutId);
  }, []);

  return { alerts };
}
