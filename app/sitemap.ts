import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blogPosts';
import { ALL_PROJECT_CASES } from '@/data/eliteData';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveUsSiteOrigin();
  const mainHome = `${MAIN_SITE_ORIGIN}/`;

  const staticPaths = [
    '',
    '/about',
    '/contact',
    '/services',
    '/case-studies',
    '/blog',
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

  const allPaths = [
    ...staticPaths,
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
    ...ALL_PROJECT_CASES.map((item) => `/case-studies/${item.slug}`),
  ];

  return allPaths.map((path) => {
    const url = path === '' ? `${siteUrl}/` : `${siteUrl}${path}`;
    return {
      url,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.8,
      alternates: {
        languages: {
          'en-US': url,
          'x-default': mainHome,
        },
      },
    };
  });
}
