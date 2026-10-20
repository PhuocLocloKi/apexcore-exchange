/* ═══════════════════════════════════════════════════
   Navigation data — UI-only, all links go to # or placeholder routes
   ═══════════════════════════════════════════════════ */
import type { NavItem } from '@/types';

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Buy Crypto',
    href: '#',
    children: [
      { label: 'Card Payment', href: '#', description: 'Buy crypto instantly with Visa or Mastercard' },
      { label: 'Bank Transfer', href: '#', description: 'Deposit via SEPA, wire, or local bank' },
      { label: 'P2P Marketplace', href: '#', description: 'Trade directly with other users' },
      { label: 'Recurring Buy', href: '#', description: 'Set up automatic purchases on a schedule' },
    ],
  },
  {
    label: 'Markets',
    href: '/markets',
    children: [
      { label: 'Market Overview', href: '/markets', description: 'All trading pairs at a glance' },
      { label: 'Top Gainers', href: '#', description: 'Best performing assets today' },
      { label: 'New Listings', href: '#', description: 'Recently added trading pairs' },
      { label: 'Heatmap', href: '#', description: 'Visual market performance overview' },
    ],
  },
  {
    label: 'Trade',
    href: '#',
    children: [
      { label: 'Spot', href: '#', description: 'Buy and sell at market price' },
      { label: 'Margin', href: '#', description: 'Trade with leverage up to 10x' },
      { label: 'Convert', href: '#', description: 'Simple swap between assets' },
      { label: 'Strategy Bots', href: '#', description: 'Automate your trading strategies' },
      { label: 'Trading Academy', href: '#', description: 'Learn from expert tutorials' },
    ],
  },
  {
    label: 'Futures',
    href: '#',
    children: [
      { label: 'USDT-M Futures', href: '#', description: 'Perpetual contracts settled in USDT' },
      { label: 'Coin-M Futures', href: '#', description: 'Contracts settled in the base asset' },
      { label: 'Copy Trading', href: '#', description: 'Follow top traders automatically' },
      { label: 'Demo Mode', href: '#', description: 'Practice with paper trading' },
    ],
  },
  {
    label: 'Earn',
    href: '/earn',
    children: [
      { label: 'Flexible Savings', href: '#', description: 'Earn interest, withdraw anytime' },
      { label: 'Fixed Staking', href: '#', description: 'Lock assets for higher returns' },
      { label: 'Launchpool', href: '#', description: 'Farm new token rewards' },
      { label: 'Rewards Hub', href: '#', description: 'Claim bonuses and promotions' },
    ],
  },
  {
    label: 'Square',
    href: '#',
    children: [
      { label: 'Community Feed', href: '#', description: 'Discuss markets with traders' },
      { label: 'Creators', href: '#', description: 'Follow analyst content' },
      { label: 'Announcements', href: '#', description: 'Official platform updates' },
    ],
  },
  {
    label: 'Wallet',
    href: '#',
    children: [
      { label: 'Overview', href: '#', description: 'Total portfolio at a glance' },
      { label: 'Funding', href: '#', description: 'Deposit and withdrawal history' },
      { label: 'Spot Wallet', href: '#', description: 'Assets available for trading' },
      { label: 'Transaction History', href: '#', description: 'Complete activity log' },
    ],
  },
];
