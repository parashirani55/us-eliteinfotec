import type { MetadataRoute } from 'next';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveUsSiteOrigin();
  const usHome = `${siteUrl}/`;
  const mainHome = `${MAIN_SITE_ORIGIN}/`;

  return [
    {
      url: usHome,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          'en-US': usHome,
          'x-default': mainHome,
        },
      },
    },
  ];
}
