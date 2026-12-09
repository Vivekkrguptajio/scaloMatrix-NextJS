import { SITE_URL } from '../../utils/site';
import { plans, comparison } from '../../data/pricing';
import { faqs } from '../../data/faq';
import { faqs as d2cFaqs } from '../../data/d2c/faq';
import { storesData } from '../../data/stores';
import { blogPosts } from '../../data/blog';
import { topics, allAnswers } from '../../utils/answers';
import { d2cTopics, allD2CAnswers } from '../../utils/d2cAnswers';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# scaloMATRIX — Complete Knowledge Base (llms-full.txt)',
    '',
    '> Official full-text reference for scaloMATRIX (Kraffic Enterprises), a Shopify Website Design, Development & CRO Agency located in Patel Nagar, Delhi - 110008, India.',
    '',
    `Canonical URL: ${SITE_URL}`,
    'Contact Email: info@krafficgroup.com',
    'Phone / WhatsApp: +91-92177-28977',
    'Service Areas: India, United States, United Arab Emirates',
    'Accepted Currencies: INR, USD',
    '',
    '---',
    '',
    '## D2C Brand Launch (done-for-you, pay-per-order model)',
    '',
    `URL: ${SITE_URL}/d2c-brand-launch`,
    'For manufacturers, marketplace sellers and D2C founders. scaloMATRIX builds the Shopify store, runs Meta ads and sets up shipping and payments. Pay a one-time setup fee; after launch pay Rs 40 per order (3% of order value for products above Rs 1,300). No monthly retainer and no marketing fee. The store, customer list and ad account stay in the client\'s name.',
    '',
    ...d2cFaqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']),
    '---',
    '',
    '## 1. Plans & Pricing',
    '',
    ...plans.flatMap((p) => [
      `### ${p.title} — ${p.from ? `${p.price} onwards` : p.price}`,
      p.desc,
      ...(p.options ? [`Options: ${p.options.join(', ')}`] : []),
      'Includes:',
      ...p.includes.map((item) => `- ${item}`),
      `URL: ${p.href ? `${SITE_URL}${p.href}` : `${SITE_URL}/pricing#${p.id}`}`,
      '',
    ]),
    '### Plan Comparison Matrix',
    ...comparison.map(([feature, audit, redesign, creation, custom]) =>
      `- ${feature}: Audit=${audit ? 'Yes' : 'No'}, Redesign=${redesign ? 'Yes' : 'No'}, Creation=${creation ? 'Yes' : 'No'}, Custom=${custom ? 'Yes' : 'No'}`
    ),
    '',
    '---',
    '',
    '## 2. Core Agency FAQs',
    '',
    ...faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']),
    '---',
    '',
    `## 3. Store Case Studies (${storesData.length} D2C Brands)`,
    '',
    ...storesData.flatMap((s) => [
      `### ${s.name} (${s.category})`,
      `Case Study URL: ${SITE_URL}/stores/${s.id}`,
      `Live Store URL: ${s.url}`,
      ...(s.rev || s.aov
        ? [`Verified Lift: ${[s.rev ? `Revenue ${s.rev}` : null, s.aov ? `AOV ${s.aov}` : null].filter(Boolean).join(' | ')}`]
        : []),
      `Summary: ${s.summary}`,
      `Challenge: ${s.challenge}`,
      `Solution: ${s.solution}`,
      'Deliverables:',
      ...s.deliverables.map((d) => `- ${d}`),
      '',
    ]),
    '---',
    '',
    `## 4. Blog Articles (${blogPosts.length} Playbooks)`,
    '',
    ...blogPosts.flatMap((post) => [
      `### ${post.title}`,
      `URL: ${SITE_URL}/blog/${post.slug}`,
      `Category: ${post.category} | Published: ${post.publishedAt} | Updated: ${post.updatedAt}`,
      post.description,
      '',
      ...post.sections.flatMap((sec) => [`#### ${sec.heading}`, sec.body, '']),
    ]),
    '---',
    '',
    `## 5. Complete Shopify Q&A Knowledge Base (${allAnswers.length} Answers across ${topics.length} Topics)`,
    '',
    ...topics.flatMap((t) => [
      `### Topic: ${t.title} (${t.items.length} Questions)`,
      ...(t.blurb ? [t.blurb] : []),
      '',
      ...t.items.flatMap((item) => [
        `Q: ${item.q}`,
        `A: ${item.a}`,
        ...(item.more ? item.more.map((m) => `  - ${m.h}: ${m.p}`) : []),
        `URL: ${SITE_URL}/answers/${item.slug}`,
        '',
      ]),
    ]),
    '---',
    '',
    `## 6. D2C Launch Q&A Knowledge Base (${allD2CAnswers.length} Answers across ${d2cTopics.length} Topics)`,
    '',
    ...d2cTopics.flatMap((t) => [
      `### Topic: ${t.title} (${t.items.length} Questions)`,
      t.blurb,
      '',
      ...t.items.flatMap((item) => [
        `Q: ${item.q}`,
        `A: ${item.a}`,
        `URL: ${SITE_URL}/d2c-answers/${item.slug}`,
        '',
      ]),
    ]),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
