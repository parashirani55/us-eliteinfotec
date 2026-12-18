import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blogPosts';
import { ALL_PROJECT_CASES } from '@/data/eliteData';
import { HIRE_ROLES } from '@/data/hireRoles';
import { SOLUTIONS_PAGES } from '@/data/solutionsData';
import { resolveUsSiteOrigin } from '@/lib/site';

export const revalidate = 3600;

const SITE_LAST_MODIFIED = new Date('2026-12-18T00:00:00.000Z');

const HIGH_PRIORITY_PATHS = new Set([
  '/services',
  '/pricing',
  '/about',
  '/case-studies',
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
    '/case-studies',
    '/blog',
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
    '/case-studies-gallery',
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

  const hireEntries: MetadataRoute.Sitemap = HIRE_ROLES.map((role) => ({
    url: `${siteUrl}/hire/${role.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const solutionEntries: MetadataRoute.Sitemap = SOLUTIONS_PAGES.map((sol) => ({
    url: `${siteUrl}/solutions/${sol.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const parsed = new Date(post.date);
    const lastModified = Number.isNaN(parsed.getTime()) ? SITE_LAST_MODIFIED : parsed;
    return {
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  const caseStudyEntries: MetadataRoute.Sitemap = ALL_PROJECT_CASES.map((item) => ({
    url: `${siteUrl}/case-studies/${item.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    ...staticEntries,
    ...hireEntries,
    ...solutionEntries,
    ...blogEntries,
    ...caseStudyEntries,
  ];
}
