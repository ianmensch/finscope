'use client';

import { Activity, TrendingUp, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useChartStore } from '@/store/chartStore';
import { useMarketStore } from '@/store/marketStore';
import { formatCompact } from '@/lib/utils/format';
import { formatPercent } from '@/lib/math/precision';
import { useState, useCallback, useEffect, useRef } from 'react';
import { searchCoins, toBinancePair } from '@/lib/api/coingecko';

export function Header() {
  const { isConnected, symbol, setSymbol } = useChartStore();
  const { globalData } = useMarketStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ id: string; name: string; symbol: string; thumb: string }[]>([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    try {
      const results = await searchCoins(query);
      setSearchResults(results);
      setShowResults(true);
    } catch {
      setSearchResults([]);
    }
  }, []);

  const selectCoin = useCallback((coinSymbol: string) => {
    const pair = toBinancePair(coinSymbol);
    setSymbol(pair);
    setShowResults(false);
    setSearchQuery('');
  }, [setSymbol]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-14 border-b border-border bg-card px-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-500" />
          <span className="font-bold text-lg">FinScope</span>
        </div>

        <div className="relative" ref={searchRef}>
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search coin..."
            className="pl-8 w-56 h-8 text-sm"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => searchResults.length > 0 && setShowResults(true)}
          />
          {showResults && searchResults.length > 0 && (
            <div className="absolute top-full mt-1 left-0 w-72 bg-card border border-border rounded-md shadow-lg z-50 max-h-64 overflow-y-auto">
              {searchResults.map((coin) => (
                <button
                  key={coin.id}
                  className="w-full px-3 py-2 text-left hover:bg-accent flex items-center gap-2 text-sm"
                  onClick={() => selectCoin(coin.symbol)}
                >
                  <img src={coin.thumb} alt="" className="w-5 h-5 rounded-full" />
                  <span className="font-medium">{coin.name}</span>
                  <span className="text-muted-foreground uppercase">{coin.symbol}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <Badge variant="outline" className="font-mono text-xs">
          {symbol}
        </Badge>
      </div>

      <div className="flex items-center gap-4 text-sm">
        {globalData && (
          <>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-muted-foreground">Total MCap:</span>
              <span className="font-medium">{formatCompact(globalData.total_market_cap.usd)}</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-muted-foreground">24h:</span>
              <span
                className={`font-medium ${
                  globalData.market_cap_change_percentage_24h_usd >= 0
                    ? 'text-emerald-500'
                    : 'text-red-500'
                }`}
              >
                {formatPercent(globalData.market_cap_change_percentage_24h_usd)}
              </span>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-muted-foreground">BTC Dom:</span>
              <span className="font-medium">
                {globalData.market_cap_percentage.btc?.toFixed(1)}%
              </span>
            </div>
          </>
        )}

        <div className="flex items-center gap-1.5">
          <Activity
            className={`h-3.5 w-3.5 ${isConnected ? 'text-emerald-500' : 'text-red-500'}`}
          />
          <span className="text-xs text-muted-foreground">
            {isConnected ? 'Live' : 'Disconnected'}
          </span>
        </div>
      </div>
    </header>
  );
}
