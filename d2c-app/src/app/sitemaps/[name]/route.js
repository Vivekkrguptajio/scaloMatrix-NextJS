import { SITE_URL } from '../../../utils/site';
import { sitemapGroups, CONTENT_UPDATED } from '../../../utils/pages';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(sitemapGroups).map((name) => ({ name: `${name}.xml` }));
}

export async function GET(_request, { params }) {
  const { name } = await params;
  const pages = sitemapGroups[name.replace(/\.xml$/, '')] || [];
  const items = pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${CONTENT_UPDATED}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
