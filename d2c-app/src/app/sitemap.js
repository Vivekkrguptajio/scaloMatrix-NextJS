import { SITE_URL } from '../utils/site';
import { allD2CAnswers } from '../utils/d2cAnswers';

export default function sitemap() {
  const page = (path, priority) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly', priority });
  return [
    page('', 1),
    page('/d2c-answers', 0.8),
    ...allD2CAnswers.map((a) => page(`/d2c-answers/${a.slug}`, 0.6)),
    page('/d2c-terms', 0.3),
    page('/d2c-privacy-policy', 0.3),
  ];
}
