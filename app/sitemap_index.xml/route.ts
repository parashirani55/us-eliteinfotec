import { NextResponse } from 'next/server';
import { resolveUsSiteOrigin } from '@/lib/site';

export const revalidate = 3600;

export function GET() {
  const siteUrl = resolveUsSiteOrigin();
  const lastMod = '2026-12-18T00:00:00.000Z';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${siteUrl}/sitemap.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
</sitemapindex>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
