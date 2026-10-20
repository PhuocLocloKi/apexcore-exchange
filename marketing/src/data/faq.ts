/* ═══════════════════════════════════════════════════
   FAQ data
   ═══════════════════════════════════════════════════ */
import type { FAQItem } from '@/types';

export const faqItems: FAQItem[] = [
  {
    question: 'How do I create an account?',
    answer:
      'Click "Sign up" and follow the three-step process: enter your email, verify your identity, and set up two-factor authentication. The entire process takes under five minutes.',
  },
  {
    question: 'What trading pairs are available?',
    answer:
      'APEXCORE offers over 300 spot pairs and 150 futures contracts across major and emerging digital assets. New listings are added weekly based on community governance votes.',
  },
  {
    question: 'How does the Earn program work?',
    answer:
      'Choose between Flexible Savings (withdraw anytime) or Fixed Staking (30, 60, or 90-day terms for higher yields). Rewards are calculated and distributed daily to your wallet.',
  },
  {
    question: 'Is my capital safe?',
    answer:
      'APEXCORE maintains a verifiable proof-of-reserves system, stores 95% of assets in cold storage, and provides an insurance fund backed by platform revenue. All security measures are independently audited.',
  },
];
