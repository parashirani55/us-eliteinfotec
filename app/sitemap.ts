import type { MetadataRoute } from 'next';

function resolveSiteUrl(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && raw !== 'MY_APP_URL') {
    try {
      return new URL(raw).toString().replace(/\/$/, '');
    } catch {
      // Fallback
    }
  }
  return 'https://eliteinfotec.us';
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          'en-US': siteUrl,
          'x-default': siteUrl,
        },
      },
    },
  ];
}
