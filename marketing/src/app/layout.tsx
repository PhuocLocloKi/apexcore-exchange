import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import ThemeProvider from '@/components/providers/ThemeProvider';
import Header from '@/components/layout/Header';

/* ── Self-hosted Google Fonts via next/font ──────── */
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-display',
  display: 'swap',
  weight: ['600', '700'],
});

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

/* ── SEO metadata ─────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: 'APEXCORE — The Next-Generation Exchange',
    template: '%s | APEXCORE',
  },
  description:
    'APEXCORE is a premium digital asset exchange offering spot, futures, and earn products. Modern, fast, and trusted by millions worldwide.',
  metadataBase: new URL('https://apexcore.exchange'),
  openGraph: {
    title: 'APEXCORE — The Next-Generation Exchange',
    description:
      'Trade spot, futures, and earn products on a modern, premium exchange platform.',
    siteName: 'APEXCORE',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APEXCORE — The Next-Generation Exchange',
    description:
      'Trade spot, futures, and earn products on a modern, premium exchange platform.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* ── JSON-LD structured data ──────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'APEXCORE',
  url: 'https://apexcore.exchange',
  description: 'A next-generation digital asset exchange.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg-0 text-text-1 font-body antialiased">
        {/* Skip to content link for accessibility */}
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>

        <ThemeProvider>
          <SmoothScrollProvider>
            {/* Film grain overlay */}
            <div className="grain-overlay" aria-hidden="true" />

            {/* Fixed Header */}
            <Header />

            {/* Main content */}
            <main id="main-content">
              {children}
            </main>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
