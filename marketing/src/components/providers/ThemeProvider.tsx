'use client';
/* ═══════════════════════════════════════════════════
   Theme Provider
   Reads saved theme from localStorage, syncs to HTML class
   ═══════════════════════════════════════════════════ */
import { type ReactNode, useEffect } from 'react';
import { useUIStore, type Theme } from '@/store/ui';

interface Props {
  children: ReactNode;
}

export default function ThemeProvider({ children }: Props) {
  const setTheme = useUIStore((s) => s.setTheme);

  useEffect(() => {
    // Check localStorage first, then OS preference
    const saved = localStorage.getItem('apexcore-theme') as Theme | null;
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, [setTheme]);

  return <>{children}</>;
}
