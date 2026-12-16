import { SITE_URL } from '../utils/site';

// Structured data (schema.org) so search engines know who we are and what we sell.
// Only facts that are already public on the page are included.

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
        'D2C scaloMATRIX is an outsourced D2C team for manufacturers and sellers: Shopify store, payments, shipping, Meta ads and day-to-day operations.',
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
      areaServed: [{ '@type': 'Country', name: 'India' }],
      currenciesAccepted: 'INR',
      paymentAccepted: 'Credit Card, Debit Card, UPI, Net Banking, Wire Transfer',
      parentOrganization: { '@type': 'Organization', name: 'Kraffic Enterprises', legalName: 'Kraffic Enterprises' },
      sameAs: [
        'https://www.instagram.com/scalomatrix/',
        'https://www.linkedin.com/company/scalomatrix/',
        'https://www.youtube.com/@scalomatrix',
        'https://x.com/scalomatrix',
      ],
      knowsAbout: ['D2C brand building', 'Shopify store setup', 'Meta ads', 'COD and shipping', 'D2C operations'],
      keywords: 'D2C brand building India, D2C for manufacturers, D2C scaloMATRIX',
      slogan: 'Build your own brand. Pay once to start.',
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
        name: 'D2C plans',
        itemListElement: ['Silver', 'Gold', 'Platinum'].map((plan) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${plan} plan` } })),
      },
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
