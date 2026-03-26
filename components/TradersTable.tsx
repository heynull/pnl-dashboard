'use client';

import { useState, useMemo } from 'react';
import { mockTraders } from '@/data/mockTraders';
import { Trader } from '@/types';
import { ArrowUp, ArrowDown } from 'lucide-react';

type SortColumn = 'name' | 'pnl' | 'volume' | 'riskScore' | 'tradeCount';
type SortDirection = 'asc' | 'desc';

const getRiskScoreColor = (riskScore: number) => {
  if (riskScore < 5) {
    return 'bg-green-900/30 text-green-300 border-green-700/50';
  } else if (riskScore < 7) {
    return 'bg-yellow-900/30 text-yellow-300 border-yellow-700/50';
  } else {
    return 'bg-red-900/30 text-red-300 border-red-700/50';
  }
};

interface SortState {
  column: SortColumn | null;
  direction: SortDirection;
}

export function TradersTable() {
  const [sortState, setSortState] = useState<SortState>({
    column: null,
    direction: 'asc',
  });

  // Sorting logic
  const sortedTraders = useMemo(() => {
    if (!sortState.column) {
      return mockTraders;
    }

    const sorted = [...mockTraders].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortState.column) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'pnl':
          aValue = a.pnl;
          bValue = b.pnl;
          break;
        case 'volume':
          aValue = a.volume;
          bValue = b.volume;
          break;
        case 'riskScore':
          aValue = a.riskScore;
          bValue = b.riskScore;
          break;
        case 'tradeCount':
          aValue = a.tradeCount;
          bValue = b.tradeCount;
          break;
        default:
          return 0;
      }

      if (typeof aValue === 'string') {
        return sortState.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortState.direction === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return sorted;
  }, [sortState]);

  const handleColumnSort = (column: SortColumn) => {
    if (sortState.column === column) {
      // Toggle direction if same column
      setSortState({
        column,
        direction: sortState.direction === 'asc' ? 'desc' : 'asc',
      });
    } else {
      // Set new column with asc direction
      setSortState({
        column,
        direction: 'asc',
      });
    }
  };

  const SortIndicator = ({ column }: { column: SortColumn }) => {
    if (sortState.column !== column) return null;

    return (
      <span className="ml-2 inline-flex">
        {sortState.direction === 'asc' ? (
          <ArrowUp className="w-4 h-4" />
        ) : (
          <ArrowDown className="w-4 h-4" />
        )}
      </span>
    );
  };

  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm">
      {/* Label */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Top Traders
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleColumnSort('name')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-300 uppercase tracking-wide hover:text-slate-100 transition-colors cursor-pointer"
                >
                  Trader
                  <SortIndicator column="name" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleColumnSort('pnl')}
                  className="flex items-center justify-end gap-1 text-xs font-semibold text-slate-300 uppercase tracking-wide hover:text-slate-100 transition-colors cursor-pointer ml-auto"
                >
                  PNL
                  <SortIndicator column="pnl" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleColumnSort('volume')}
                  className="flex items-center justify-end gap-1 text-xs font-semibold text-slate-300 uppercase tracking-wide hover:text-slate-100 transition-colors cursor-pointer ml-auto"
                >
                  Volume
                  <SortIndicator column="volume" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleColumnSort('riskScore')}
                  className="flex items-center justify-end gap-1 text-xs font-semibold text-slate-300 uppercase tracking-wide hover:text-slate-100 transition-colors cursor-pointer ml-auto"
                >
                  Risk Score
                  <SortIndicator column="riskScore" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleColumnSort('tradeCount')}
                  className="flex items-center justify-end gap-1 text-xs font-semibold text-slate-300 uppercase tracking-wide hover:text-slate-100 transition-colors cursor-pointer ml-auto"
                >
                  Trades
                  <SortIndicator column="tradeCount" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedTraders.map((trader, index) => (
              <tr
                key={trader.id}
                className={`border-b border-slate-700/30 transition-colors hover:bg-slate-800/30 ${
                  index % 2 === 0 ? 'bg-slate-800/10' : 'bg-transparent'
                }`}
              >
                {/* Trader Name */}
                <td className="py-3 px-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      {trader.name}
                    </p>
                    <p className="text-xs text-slate-500">{trader.id}</p>
                  </div>
                </td>

                {/* PNL */}
                <td className="py-3 px-4 text-right">
                  <p
                    className={`text-sm font-bold font-mono ${
                      trader.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {trader.pnl >= 0 ? '+' : ''}
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(trader.pnl)}
                  </p>
                </td>

                {/* Volume */}
                <td className="py-3 px-4 text-right">
                  <p className="text-sm text-slate-300 font-mono">
                    {new Intl.NumberFormat('en-US', {
                      notation: 'compact',
                      compactDisplay: 'short',
                    }).format(trader.volume)}
                  </p>
                </td>

                {/* Risk Score */}
                <td className="py-3 px-4 text-right">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getRiskScoreColor(
                      trader.riskScore
                    )}`}
                  >
                    {trader.riskScore.toFixed(1)}
                  </span>
                </td>

                {/* Trade Count */}
                <td className="py-3 px-4 text-right">
                  <p className="text-sm text-slate-300 font-semibold">
                    {trader.tradeCount}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <p className="text-xs text-slate-400">
          Showing {sortedTraders.length} traders
        </p>
      </div>
    </div>
  );
}
