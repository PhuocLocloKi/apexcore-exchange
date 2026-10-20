/** Custom easing curves used across the site */
export const easing = {
  /** Micro interactions: hover, focus, toggle */
  micro: 'power2.out',
  /** Content reveal animations */
  reveal: 'power3.out',
  /** Heading line-by-line reveal */
  headingReveal: 'power4.out',
  /** Panel and page transitions */
  panel: 'power4.inOut',
} as const;

/** Duration constants in seconds */
export const duration = {
  micro: 0.25,
  reveal: 1.0,
  heading: 1.0,
  panel: 0.85,
  scrub: 1, // scrub smoothing factor
} as const;

/** Stagger delays */
export const stagger = {
  heading: 0.08,
  megaMenuItem: 0.04,
  general: 0.06,
} as const;
