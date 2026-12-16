import { SITE_URL } from '../../utils/site';
import { d2cTopics, allD2CAnswers } from '../../utils/d2cAnswers';
import { collections, singlePages } from '../../data/seo';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# D2C scaloMATRIX',
    '',
    '> D2C scaloMATRIX (run by Kraffic Enterprises, Patel Nagar, Delhi, India) is an outsourced D2C team for manufacturers and sellers: Shopify store, payments, shipping, Meta ads and day-to-day operations.',
    '',
    `- Website: ${SITE_URL}`,
    '- Legal Entity: Kraffic Enterprises (GSTIN: 20GHGPD8892E1ZC)',
    '- Contact: scalomatrix@gmail.com | +91-92177-28977',
    '',
    '## Key Pages',
    `- [D2C Brand Launch](${SITE_URL}/): What we build and run for your brand.`,
    `- [${allD2CAnswers.length} D2C Answers](${SITE_URL}/d2c-answers): Direct answers across ${d2cTopics.length} topics.`,
    `- [Terms of Service](${SITE_URL}/terms)`,
    `- [Privacy Policy](${SITE_URL}/privacy-policy)`,
    `- [Refund & Cancellation Policy](${SITE_URL}/refund-cancellation)`,
    `- [Cookie Policy](${SITE_URL}/cookie-policy)`,
    `- [Results & Disclaimer](${SITE_URL}/disclaimer)`,
    '',
    ...singlePages.map((p) => `- [${p.name}](${SITE_URL}/${p.slug}): ${p.description}`),
    '',
    ...Object.values(collections).flatMap((c) => [`## ${c.name}`, ...c.items.map((p) => `- [${p.title}](${SITE_URL}${c.path}/${p.slug}): ${p.description}`), '']),
    '## Answer Topics',
    ...d2cTopics.map((t) => `- [${t.title} (${t.items.length} Q&As)](${SITE_URL}/d2c-answers#${t.id}): ${t.blurb}`),
    '',
    '## Machine-Readable Indexes',
    `- [Full knowledge base](${SITE_URL}/llms-full.txt)`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}
