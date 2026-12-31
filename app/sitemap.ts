import type { MetadataRoute } from 'next';
import { resolveUsSiteOrigin } from '@/lib/site';

export const revalidate = 3600;

const SITE_LAST_MODIFIED = new Date('2026-12-30T00:00:00.000Z');

const PAGE_CONFIGS: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
}[] = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/pricing', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/faq', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/privacy-policy', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/terms-of-service', priority: 0.4, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveUsSiteOrigin();

  return PAGE_CONFIGS.map(({ path, priority, changeFrequency }) => ({
    url: path === '' ? `${siteUrl}/` : `${siteUrl}${path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
