import type { MetadataRoute } from 'next';
import { resolveUsSiteOrigin } from '@/lib/site';

export const revalidate = 3600;

const SITE_LAST_MODIFIED = new Date('2026-12-18T00:00:00.000Z');

const HIGH_PRIORITY_PATHS = new Set([
  '/services',
  '/pricing',
  '/about',
  '/contact',
  '/hire',
  '/solutions',
  '/dedicated-developers-us',
  '/custom-software-development-us',
  '/saas-development-agency-us',
  '/dedicated-engineering-squads-us',
  '/it-staff-augmentation-us',
]);

const UTILITY_PATHS = new Set([
  '/privacy-policy',
  '/terms-of-service',
  '/client-portal',
  '/client-onboarding',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveUsSiteOrigin();

  const staticPaths = [
    '',
    '/about',
    '/contact',
    '/services',
    '/hire',
    '/solutions',
    '/dedicated-developers-us',
    '/custom-software-development-us',
    '/saas-development-agency-us',
    '/it-staff-augmentation-us',
    '/react-node-developers-us',
    '/python-developers-us',
    '/flutter-mobile-developers-us',
    '/ui-ux-design-agency-us',
    '/qa-automation-testing-us',
    '/cloud-migration-devops-us',
    '/startup-mvp-development-us',
    '/dedicated-engineering-squads-us',
    '/legacy-software-modernization-us',
    '/fintech-software-development-us',
    '/healthtech-software-development-us',
    '/pricing',
    '/privacy-policy',
    '/terms-of-service',
    '/faq',
    '/reviews',
    '/engineering-process',
    '/client-portal',
    '/client-onboarding',
    '/enterprise-security',
    '/global-delivery-centers',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => {
    const url = path === '' ? `${siteUrl}/` : `${siteUrl}${path}`;
    const priority =
      path === '' ? 1.0 : HIGH_PRIORITY_PATHS.has(path) ? 0.9 : UTILITY_PATHS.has(path) ? 0.4 : 0.8;
    const changeFrequency = UTILITY_PATHS.has(path) ? 'monthly' : 'weekly';

    return {
      url,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
    };
  });

  return staticEntries;
}
