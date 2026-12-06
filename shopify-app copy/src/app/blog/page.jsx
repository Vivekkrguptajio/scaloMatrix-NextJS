import Link from 'next/link';
import SiteShell from '../../components/SiteShell';
import { blogPosts } from '../../data/blog';
import { SITE_URL } from '../../utils/site';

export const metadata = {
  title: 'Shopify CRO & Growth Blog',
  description: 'Technical guides and practical Shopify CRO insights from scaloMATRIX for D2C brands scaling store conversions and revenue.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Shopify CRO & Growth Blog | scaloMATRIX',
    description: 'Technical guides and practical Shopify CRO insights from scaloMATRIX for D2C brands.',
    url: '/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shopify CRO & Growth Blog | scaloMATRIX',
    description: 'Technical guides and practical Shopify CRO insights from scaloMATRIX for D2C brands.',
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: 'scaloMATRIX Shopify CRO & Growth Blog',
        publisher: { '@id': `${SITE_URL}/#org` },
        blogPost: blogPosts.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${SITE_URL}/blog/${p.slug}`,
          datePublished: p.publishedAt,
          dateModified: p.updatedAt,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        ],
      },
    ],
  };

  return (
    <SiteShell tab="Blog">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <nav aria-label="Breadcrumb" className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted mb-5">
        <Link href="/" className="hover:text-brand">Home</Link> <span aria-hidden="true">/</span>{' '}
        <span className="text-ink">Blog</span>
      </nav>

      <h1 className="h-display !font-medium text-[34px] !leading-[1.1] !tracking-[-0.03em] md:text-[52px] md:!leading-[56px] md:!tracking-[-1.56px] max-w-4xl">
        Shopify CRO &amp; growth <span className="accent">playbooks.</span>
      </h1>
      <p className="faq-answer text-[16px] leading-[1.6] md:text-[18px] md:leading-[29px] max-w-3xl mt-5">
        Practical notes from scaloMATRIX on conversion rate optimization, storefront speed, and high-converting D2C merchandising.
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-paper border border-line hover:border-ink p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-text mb-3">
                <span>{post.category}</span>
                <span className="text-muted">{post.readTime}</span>
              </div>
              <h2 className="h-card text-xl sm:text-2xl text-ink group-hover:text-brand transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-muted leading-relaxed mt-3">{post.description}</p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink pt-3 border-t border-line flex items-center justify-between">
              <span>Read article</span>
              <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
