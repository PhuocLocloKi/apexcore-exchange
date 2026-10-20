'use client';
/* ═══════════════════════════════════════════════════
   Lenis Smooth Scroll Hook
   Buttery smooth inertial scrolling synced to ScrollTrigger
   ═══════════════════════════════════════════════════ */
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/utils';

let globalLenis: Lenis | null = null;

/** Get the singleton Lenis instance */
export function getLenis(): Lenis | null {
  return globalLenis;
}

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;

    // Keep GSAP ScrollTrigger in sync with Lenis smooth scroll
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      globalLenis = null;
    };
  }, []);

  return lenisRef;
}
