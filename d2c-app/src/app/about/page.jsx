import ContentPage from '../../components/d2c/ContentPage';
import { about as page, collections } from '../../data/seo';
import { pageMeta } from '../../utils/seo';

export const metadata = pageMeta({ title: page.title, description: page.description, path: '/about' });

export default function Page() {
  const related = Object.values(collections).map((c) => [c.path, c.title]);
  return <ContentPage page={page} path="/about" eyebrow={page.name} schemaType="AboutPage" trail={[[page.name, '/about']]} related={related} />;
}
