import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Contact from '../../components/Contact';
import { D2C_LEGAL_LINKS } from '../../utils/d2cLegal';
import { d2cTopics as topics } from '../../utils/d2cAnswers';
import { SITE_URL } from '../../utils/site';

const COUNT = topics.reduce((n, t) => n + t.items.length, 0);

export const metadata = {
  title: { absolute: `${COUNT} D2C Launch Questions Answered | scaloMATRIX` },
  description: 'Straight answers on launching a D2C brand in India: pay-per-order pricing, Shopify store setup, Meta ads, COD, shipping, GST, branding and the first 90 days.',
  alternates: { canonical: '/d2c-answers' },
  openGraph: { images: ['/opengraph-image'],
    title: `${COUNT} D2C Launch Questions Answered | scaloMATRIX`,
    description: 'Straight answers on launching a D2C brand in India: pricing, Shopify store, Meta ads, COD, shipping, GST, branding and the first 90 days.',
    url: '/d2c-answers',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COUNT} D2C Launch Questions Answered | scaloMATRIX`,
    description: 'Straight answers on launching a D2C brand in India with scaloMATRIX.',
  },
};

export default function D2CAnswersPage() {
  const total = topics.reduce((n, t) => n + t.items.length, 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/d2c-answers#webpage`,
        url: `${SITE_URL}/d2c-answers`,
        name: `${total} D2C Launch Questions Answered`,
        description:
          'Straight answers on launching a D2C brand in India: pay-per-order pricing, Shopify store, Meta ads, COD, shipping, GST, branding and growth.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'D2C Launch', item: `${SITE_URL}` },
          { '@type': 'ListItem', position: 3, name: 'D2C Answers', item: `${SITE_URL}/d2c-answers` },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-ink font-sans overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Same navbar as the home page */}
      <Navbar />

      <main className="page-frame main-curve relative z-20 bg-cream pt-[67px]">
        <section className="relative">
          <span className="eyebrow">Answers</span>
          <div className="container-x pt-12 md:pt-16 pb-16 md:pb-24">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted mb-5">
              <Link href="/" className="hover:text-brand">Home</Link> <span aria-hidden="true">/</span> <Link href="/" className="hover:text-brand">D2C Launch</Link> <span aria-hidden="true">/</span> <span className="text-ink">Answers</span>
            </nav>

            {/* Hero */}
            <h1 className="h-display !font-medium text-[34px] !leading-[1.1] !tracking-[-0.03em] md:text-[52px] md:!leading-[56px] md:!tracking-[-1.56px]">
              {total} D2C launch questions, <span className="accent">answered.</span>
            </h1>
            <p className="faq-answer text-[16px] leading-[1.6] md:text-[18px] md:leading-[29px] font-normal max-w-[640px] mt-5">
              Straight answers on launching your own brand: how the pay-per-order model works, your Shopify store, Meta ads, COD and shipping, GST, branding and your first 90 days. Open a question for its full answer.
            </p>

            {/* Topic chips: each jumps to its section */}
            <ul className="flex flex-wrap gap-2 mt-6 mb-12 md:mb-16">
              {topics.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="inline-flex items-center gap-2 border border-line bg-paper px-4 py-2 text-[15px] md:text-[16px] text-ink hover:border-ink transition-colors"
                  >
                    {t.title}
                    <span className="font-mono text-[12px] text-brand">{t.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Topic sections: every question opens its own page */}
            <div className="flex flex-col gap-12 md:gap-14">
              {topics.map((t) => (
                <section key={t.id} id={t.id} className="scroll-mt-8">
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-ink">
                    <h2 className="h-display !font-medium text-[26px] !leading-[1.25] md:text-[32px] md:!leading-[51px] !tracking-[-0.02em] md:!tracking-[-0.64px]">{t.title}</h2>
                    <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-muted">{t.items.length} {t.items.length === 1 ? 'question' : 'questions'}</span>
                  </div>
                  {t.blurb && <p className="faq-answer text-[14px] leading-[1.6] mt-2 mb-1 max-w-2xl">{t.blurb}</p>}

                  <ul className="grid md:grid-cols-2 gap-x-12 items-start">
                    {t.items.map((item) => (
                      <li key={item.slug} className="border-b border-line">
                        <Link
                          href={`/d2c-answers/${item.slug}`}
                          className="group flex items-start justify-between gap-4 py-4 text-[16px] leading-[26px] font-normal text-ink hover:text-[#D93A1E] transition-colors"
                        >
                          <span>{item.q}</span>
                          <span aria-hidden="true" className="text-brand transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* The landing page's footer */}
      <Contact reveal={true} legalLinks={D2C_LEGAL_LINKS} />
    </div>
  );
}
