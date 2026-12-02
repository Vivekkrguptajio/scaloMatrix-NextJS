import Link from 'next/link';

export const metadata = {
  title: { absolute: 'Page not found | scaloMATRIX' },
  description: 'This page does not exist. Browse our Shopify services, pricing, case studies and answers instead.',
  robots: { index: false, follow: true },
};

const links = [
  { href: '/', label: 'Home' },
  { href: '/services/shopify-store-creation', label: 'Shopify store creation' },
  { href: '/services/shopify-store-redesign', label: 'Shopify store redesign' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/work', label: 'Our work' },
  { href: '/stores', label: 'Store case studies' },
  { href: '/answers', label: 'Shopify questions answered' },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream text-ink font-sans flex items-center">
      <div className="container-x py-24 max-w-[720px]">
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-brand-text mb-4">Error 404</p>
        <h1 className="h-display !font-medium text-[34px] md:text-[52px] !leading-[1.1] !tracking-[-0.03em] mb-4">
          This page does not exist.
        </h1>
        <p className="text-[17px] leading-[1.6] mb-8">
          The link may be old or mistyped. Here is where most people want to go:
        </p>
        <ul className="border-t border-line">
          {links.map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link href={l.href} className="block py-3.5 text-[16px] hover:text-brand transition-colors">
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
