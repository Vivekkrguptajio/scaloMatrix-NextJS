import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import SiteShell from '../../../components/SiteShell';
import { storesData, findStoreBySlug } from '../../../data/stores';
import { SITE_URL } from '../../../utils/site';

export function generateStaticParams() {
  return storesData.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const store = findStoreBySlug(slug);
  if (!store) return {};
  const title = `${store.name} (${store.category}) — Store Case Study | scaloMATRIX`;
  const description = store.summary;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/stores/${store.id}` },
    openGraph: {
      title,
      description,
      url: `/stores/${store.id}`,
      type: 'article',
      images: [{ url: store.img }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [store.img],
    },
  };
}

export default async function StoreCaseStudyPage({ params }) {
  const { slug } = await params;
  const store = findStoreBySlug(slug);
  if (!store) notFound();

  const idx = storesData.findIndex((s) => s.id === store.id);
  const prev = storesData[(idx - 1 + storesData.length) % storesData.length];
  const next = storesData[(idx + 1) % storesData.length];

  const url = `${SITE_URL}/stores/${store.id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: `${store.name} Case Study — ${store.category}`,
        description: store.summary,
        url,
        mainEntityOfPage: url,
        image: store.img,
        inLanguage: 'en-IN',
        datePublished: '2026-12-06',
        dateModified: '2026-12-08',
        author: { '@id': `${SITE_URL}/#org` },
        publisher: { '@id': `${SITE_URL}/#org` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${SITE_URL}/stores` },
          { '@type': 'ListItem', position: 3, name: store.name, item: `${SITE_URL}/stores/${store.id}` },
        ],
      },
    ],
  };

  return (
    <SiteShell tab="Case study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted mb-6">
        <Link href="/" className="hover:text-brand">Home</Link>{' '}
        <span aria-hidden="true">/</span>{' '}
        <Link href="/stores" className="hover:text-brand">Case Studies</Link>{' '}
        <span aria-hidden="true">/</span>{' '}
        <span className="text-ink">{store.name}</span>
      </nav>

      {/* Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-line">
        <div className="max-w-3xl">
          <span className="inline-block font-mono text-[10.5px] tracking-[0.14em] uppercase px-2.5 py-1 bg-brand-soft text-brand-text mb-4">
            {store.category}
          </span>
          <h1 className="h-display !font-medium text-[32px] !leading-[1.1] !tracking-[-0.03em] md:text-[48px] md:!leading-[54px]">
            {store.name} <span className="accent">Case Study.</span>
          </h1>
          <p className="faq-answer text-[16px] leading-[1.65] md:text-[18px] mt-4">
            {store.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={store.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit live store <span aria-hidden="true">↗</span>
          </a>
          <Link href="/stores" className="btn-ghost">
            ← All case studies
          </Link>
        </div>
      </div>

      {/* Verified Metrics Strip (only shown where verified figures exist) */}
      {(store.rev || store.aov) && (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line mt-8">
          {store.rev && (
            <div className="bg-paper p-5 sm:p-6">
              <dd className="h-display text-3xl sm:text-4xl text-up leading-none">{store.rev}</dd>
              <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted mt-2">Revenue lift</dt>
            </div>
          )}
          {store.aov && (
            <div className="bg-paper p-5 sm:p-6">
              <dd className="h-display text-3xl sm:text-4xl text-up leading-none">{store.aov}</dd>
              <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted mt-2">Avg. order value</dt>
            </div>
          )}
          <div className="bg-paper p-5 sm:p-6">
            <dd className="h-display text-xl sm:text-2xl text-ink leading-none">{store.category}</dd>
            <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted mt-2">Vertical</dt>
          </div>
          <div className="bg-paper p-5 sm:p-6">
            <dd className="h-display text-xl sm:text-2xl text-ink leading-none">10,000+</dd>
            <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted mt-2">Measured visits</dt>
          </div>
        </dl>
      )}

      {/* Case Study Breakdown + Storefront Preview */}
      <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-10 mt-10 items-start">
        {/* Left: Challenge, Solution, Deliverables */}
        <div className="flex flex-col gap-6">
          <div className="bg-paper border border-line p-6 sm:p-8">
            <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-brand-text mb-2">
              01 · The Challenge
            </p>
            <h2 className="h-card text-xl text-ink mb-3">What was holding conversions back</h2>
            <p className="text-sm sm:text-[15px] text-muted leading-relaxed">{store.challenge}</p>
          </div>

          <div className="bg-paper border border-line p-6 sm:p-8">
            <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-brand-text mb-2">
              02 · Our Approach
            </p>
            <h2 className="h-card text-xl text-ink mb-3">What we built for {store.name}</h2>
            <p className="text-sm sm:text-[15px] text-muted leading-relaxed">{store.solution}</p>
          </div>

          <div className="bg-paper border border-line p-6 sm:p-8">
            <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-brand-text mb-3">
              03 · Key Deliverables
            </p>
            <ul className="border-t border-line">
              {store.deliverables.map((item) => (
                <li key={item} className="py-3 border-b border-dashed border-line last:border-b-0 flex gap-3 text-sm text-ink leading-relaxed">
                  <span className="text-brand shrink-0 mt-0.5" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Visual Storefront Showcase */}
        <div className="flex flex-col gap-6">
          <div className="bg-paper border border-line">
            <div className="px-4 py-2.5 border-b border-line flex items-center justify-between bg-cream">
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                Desktop Storefront View
              </span>
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.1em] uppercase text-brand hover:underline"
              >
                Open live ↗
              </a>
            </div>
            <div className="relative w-full h-[380px] sm:h-[480px] overflow-y-auto bg-paper" data-lenis-prevent>
              <Image
                src={store.img}
                alt={`${store.name} desktop storefront`}
                width={1200}
                height={3200}
                className="w-full h-auto block"
              />
            </div>
          </div>

          {store.mobileImg && (
            <div className="bg-paper border border-line">
              <div className="px-4 py-2.5 border-b border-line bg-cream">
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                  Mobile Storefront View
                </span>
              </div>
              <div className="flex justify-center p-5 bg-[#f4f1ec] dark:bg-[#1d1a17]">
                <div className="w-[260px] h-[440px] border border-line rounded-[14px] overflow-y-auto bg-paper" data-lenis-prevent>
                  <Image
                    src={store.mobileImg}
                    alt={`${store.name} mobile storefront`}
                    width={480}
                    height={1600}
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="mt-12 border border-ink bg-paper p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <h2 className="h-display !font-medium text-[22px] md:text-[26px]">Want a high-converting storefront like {store.name}?</h2>
          <p className="text-[14px] text-muted mt-1.5">Book a free 30-minute live store audit with our team.</p>
        </div>
        <Link href="/#services" className="btn-primary shrink-0">
          Book a free audit <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Prev / Next Case Studies */}
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <Link href={`/stores/${prev.id}`} className="bg-paper border border-line p-5 hover:border-ink transition-colors">
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">← Previous case study</span>
          <p className="font-display font-semibold text-base text-ink mt-1">{prev.name}</p>
        </Link>
        <Link href={`/stores/${next.id}`} className="bg-paper border border-line p-5 hover:border-ink transition-colors sm:text-right">
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">Next case study →</span>
          <p className="font-display font-semibold text-base text-ink mt-1">{next.name}</p>
        </Link>
      </div>
    </SiteShell>
  );
}
