import ContentPage from '../../components/d2c/ContentPage';
import { work as page, collections } from '../../data/seo';
import { pageMeta } from '../../utils/seo';

export const metadata = pageMeta({ title: page.title, description: page.description, path: '/work' });

export default function Page() {
  const related = Object.values(collections).map((c) => [c.path, c.title]);
  return <ContentPage page={page} path="/work" eyebrow={page.name} schemaType="CollectionPage" trail={[[page.name, '/work']]} related={related} />;
}
