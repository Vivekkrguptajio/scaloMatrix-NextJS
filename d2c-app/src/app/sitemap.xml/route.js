import { SITE_URL } from '../../utils/site';
import { sitemapGroups, CONTENT_UPDATED } from '../../utils/pages';

export const dynamic = 'force-static';

// Sitemap index: one child sitemap per section under /sitemaps/.
export function GET() {
  const items = Object.keys(sitemapGroups)
    .map((name) => `  <sitemap><loc>${SITE_URL}/sitemaps/${name}.xml</loc><lastmod>${CONTENT_UPDATED}</lastmod></sitemap>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
