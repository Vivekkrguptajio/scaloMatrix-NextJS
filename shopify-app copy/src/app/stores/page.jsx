import Link from 'next/link';
import SiteShell from '../../components/SiteShell';
import StoresShowcase from '../../components/StoresShowcase';

export const metadata = {
  title: { absolute: 'Shopify Stores Showcase by Category | scaloMATRIX' },
  description: 'Browse all D2C Shopify stores built by scaloMATRIX by category — Ethnic Wear, Fashion, Jewellery, Wellness, Fragrance, Home Decor, Food & Spices, and Gaming PCs — in Laptop, Tablet, and Mobile views.',
  alternates: { canonical: '/stores' },
  openGraph: {
    title: 'Shopify Stores Showcase by Category | scaloMATRIX',
    description: 'Browse all D2C Shopify stores built by scaloMATRIX by category in Laptop, Tablet, and Mobile views.',
    url: '/stores',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shopify Stores Showcase by Category | scaloMATRIX',
    description: 'Browse all D2C Shopify stores built by scaloMATRIX by category in Laptop, Tablet, and Mobile views.',
  },
};

export default function StoresPage() {
  return (
    <SiteShell tab="Case studies">
      <nav aria-label="Breadcrumb" className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted mb-5">
        <Link href="/" className="hover:text-brand">Home</Link> <span aria-hidden="true">/</span>{' '}
        <span className="text-ink">Case studies</span>
      </nav>
      <h1 className="h-display !font-medium text-[34px] !leading-[1.1] !tracking-[-0.03em] md:text-[52px] md:!leading-[56px] md:!tracking-[-1.56px] max-w-4xl mb-6">
        D2C storefronts designed &amp; scaled by <span className="accent">scaloMATRIX.</span>
      </h1>
      <StoresShowcase />
    </SiteShell>
  );
}
