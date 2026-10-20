'use client';
/* ═══════════════════════════════════════════════════
   usePerformanceTier — auto-detect device capability
   GPU hints, device memory, hardware concurrency, FPS
   ═══════════════════════════════════════════════════ */
import { useEffect } from 'react';
import { useUIStore, type PerformanceTier } from '@/store/ui';

function detectTier(): PerformanceTier {
  if (typeof window === 'undefined') return 'high';

  // Touch = likely mobile → low tier
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const memory = (navigator as any).deviceMemory as number | undefined;
  const cores = navigator.hardwareConcurrency ?? 4;

  // Low tier: touch device with limited resources
  if (isTouch && (memory !== undefined ? memory <= 4 : true) && cores <= 4) {
    return 'low';
  }

  // Medium tier: desktop with limited GPU / memory
  if (memory !== undefined && memory <= 4) return 'medium';
  if (cores <= 4) return 'medium';

  return 'high';
}

export function usePerformanceTier(): PerformanceTier {
  const tier = useUIStore((s) => s.performanceTier);
  const setTier = useUIStore((s) => s.setPerformanceTier);

  useEffect(() => {
    setTier(detectTier());
  }, [setTier]);

  return tier;
}
