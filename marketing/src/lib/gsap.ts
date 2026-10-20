/* GSAP plugin registration — import this once at the app root */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Disable GSAP's built-in lag smoothing so Lenis stays in control
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger };
