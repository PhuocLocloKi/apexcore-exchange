/* ═══════════════════════════════════════════════════
   SEO helpers — metadata generators
   ═══════════════════════════════════════════════════ */
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from './constants';

interface PageSEO {
  title: string;
  description: string;
  path?: string;
}

export function generatePageMetadata({ title, description, path = '' }: PageSEO): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}
