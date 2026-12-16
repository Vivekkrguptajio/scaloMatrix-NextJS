import { faqs } from '../../data/d2c/faq';
import { SITE_URL } from '../../utils/site';

const URL_ = `${SITE_URL}/`;
const TITLE = 'D2C Brand Building for Manufacturers: Store, Ads & Growth | scaloMATRIX';

// Page-level structured data for SEO, AI Overviews (AIO) and generative engines (GEO).
// The Organization / WebSite entities come from the global graph in the root layout.
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL_}#webpage`,
      url: URL_,
      name: TITLE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${URL_}#service` },
      publisher: { '@id': `${SITE_URL}/#org` },
      inLanguage: 'en-IN',
      breadcrumb: { '@id': `${URL_}#breadcrumb` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '#faq h3', '#faq .faq-answer'],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL_}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: URL_ },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${URL_}#service`,
      name: 'Done-for-you D2C brand building',
      serviceType: 'D2C brand launch: Shopify store, Meta ads, shipping & payments setup',
      description:
        'We build your Shopify store, run Meta ads and set up shipping and payments for manufacturers and sellers. Pay a one-time setup fee; no monthly retainer.',
      provider: { '@id': `${SITE_URL}/#org` },
      areaServed: { '@type': 'Country', name: 'India' },
      audience: { '@type': 'Audience', audienceType: 'Manufacturers, marketplace sellers and D2C founders' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        description: 'One-time setup fee. Gold and Platinum plans: Rs 40 per shipped order. Silver: no per-order fee. All fees exclusive of GST. No monthly retainer.',
        url: URL_,
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL_}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function D2CJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
