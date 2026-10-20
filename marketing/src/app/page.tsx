/* ═══════════════════════════════════════════════════
   Home Page — Phase 1 scaffold
   Demonstrates design tokens, typography, and smooth scroll
   ═══════════════════════════════════════════════════ */

import CandlestickHeroChart from '@/components/hero/CandlestickHeroChart';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ── Hero section ─────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-[100svh] h-[100svh] overflow-hidden pt-16 sm:pt-20 pb-4">
        <div className="container-main text-center relative z-10 flex flex-col items-center -mt-14 sm:-mt-20">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-white/[0.03] text-xs text-text-1 font-medium mb-3 sm:mb-4 backdrop-blur-sm shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>Trusted by traders in 180 countries</span>
          </div>

          {/* 2-line Display Headline */}
          <h1
            className="hero-headline font-display mx-auto mb-3 sm:mb-4 text-center text-text-0"
            style={{
              fontSize: 'clamp(2.75rem, min(7.5vw, 13vh), 7rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              maxWidth: 'none',
            }}
          >
            <span className="block whitespace-nowrap">See the market</span>
            <span className="block whitespace-nowrap">
              before it <span className="text-gold">moves.</span>
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-base md:text-lg text-text-1 max-w-xl mx-auto mb-5 sm:mb-6 leading-relaxed">
            Follow stocks, trends and portfolios with clear charts, fast data and a calm, focused interface.
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <a
              href="/trade.html"
              className="inline-flex items-center justify-center h-11 sm:h-12 px-7 sm:px-8 rounded-full bg-accent text-accent-ink font-semibold text-sm tracking-wide transition-all duration-micro hover:shadow-gold-glow hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-accent"
            >
              Get started
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center h-11 sm:h-12 px-7 sm:px-8 rounded-full border border-line text-text-0 font-semibold text-sm tracking-wide transition-all duration-micro hover:border-text-2 hover:bg-white/[0.04]"
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Candlestick chart sits behind and below content */}
        <CandlestickHeroChart />
      </section>

      {/* ── Stats band placeholder ───────────────── */}
      <section className="border-y border-line">
        <div className="container-main py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-line">
            {[
              { label: 'Users', value: '10M+' },
              { label: '24h Volume', value: '$2.4B' },
              { label: 'Countries', value: '180+' },
              { label: 'Uptime', value: '99.99%' },
            ].map((stat, i) => (
              <div key={i} className="text-center lg:px-8">
                <div className="font-display text-h2 text-text-0 tabular-nums">
                  {stat.value}
                </div>
                <div className="caption mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature section placeholder ───────────── */}
      <section id="features" className="section-padding">
        <div className="container-main">
          <div className="section-label">02 / Platform</div>
          <h2 className="font-display text-h1 text-text-0 max-w-3xl mb-6">
            Everything you need,{' '}
            <span className="text-gold">nothing you don&apos;t.</span>
          </h2>
          <p className="text-body-l text-text-1 max-w-xl mb-16">
            Five powerful products, one unified interface. Every tool is designed
            to keep you focused on the market.
          </p>

          {/* Glass cards grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Spot & Futures', desc: 'Execute trades with sub-millisecond latency across hundreds of pairs.' },
              { title: 'Earn', desc: 'Grow your portfolio with flexible and fixed staking options.' },
              { title: 'Wallet', desc: 'Multi-chain support with institutional-grade security.' },
              { title: 'Security', desc: 'Proof of reserves, cold storage, and 2FA protection.' },
              { title: 'Community', desc: 'Connect with millions of traders and share strategies.' },
              { title: 'Analytics', desc: 'Advanced charting, heatmaps, and real-time market data.' },
            ].map((card, i) => (
              <div
                key={i}
                className="glass rounded-card p-8 transition-all duration-micro hover:-translate-y-1.5 hover:shadow-card group"
              >
                <div className="text-accent text-caption mb-4">0{i + 1}</div>
                <h3 className="font-display text-h3 text-text-0 mb-3">
                  {card.title}
                </h3>
                <p className="text-body text-text-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA placeholder ──────────────────────── */}
      <section className="section-padding bg-bg-1">
        <div className="container-main text-center">
          <h2 className="font-display text-h1 text-text-0 mb-8">
            Start in <span className="text-gold">minutes.</span>
          </h2>
          <p className="text-body-l text-text-1 max-w-md mx-auto mb-10">
            Create your account, verify your identity, and start exploring
            the market in under five minutes.
          </p>
          <a
            href="/signup"
            className="inline-flex items-center justify-center h-14 px-12 rounded-pill bg-accent text-accent-ink font-semibold tracking-wide transition-all duration-micro hover:shadow-gold-glow hover:scale-[1.02]"
          >
            Create free account
          </a>
        </div>
      </section>

      {/* ── Footer placeholder ───────────────────── */}
      <footer className="border-t border-line py-12">
        <div className="container-main">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-text-2 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-accent" />
              <span className="font-display font-bold text-text-0">APEXCORE</span>
            </div>
            <p>© 2026 APEXCORE. All rights reserved. Demo data — not financial advice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
