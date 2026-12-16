import SeoShell, { H1, Lead, LinkList } from '../../components/d2c/SeoShell';
import { sitemapGroups } from '../../utils/pages';
import { d2cTopics } from '../../utils/d2cAnswers';
import { pageMeta } from '../../utils/seo';

export const metadata = pageMeta({ title: 'Site Map', description: 'Every section of d2c.scalomatrix.com: services, industries, guides and D2C answers by topic.', path: '/site-map' });

export default function SiteMapPage() {
  const groups = [['Main pages', 'pages'], ['Services', 'services'], ['Industries', 'industries'], ['Guides', 'guides']];
  return (
    <SeoShell eyebrow="Site map" trail={[['Site map', '/site-map']]}>
      <H1>Site map</H1>
      <Lead>All sections of this website in one place.</Lead>
      {groups.map(([title, key]) => (
        <LinkList key={key} title={title} links={sitemapGroups[key].filter((p) => p.path !== '/site-map').map((p) => [p.path || '/', p.name])} />
      ))}
      <LinkList title="D2C answers by topic" links={d2cTopics.map((t) => [`/d2c-answers#${t.id}`, `${t.title} (${t.items.length})`])} />
    </SeoShell>
  );
}
