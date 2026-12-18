import type { MetadataRoute } from 'next';
import { resolveUsSiteOrigin } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = resolveUsSiteOrigin();

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: [`${siteUrl}/sitemap.xml`, `${siteUrl}/sitemap_index.xml`],
  };
}
