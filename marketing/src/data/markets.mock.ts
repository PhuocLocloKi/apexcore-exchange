/* ═══════════════════════════════════════════════════
   Market ticker data — DEMO DATA (fictional symbols)
   ═══════════════════════════════════════════════════ */
import type { TickerItem, MarketRow } from '@/types';

/** Ticker tape items */
export const tickerItems: TickerItem[] = [
  { symbol: 'APX', price: 1248.32, change: 3.42 },
  { symbol: 'BTC', price: 67842.10, change: 1.87 },
  { symbol: 'ETH', price: 3521.45, change: -0.94 },
  { symbol: 'SOL', price: 187.63, change: 5.21 },
  { symbol: 'AVAX', price: 42.18, change: -2.13 },
  { symbol: 'DOT', price: 8.97, change: 0.64 },
  { symbol: 'LINK', price: 18.34, change: -1.52 },
  { symbol: 'MATIC', price: 1.12, change: 4.07 },
];

/** Markets table rows — 6 rows for teaser */
export const marketRows: MarketRow[] = [
  {
    symbol: 'APX',
    name: 'ApexCore Token',
    price: 1248.32,
    change24h: 3.42,
    sparkline: [1200, 1210, 1195, 1220, 1235, 1248, 1240, 1248],
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67842.10,
    change24h: 1.87,
    sparkline: [66800, 67100, 67400, 67200, 67600, 67842],
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3521.45,
    change24h: -0.94,
    sparkline: [3580, 3560, 3540, 3530, 3510, 3521],
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: 187.63,
    change24h: 5.21,
    sparkline: [175, 178, 180, 183, 185, 187],
  },
  {
    symbol: 'AVAX',
    name: 'Avalanche',
    price: 42.18,
    change24h: -2.13,
    sparkline: [44, 43.5, 43, 42.8, 42.3, 42.18],
  },
  {
    symbol: 'DOT',
    name: 'Polkadot',
    price: 8.97,
    change24h: 0.64,
    sparkline: [8.8, 8.85, 8.9, 8.92, 8.95, 8.97],
  },
];
