import { SITE_URL } from '../utils/site';
import { allD2CAnswers } from '../utils/d2cAnswers';

// Fixed date so builds stay reproducible; change it when the content changes.
const SITE_UPDATED = '2026-12-16';

export default function sitemap() {
  const page = (path, priority) => ({ url: `${SITE_URL}${path}`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority });
  return [
    page('', 1),
    page('/d2c-answers', 0.8),
    ...allD2CAnswers.map((a) => page(`/d2c-answers/${a.slug}`, 0.6)),
    page('/terms', 0.3),
    page('/d2c-privacy-policy', 0.3),
  ];
}
