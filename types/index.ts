export interface Trade {
  id: string;
  symbol: string;
  direction: 'buy' | 'sell';
  size: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  trader: string;
}

export interface Alert {
  id: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  asset: string;
}

export interface AssetExposure {
  asset: string;
  category: 'forex' | 'indices' | 'crypto' | 'commodities';
  exposure: number;
  riskScore: number;
}

export interface Trader {
  id: string;
  name: string;
  pnl: number;
  volume: number;
  riskScore: number;
  tradeCount: number;
}
