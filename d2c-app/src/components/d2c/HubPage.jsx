import Link from 'next/link';
import SeoShell, { H1, Lead, Cta } from './SeoShell';
import { SITE_URL } from '../../utils/site';

export default function HubPage({ hub }) {
  const url = `${SITE_URL}${hub.path}`;
  const schema = [
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: hub.title, description: hub.description, inLanguage: 'en-IN', isPartOf: { '@id': `${SITE_URL}/#website` } },
    { '@type': 'ItemList', itemListElement: hub.items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${url}/${p.slug}` })) },
  ];
  return (
    <SeoShell eyebrow={hub.name} trail={[[hub.name, hub.path]]} schema={schema}>
      <H1>{hub.h1}</H1>
      <Lead>{hub.description}</Lead>
      <ul className="mt-10 grid md:grid-cols-2 gap-4">
        {hub.items.map((p) => (
          <li key={p.slug}>
            <Link href={`${hub.path}/${p.slug}`} className="block h-full border border-line bg-paper p-6 hover:border-ink transition-colors">
              <h2 className="h-display !font-medium text-[20px] !leading-[1.3] text-ink">{p.name}</h2>
              <p className="faq-answer mt-2 text-[15px] leading-[1.6]">{p.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Cta />
    </SeoShell>
  );
}
