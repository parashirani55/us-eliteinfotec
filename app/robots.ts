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

export default function robots(): MetadataRoute.Robots {
  const siteUrl = resolveSiteUrl();

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
