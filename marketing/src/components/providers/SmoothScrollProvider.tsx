'use client';
/* ═══════════════════════════════════════════════════
   SmoothScroll Provider
   Initializes Lenis + GSAP ScrollTrigger sync
   Wraps the app to provide smooth scrolling everywhere
   ═══════════════════════════════════════════════════ */
import { type ReactNode } from 'react';
import { useLenis } from '@/hooks/useLenis';

interface Props {
  children: ReactNode;
}

export default function SmoothScrollProvider({ children }: Props) {
  useLenis();
  return <>{children}</>;
}
