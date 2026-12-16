import { SITE_URL } from '../../utils/site';
import { faqs } from '../../data/d2c/faq';
import { d2cTopics, allD2CAnswers } from '../../utils/d2cAnswers';
import { collections, pricing, about } from '../../data/seo';

// Industry FAQs are left out here: they appear in the Q&A knowledge base below.
const pageText = (p, path) => [
  `### ${p.title}`,
  `URL: ${SITE_URL}${path}`,
  p.intro,
  ...p.sections.flatMap((s) => [`#### ${s.h}`, ...(s.p ? [s.p] : []), ...(s.list || []).map((i) => `- ${i}`)]),
  ...(path.startsWith('/industries') ? [] : (p.faqs || []).flatMap(([q, a]) => [`Q: ${q}`, `A: ${a}`])),
  '',
];

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# D2C scaloMATRIX: Complete Knowledge Base',
    '',
    `Canonical URL: ${SITE_URL}`,
    `Terms of Service: ${SITE_URL}/terms`,
    `Privacy Policy: ${SITE_URL}/privacy-policy`,
    `Refund & Cancellation Policy: ${SITE_URL}/refund-cancellation`,
    `Cookie Policy: ${SITE_URL}/cookie-policy`,
    `Results & Disclaimer: ${SITE_URL}/disclaimer`,
    '',
    ...pageText(pricing, '/pricing'),
    ...pageText(about, '/about'),
    ...Object.values(collections).flatMap((c) => [`## ${c.name}`, '', ...c.items.flatMap((p) => pageText(p, `${c.path}/${p.slug}`))]),
    '## FAQs',
    '',
    ...faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']),
    `## Q&A Knowledge Base (${allD2CAnswers.length} Answers across ${d2cTopics.length} Topics)`,
    '',
    ...d2cTopics.flatMap((t) => [
      `### Topic: ${t.title}`,
      t.blurb,
      '',
      ...t.items.flatMap((item) => [`Q: ${item.q}`, `A: ${item.a}`, `URL: ${SITE_URL}/d2c-answers/${item.slug}`, '']),
    ]),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}
