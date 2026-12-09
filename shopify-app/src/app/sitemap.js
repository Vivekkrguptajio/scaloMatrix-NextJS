import { SITE_URL } from '../utils/site';
import { allAnswers } from '../utils/answers';
import { allD2CAnswers } from '../utils/d2cAnswers';
import { storesData } from '../data/stores';
import { blogPosts } from '../data/blog';

// Deterministic update date so builds stay reproducible without fake "now" timestamps.
const SITE_UPDATED = '2026-12-08';

export default function sitemap() {
  return [
    { url: `${SITE_URL}/`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/services/shopify-store-creation`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/services/shopify-store-redesign`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/work`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/d2c-brand-launch`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/stores`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    ...storesData.map((s) => ({ url: `${SITE_URL}/stores/${s.id}`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.8 })),
    { url: `${SITE_URL}/pricing`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/answers`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.8 },
    ...allAnswers.map((a) => ({ url: `${SITE_URL}/answers/${a.slug}`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.6 })),
    { url: `${SITE_URL}/d2c-answers`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.8 },
    ...allD2CAnswers.map((a) => ({ url: `${SITE_URL}/d2c-answers/${a.slug}`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.6 })),
    { url: `${SITE_URL}/blog`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, changeFrequency: 'monthly', priority: 0.7 })),
    { url: `${SITE_URL}/terms`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/refund-policy`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/d2c-terms`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/d2c-privacy-policy`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
