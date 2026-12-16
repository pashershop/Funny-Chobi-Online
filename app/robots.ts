import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/cloudflare';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/admin'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
