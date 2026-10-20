/** Global constants */
export const SITE_NAME = 'APEXCORE';
export const SITE_TAGLINE = 'The next-generation exchange for everyone.';
export const SITE_URL = 'https://apexcore.exchange';

/** Header */
export const HEADER_HEIGHT = 76;
export const HEADER_HEIGHT_SCROLLED = 64;
export const SCROLL_THRESHOLD = 40;
export const HIDE_THRESHOLD = 300;

/** Scroll */
export const LENIS_LERP = 0.085;
export const LENIS_WHEEL_MULTIPLIER = 1;

/** Performance */
export const PARTICLE_COUNT_HIGH = 4000;
export const PARTICLE_COUNT_MEDIUM = 1500;

/** Candlestick chart */
export const CANDLE_COUNT_DESKTOP = 52;
export const CANDLE_COUNT_MOBILE = 24;
export const CANDLE_INTERVAL_MS = 650;
export const CANDLE_START_PRICE = 1248;
export const CANDLE_INTRO_DURATION = 2.6; // seconds

/** Breakpoints (match Tailwind) */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
