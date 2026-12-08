import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteShell from '../../../components/SiteShell';
import { blogPosts, findPostBySlug } from '../../../data/blog';
import { SITE_URL } from '../../../utils/site';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = findPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | scaloMATRIX`,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | scaloMATRIX`,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = findPostBySlug(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        inLanguage: 'en-IN',
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        mainEntityOfPage: url,
        author: { '@id': `${SITE_URL}/#org` },
        publisher: { '@id': `${SITE_URL}/#org` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.blog-summary'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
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
        <Link href="/blog" className="hover:text-brand">Blog</Link> <span aria-hidden="true">/</span>{' '}
        <span className="text-ink">{post.category}</span>
      </nav>

      <article className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] tracking-[0.12em] uppercase text-muted mb-4">
          <span className="bg-brand-soft text-brand-text px-2.5 py-1">{post.category}</span>
          <span>{post.readTime}</span>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
        </div>

        <h1 className="h-display !font-medium text-[32px] !leading-[1.12] !tracking-[-0.03em] md:text-[46px] md:!leading-[52px]">
          {post.title}
        </h1>
        <p className="blog-summary faq-answer text-[17px] leading-[1.65] mt-5">{post.description}</p>

        <div className="mt-10 divide-y divide-line border-t border-line">
          {post.sections.map((section) => (
            <section key={section.heading} className="py-7">
              <h2 className="h-display !font-medium text-[22px] md:text-[26px] !leading-[1.25] mb-3">
                {section.heading}
              </h2>
              <p className="text-[15px] md:text-[16px] leading-[1.7] text-muted">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 border border-ink bg-paper p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="h-display !font-medium text-[20px]">Want scaloMATRIX to audit your store?</p>
            <p className="text-sm text-muted mt-1">Book a free 30-minute live review of your Shopify funnel.</p>
          </div>
          <Link href="/#services" className="btn-primary shrink-0">
            Book a free audit <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
