import { notFound } from 'next/navigation';
import ContentPage from '../../../components/d2c/ContentPage';
import { collections } from '../../../data/seo';
import { pageMeta } from '../../../utils/seo';


const hub = collections.services;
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

  const path = `${hub.path}/${slug}`;
  const related = hub.items.filter((p) => p.slug !== slug).map((p) => [`${hub.path}/${p.slug}`, p.name]);
  return (
    <ContentPage page={page} path={path} eyebrow="Service" schemaType="Service"
      trail={[[hub.name, hub.path], [page.name, path]]} related={related} relatedTitle={`More ${hub.name.toLowerCase()}`} />
  );
}
