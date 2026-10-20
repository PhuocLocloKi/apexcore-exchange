/* ═══════════════════════════════════════════════════
   Stats band data — DEMO DATA
   ═══════════════════════════════════════════════════ */
import type { StatItem } from '@/types';

export const stats: StatItem[] = [
  { label: 'Users', value: 10_000_000, suffix: '+' },
  { label: '24h Volume', value: 2_400_000_000, prefix: '$' },
  { label: 'Countries', value: 180, suffix: '+' },
  { label: 'Uptime', value: 99.99, suffix: '%' },
];
