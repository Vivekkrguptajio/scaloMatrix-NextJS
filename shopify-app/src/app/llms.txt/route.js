import { SITE_URL } from '../../utils/site';
import { plans } from '../../data/pricing';
import { storesData } from '../../data/stores';
import { blogPosts } from '../../data/blog';
import { topics, allAnswers } from '../../utils/answers';
import { d2cTopics, allD2CAnswers } from '../../utils/d2cAnswers';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# scaloMATRIX',
    '',
    '> scaloMATRIX (operated by Kraffic Enterprises) is a Shopify Website Design, Development & CRO Agency based in Patel Nagar, Delhi - 110008, India, serving D2C brands across India, the United States, and the United Arab Emirates. We build custom-coded Shopify stores, conversion-focused store redesigns, landing pages, and D2C growth systems.',
    '',
    `- Website: ${SITE_URL}`,
    '- Legal Entity: Kraffic Enterprises (GSTIN: 20GHGPD8892E1ZC)',
    '- Location: Patel Nagar, Delhi - 110008, India',
    '- Contact: info@krafficgroup.com | +91-92177-28977',
    '- Languages: English, Hindi',
    '',
    '## Core Services & Pricing',
    ...plans.map((p) => {
      const link = p.href ? `${SITE_URL}${p.href}` : `${SITE_URL}/pricing#${p.id}`;
      const priceLabel = p.from ? `${p.price} onwards` : p.price;
      return `- [${p.title} (${priceLabel})](${link}): ${p.desc}`;
    }),
    '',
    '## Key Pages',
    `- [Home](${SITE_URL}/): Overview of scaloMATRIX Shopify CRO services, results, calculator, and free 30-minute audit.`,
    `- [Shopify Store Creation](${SITE_URL}/services/shopify-store-creation): Brand-new Shopify store design, development, products, payments, and shipping setup in India.`,
    `- [Shopify Store Redesign](${SITE_URL}/services/shopify-store-redesign): Conversion-first redesign of existing Shopify stores backed by GA4 & Clarity heatmaps.`,
    `- [D2C Brand Launch](${SITE_URL}/d2c-brand-launch): Done-for-you D2C brand building for manufacturers and sellers: Shopify store, Meta ads, shipping and payments. One-time setup fee, then Rs 40 per order; no monthly retainer.`,
    `- [Pricing](${SITE_URL}/pricing): Transparent INR pricing and deliverables comparison across all plans.`,
    `- [Portfolio / Work](${SITE_URL}/work): Live Shopify stores built and scaled with revenue and AOV metrics.`,
    `- [Store Case Studies](${SITE_URL}/stores): ${storesData.length} interactive D2C storefront case studies with desktop & mobile views.`,
    `- [${allAnswers.length} Shopify Answers](${SITE_URL}/answers): ${allAnswers.length} direct Q&A pages across ${topics.length} Shopify, CRO, D2C, Amazon, and AI Search topics.`,
    `- [${allD2CAnswers.length} D2C Launch Answers](${SITE_URL}/d2c-answers): ${allD2CAnswers.length} direct Q&A pages across ${d2cTopics.length} topics on launching a D2C brand: pay-per-order pricing, Shopify store, Meta ads, COD, shipping, GST, branding and growth.`,
    `- [Shopify CRO & Growth Blog](${SITE_URL}/blog): Technical playbooks on Shopify PDPs, mobile CRO, and Indian D2C checkout optimization.`,
    '',
    '## Case Studies',
    ...storesData.map((s) => {
      const metrics = [s.rev ? `Revenue ${s.rev}` : null, s.aov ? `AOV ${s.aov}` : null].filter(Boolean).join(', ');
      const suffix = metrics ? ` (${metrics})` : '';
      return `- [${s.name} — ${s.category}${suffix}](${SITE_URL}/stores/${s.id}): ${s.summary}`;
    }),
    '',
    '## Blog Playbooks',
    ...blogPosts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`),
    '',
    `## Shopify Knowledge Base (${topics.length} Topics, ${allAnswers.length} Q&As)`,
    ...topics.map((t) => `- [${t.title} (${t.items.length} Q&As)](${SITE_URL}/answers#${t.id}): ${t.blurb || 'Detailed Shopify Q&As.'}`),
    '',
    `## D2C Launch Knowledge Base (${d2cTopics.length} Topics, ${allD2CAnswers.length} Q&As)`,
    ...d2cTopics.map((t) => `- [${t.title} (${t.items.length} Q&As)](${SITE_URL}/d2c-answers#${t.id}): ${t.blurb}`),
    '',
    '## Policies & Legal',
    `- [Terms & Conditions](${SITE_URL}/terms)`,
    `- [Refund & Cancellation Policy](${SITE_URL}/refund-policy)`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    `- [Legal & Policies](${SITE_URL}/legal)`,
    `- [D2C Launch Terms & Conditions](${SITE_URL}/d2c-terms)`,
    `- [D2C Launch Privacy Policy](${SITE_URL}/d2c-privacy-policy)`,
    '',
    '## Machine-Readable Indexes',
    `- [Full LLM Knowledge Base (llms-full.txt)](${SITE_URL}/llms-full.txt)`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
