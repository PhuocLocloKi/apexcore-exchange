/* ═══════════════════════════════════════════════════════════
   Zustand UI Store — theme, menu, performance tier, language
   ═══════════════════════════════════════════════════════════ */
import { create } from 'zustand';

export type Theme = 'dark' | 'light';
export type PerformanceTier = 'high' | 'medium' | 'low';
export type Language = 'en' | 'vi';

interface UIState {
  /* Theme */
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;

  /* Mobile menu */
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  /* Mega menu */
  activeMegaMenu: string | null;
  setActiveMegaMenu: (id: string | null) => void;

  /* Command palette */
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  /* Performance */
  performanceTier: PerformanceTier;
  setPerformanceTier: (tier: PerformanceTier) => void;

  /* Language */
  language: Language;
  setLanguage: (lang: Language) => void;

  /* Preloader */
  isPreloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  /* Theme — initialized from localStorage in the provider */
  theme: 'dark',
  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== 'undefined') {
      localStorage.setItem('apexcore-theme', theme);
      document.documentElement.classList.toggle('light', theme === 'light');
    }
  },
  toggleTheme: () =>
    set((state) => {
      const next: Theme = state.theme === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        localStorage.setItem('apexcore-theme', next);
        document.documentElement.classList.toggle('light', next === 'light');
      }
      return { theme: next };
    }),

  /* Mobile menu */
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),

  /* Mega menu */
  activeMegaMenu: null,
  setActiveMegaMenu: (id) => set({ activeMegaMenu: id }),

  /* Command palette */
  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),

  /* Performance */
  performanceTier: 'high',
  setPerformanceTier: (tier) => set({ performanceTier: tier }),

  /* Language */
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),

  /* Preloader */
  isPreloaderDone: false,
  setPreloaderDone: (done) => set({ isPreloaderDone: done }),
}));
