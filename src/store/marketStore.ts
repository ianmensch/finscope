import { create } from 'zustand';
import type { CoinMarketData, MarketGlobalData } from '@/types/market';

interface MarketState {
  coins: CoinMarketData[];
  globalData: MarketGlobalData | null;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  selectedCategory: string;

  setCoins: (coins: CoinMarketData[]) => void;
  setGlobalData: (data: MarketGlobalData) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSelectedCategory: (category: string) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  coins: [],
  globalData: null,
  searchQuery: '',
  isLoading: false,
  error: null,
  selectedCategory: 'all',

  setCoins: (coins) => set({ coins }),
  setGlobalData: (globalData) => set({ globalData }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
}));
