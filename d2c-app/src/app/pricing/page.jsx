import ContentPage from '../../components/d2c/ContentPage';
import { pricing as page, collections } from '../../data/seo';
import { pageMeta } from '../../utils/seo';

export const metadata = pageMeta({ title: page.title, description: page.description, path: '/pricing' });

export default function Page() {
  const related = Object.values(collections).map((c) => [c.path, c.title]);
  return <ContentPage page={page} path="/pricing" eyebrow={page.name} schemaType="WebPage" trail={[[page.name, '/pricing']]} related={related} />;
}
