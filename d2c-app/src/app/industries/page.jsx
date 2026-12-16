import HubPage from '../../components/d2c/HubPage';
import { collections } from '../../data/seo';
import { pageMeta } from '../../utils/seo';

const hub = collections.industries;
export const metadata = pageMeta({ title: hub.title, description: hub.description, path: hub.path });

export default function Page() {
  return <HubPage hub={hub} />;
}
