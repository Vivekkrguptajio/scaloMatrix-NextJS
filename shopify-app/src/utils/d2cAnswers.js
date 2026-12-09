import { d2cTopicsData } from '../data/d2cAnswers';
import { slugify } from './answers';

// Same slug rules as the main answers library, but its own set: D2C slugs live under /d2c-answers.
const used = new Set();
const uniqueSlug = (q) => {
  const base = slugify(q);
  let slug = base;
  for (let i = 2; used.has(slug); i++) slug = `${base.slice(0, 70 - String(i).length - 1).replace(/-+$/, '')}-${i}`;
  used.add(slug);
  return slug;
};

export const d2cTopics = d2cTopicsData.map((t) => ({
  id: t.id,
  title: t.title,
  blurb: t.blurb,
  items: t.items.map(([q, a]) => ({ q, a, slug: uniqueSlug(q), topicId: t.id, topicTitle: t.title })),
}));

export const allD2CAnswers = d2cTopics.flatMap((t) => t.items);
export const findD2CAnswer = (slug) => allD2CAnswers.find((a) => a.slug === slug);
