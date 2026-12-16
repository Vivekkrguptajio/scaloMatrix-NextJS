import { notFound } from 'next/navigation';
import ContentPage from '../../../components/d2c/ContentPage';
import { collections } from '../../../data/seo';
import { pageMeta } from '../../../utils/seo';
import { d2cTopics } from '../../../utils/d2cAnswers';

const hub = collections.industries;
const find = (slug) => hub.items.find((p) => p.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return hub.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: `${hub.path}/${slug}`, type: 'article' });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  // Each question also has its own page in the answers library
  const topic = d2cTopics.find((t) => t.id === `industry-${slug}`);
  const path = `${hub.path}/${slug}`;
  const related = hub.items.filter((p) => p.slug !== slug).map((p) => [`${hub.path}/${p.slug}`, p.name]);
  return (
    <ContentPage page={page} path={path} eyebrow="Industry" schemaType="WebPage" faqSchema={false} faqLinks={topic.items.map((i) => `/d2c-answers/${i.slug}`)}
      trail={[[hub.name, hub.path], [page.name, path]]} related={related} relatedTitle={`More ${hub.name.toLowerCase()}`} />
  );
}
