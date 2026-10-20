'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUIStore } from '@/store/ui';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const { theme, toggleTheme, isMobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Markets', href: '/trade.html?mode=spot' },
    { label: 'Trade', href: '/trade.html' },
    { label: 'Futures', href: '/trade.html?mode=futures&symbol=BTCUSDT' },
    { label: 'Earn', href: '/earn' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-header transition-all duration-300 ${
        scrolled
          ? 'h-16 bg-bg-0/92 backdrop-blur-md border-b border-line shadow-card'
          : 'h-[72px] bg-bg-0/60 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      <div className="container-main h-full flex items-center justify-between">
        {/* Left: Logo + Terminal live badge */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center transition-transform duration-micro group-hover:scale-105 shadow-gold-glow">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-ink" />
            </div>
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-text-0">
              APEXCORE
            </span>
          </Link>

          {/* Quick link to exchange cockpit */}
          <a
            href="/trade.html"
            className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent font-mono text-[11px] font-semibold hover:bg-accent/20 transition-all"
            title="Truy cập buồng lái giao dịch APEXCORE"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-up animate-pulse" />
            SÀN GIAO DỊCH
            <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-text-1 hover:text-text-0 hover:bg-white/[0.04] transition-colors duration-micro"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right action cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-line text-text-1 hover:text-text-0 hover:border-text-2 bg-white/[0.02] transition-colors duration-micro"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Log in — connects to exchange login */}
          <a
            href="/login.html"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-text-1 hover:text-text-0 transition-colors duration-micro"
          >
            Log in
          </a>

          {/* Sign up — connects to exchange register */}
          <a
            href="/register.html"
            className="inline-flex items-center justify-center h-9 sm:h-10 px-4 sm:px-5 rounded-full bg-accent text-accent-ink font-semibold text-xs sm:text-sm tracking-wide transition-all duration-micro hover:shadow-gold-glow hover:scale-[1.02]"
          >
            Sign up
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center border border-line text-text-0 hover:border-text-2 transition-colors ml-1"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-bg-0/95 backdrop-blur-xl border-b border-line px-6 py-6 shadow-2xl animate-fade-in">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-medium text-text-0 hover:text-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-line flex flex-col gap-3">
              <a
                href="/trade.html"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-full bg-accent/15 border border-accent/40 text-accent font-semibold text-sm"
              >
                Vào Sàn Giao Dịch
              </a>
              <a
                href="/login.html"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 text-sm font-medium text-text-1 hover:text-text-0"
              >
                Log in
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
