import SiteShell from '../../components/SiteShell';
import StoresShowcase from '../../components/StoresShowcase';

export const metadata = {
  title: { absolute: 'Shopify Stores Showcase by Category | scaloMATRIX' },
  description: 'Browse all D2C Shopify stores built by scaloMATRIX by category — Ethnic Wear, Fashion, Jewellery, Wellness, Fragrance, Home Decor, Food & Spices, and Gaming PCs — in Laptop, Tablet, and Mobile views.',
  alternates: { canonical: '/stores' },
};

export default function StoresPage() {
  return (
    <SiteShell tab="Case studies">
      <StoresShowcase />
    </SiteShell>
  );
}
