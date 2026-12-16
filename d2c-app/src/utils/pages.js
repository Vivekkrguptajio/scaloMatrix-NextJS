// One list of every page, shared by the sitemaps and the HTML site map.
import { collections, singlePages, CONTENT_UPDATED } from '../data/seo';
import { d2cTopics } from './d2cAnswers';

export { CONTENT_UPDATED };

const corePages = [
  { path: '', name: 'D2C Brand Launch' },
  ...singlePages.map((p) => ({ path: `/${p.slug}`, name: p.name })),
  ...Object.values(collections).map((c) => ({ path: c.path, name: c.name })),
  { path: '/d2c-answers', name: 'D2C Answers' },
  { path: '/site-map', name: 'Site map' },
  { path: '/terms', name: 'Terms of Service' },
  { path: '/privacy-policy', name: 'Privacy Policy' },
  { path: '/refund-cancellation', name: 'Refund & Cancellation Policy' },
  { path: '/cookie-policy', name: 'Cookie Policy' },
  { path: '/disclaimer', name: 'Results & Disclaimer' },
];

const itemPages = (c) => c.items.map((p) => ({ path: `${c.path}/${p.slug}`, name: p.name }));
const answerPages = (industry) =>
  d2cTopics.filter((t) => t.id.startsWith('industry-') === industry).flatMap((t) => t.items.map((i) => ({ path: `/d2c-answers/${i.slug}`, name: i.q })));

// Each group becomes its own child sitemap, so Search Console reports indexing per section.
export const sitemapGroups = {
  pages: corePages,
  services: itemPages(collections.services),
  industries: itemPages(collections.industries),
  guides: itemPages(collections.guides),
  answers: answerPages(false),
  'industry-answers': answerPages(true),
};
