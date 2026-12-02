import { SITE_URL } from '../utils/site';
import { allAnswers } from '../utils/answers';
import { storesData } from '../data/stores';

// No lastModified on purpose: stamping every URL with "now" on each build is not a real
// modification date, and Google learns to ignore lastmod when it is unreliable.
// Add a real date per URL here once content has a tracked update date.
export default function sitemap() {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/services/shopify-store-creation`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/services/shopify-store-redesign`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/stores`, changeFrequency: 'weekly', priority: 0.9 },
    ...storesData.map((s) => ({ url: `${SITE_URL}/stores/${s.id}`, changeFrequency: 'monthly', priority: 0.8 })),
    { url: `${SITE_URL}/pricing`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/answers`, changeFrequency: 'weekly', priority: 0.8 },
    ...allAnswers.map((a) => ({ url: `${SITE_URL}/answers/${a.slug}`, changeFrequency: 'monthly', priority: 0.6 })),
    { url: `${SITE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/refund-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
