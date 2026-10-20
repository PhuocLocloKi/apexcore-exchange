/* ═══════════════════════════════════════════════════
   Feature panels — horizontal scroller data
   ═══════════════════════════════════════════════════ */
import type { FeaturePanel } from '@/types';

export const features: FeaturePanel[] = [
  {
    index: '01',
    title: 'Spot & Futures',
    description:
      'Execute trades with sub-millisecond latency on over 300 pairs. Advanced order types, cross-margin, and real-time risk management.',
    bullets: [
      'Limit, market, stop-limit, and OCO orders',
      'Up to 125x leverage on futures',
      'Unified margin across positions',
    ],
  },
  {
    index: '02',
    title: 'Earn',
    description:
      'Grow your holdings passively with flexible savings, fixed staking, and launchpool farming. Rewards calculated and distributed daily.',
    bullets: [
      'Flexible: withdraw anytime, earn daily',
      'Fixed: lock 30/60/90 days for higher APY',
      'Launchpool: farm new token rewards',
    ],
  },
  {
    index: '03',
    title: 'Wallet',
    description:
      'Multi-chain wallet supporting 20+ networks. Deposit, withdraw, and manage all your assets from a single dashboard.',
    bullets: [
      'EVM, Solana, Bitcoin, and more',
      'Instant internal transfers',
      'Full transaction history and export',
    ],
  },
  {
    index: '04',
    title: 'Security',
    description:
      'Institutional-grade protection with proof of reserves, cold storage, and layered authentication. Your assets, verifiably safe.',
    bullets: [
      'Merkle-tree proof of reserves',
      '95% cold storage policy',
      '2FA, anti-phishing code, device management',
    ],
  },
  {
    index: '05',
    title: 'Community',
    description:
      'Join millions of traders on APEXCORE Square. Share analyses, follow creators, and stay updated with real-time announcements.',
    bullets: [
      'Social trading feed',
      'Creator program with rewards',
      'Governance and voting',
    ],
  },
];
