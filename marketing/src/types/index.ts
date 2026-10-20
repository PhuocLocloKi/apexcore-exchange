/* ═══════════════════════════════════════════════════
   Global type definitions
   ═══════════════════════════════════════════════════ */

/** Navigation item */
export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}

/** Stats data */
export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

/** Market data (demo) */
export interface MarketRow {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  sparkline?: number[];
}

/** Feature panel */
export interface FeaturePanel {
  index: string;
  title: string;
  description: string;
  bullets: string[];
}

/** Testimonial */
export interface TestimonialItem {
  avatar: string;
  quote: string;
  name: string;
  role: string;
}

/** FAQ item */
export interface FAQItem {
  question: string;
  answer: string;
}

/** Step item */
export interface StepItem {
  title: string;
  description: string;
}

/** Ticker item */
export interface TickerItem {
  symbol: string;
  price: number;
  change: number;
}
