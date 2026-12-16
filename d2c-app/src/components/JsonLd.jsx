import { faqs } from '../data/faq';
import { SITE_URL } from '../utils/site';

// Structured data (schema.org) so search engines know who we are and what we sell.
// Only facts that are already public on the page are included.

const offer = (name, description, price) => ({
  '@type': 'Offer',
  priceCurrency: 'INR',
  ...(price !== undefined && { price: String(price) }),
  itemOffered: { '@type': 'Service', name, description },
});

const globalGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'scaloMATRIX',
      alternateName: ['Scalomatrix', 'Scalo Matrix', 'scalomatrix.com'],
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#org` },
    },
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${SITE_URL}/#org`,
      name: 'scaloMATRIX',
      alternateName: ['Scalomatrix', 'Scalo Matrix'],
      legalName: 'Kraffic Enterprises',
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/opengraph-image`,
      description:
        'scaloMATRIX is a Shopify website design, development and CRO agency in India helping D2C brands scale revenue through custom Shopify stores, conversion rate optimization, and Amazon growth.',
      email: 'info@krafficgroup.com',
      telephone: '+91-92177-28977',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Patel Nagar',
        addressLocality: 'Delhi',
        addressRegion: 'Delhi',
        postalCode: '110008',
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Arab Emirates' },
      ],
      priceRange: '₹₹',
      currenciesAccepted: 'INR, USD',
      paymentAccepted: 'Credit Card, Debit Card, UPI, Net Banking, Wire Transfer',
      parentOrganization: { '@type': 'Organization', name: 'Kraffic Enterprises', legalName: 'Kraffic Enterprises' },
      sameAs: [
        'https://www.instagram.com/scalomatrix/',
        'https://www.linkedin.com/company/scalomatrix/',
        'https://www.youtube.com/@scalomatrix',
        'https://x.com/scalomatrix',
      ],
      knowsAbout: [
        'Shopify website design',
        'Shopify CRO',
        'Amazon Growth',
        'Shopify development',
        'Shopify store design',
        'Shopify redesign',
        'Shopify SEO',
        'Shopify speed optimization',
        'Conversion rate optimization',
        'D2C ecommerce',
        'Landing page design',
      ],
      keywords: 'scaloMATRIX, Scalo Matrix, Shopify website design company in India, Shopify development company India, Shopify CRO Agency',
      slogan: 'Shopify stores built to turn more visitors into buyers',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+91-92177-28977',
        email: 'info@krafficgroup.com',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Shopify & Growth services',
        itemListElement: [
          offer('Custom Shopify Build', 'Ground-up custom-coded Shopify theme, built to scale.'),
          offer('Shopify Website Creation', 'A brand-new Shopify store, designed, developed and ready to take orders.', 64999),
          offer('Shopify Website Redesign', 'Conversion-first redesign of an existing Shopify store.', 44999),
          offer('Shopify Website Audit', 'Free 30-minute live review of your store showing what costs you sales.', 0),
        ],
      },
    },
  ],
};

const homeGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      mainEntityOfPage: SITE_URL,
      name: 'Shopify Website Design & Development Company in India | scaloMATRIX',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#org` },
      inLanguage: 'en-IN',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '#faq h3', '#faq .faq-answer'],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

function SchemaScript({ data }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function GlobalJsonLd() {
  return <SchemaScript data={globalGraph} />;
}

export default function HomeJsonLd() {
  return <SchemaScript data={homeGraph} />;
}
