import { SITE_URL } from '../../utils/site';
import { faqs } from '../../data/d2c/faq';
import { d2cTopics, allD2CAnswers } from '../../utils/d2cAnswers';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# D2C scaloMATRIX: Complete Knowledge Base',
    '',
    `Canonical URL: ${SITE_URL}`,
    `Terms of Service: ${SITE_URL}/terms`,
    '',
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
