import { AssetExposure } from '@/types';

export const mockAssets: AssetExposure[] = [
  // Forex (3 assets)
  {
    asset: 'EUR/USD',
    category: 'forex',
    exposure: 125000,
    riskScore: 6.2,
  },
  {
    asset: 'GBP/USD',
    category: 'forex',
    exposure: 95000,
    riskScore: 6.8,
  },
  {
    asset: 'USD/JPY',
    category: 'forex',
    exposure: 110000,
    riskScore: 7.1,
  },

  // Indices (3 assets)
  {
    asset: 'S&P 500',
    category: 'indices',
    exposure: 250000,
    riskScore: 5.5,
  },
  {
    asset: 'DAX 40',
    category: 'indices',
    exposure: 180000,
    riskScore: 6.3,
  },
  {
    asset: 'FTSE 100',
    category: 'indices',
    exposure: 145000,
    riskScore: 5.9,
  },

  // Crypto (3 assets)
  {
    asset: 'Bitcoin',
    category: 'crypto',
    exposure: 320000,
    riskScore: 8.5,
  },
  {
    asset: 'Ethereum',
    category: 'crypto',
    exposure: 210000,
    riskScore: 8.2,
  },
  {
    asset: 'Cardano',
    category: 'crypto',
    exposure: 75000,
    riskScore: 8.7,
  },

  // Commodities (3 assets)
  {
    asset: 'Crude Oil',
    category: 'commodities',
    exposure: 165000,
    riskScore: 7.4,
  },
  {
    asset: 'Gold',
    category: 'commodities',
    exposure: 195000,
    riskScore: 6.1,
  },
  {
    asset: 'Natural Gas',
    category: 'commodities',
    exposure: 85000,
    riskScore: 7.8,
  },
];
