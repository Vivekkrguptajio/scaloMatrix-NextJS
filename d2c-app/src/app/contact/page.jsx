import ContentPage from '../../components/d2c/ContentPage';
import { contact as page, collections } from '../../data/seo';
import { pageMeta } from '../../utils/seo';

export const metadata = pageMeta({ title: page.title, description: page.description, path: '/contact' });

export default function Page() {
  const related = Object.values(collections).map((c) => [c.path, c.title]);
  return <ContentPage page={page} path="/contact" eyebrow={page.name} schemaType="ContactPage" trail={[[page.name, '/contact']]} related={related} />;
}
