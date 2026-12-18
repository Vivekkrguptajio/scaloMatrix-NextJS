import Link from 'next/link';
import Navbar from '../Navbar';
import Contact from '../Contact';
import { D2C_LEGAL_LINKS } from '../../utils/d2cLegal';
import { SITE_URL } from '../../utils/site';

// Shared frame for service, industry, guide and single pages: navbar, breadcrumb, structured data, footer.
// `trail` is [[name, path], ...] after Home; the last entry is the current page.
export default function SeoShell({ eyebrow, trail, schema = [], children }) {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      ...schema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-ink font-sans overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main className="page-frame main-curve relative z-20 bg-cream pt-[67px]">
        <section className="relative">
          <span className="eyebrow">{eyebrow}</span>
          <div className="container-x pt-12 md:pt-16 pb-16 md:pb-24">
            <nav aria-label="Breadcrumb" className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted mb-6">
              <Link href="/" className="hover:text-brand">Home</Link>
              {trail.map(([name, path], i) => (
                <span key={path}>
                  {' '}<span className="text-brand" aria-hidden="true">/</span>{' '}
                  {i === trail.length - 1 ? <span className="text-ink">{name}</span> : <Link href={path} className="hover:text-brand">{name}</Link>}
                </span>
              ))}
            </nav>
            {children}
          </div>
        </section>
      </main>
      <Contact reveal={true} legalLinks={D2C_LEGAL_LINKS} />
    </div>
  );
}

export const H1 = ({ children }) => (
  <h1 className="h-display !font-medium text-[30px] !leading-[1.15] !tracking-[-0.03em] md:text-[52px] md:!leading-[56px] md:!tracking-[-1.56px] max-w-[860px]">{children}</h1>
);
export const H2 = ({ children }) => (
  <h2 className="h-display !font-medium text-[22px] md:text-[28px] !leading-[1.25] !tracking-[-0.02em] mb-3">{children}</h2>
);
export const Lead = ({ children }) => (
  <p className="lead-answer faq-answer text-[16px] md:text-[18px] leading-[1.65] max-w-[760px] mt-5">{children}</p>
);
export const LinkList = ({ title, links }) => (
  <div className="mt-14 max-w-[860px]">
    <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-brand-text mb-3">{title}</p>
    <ul className="border-t border-line grid md:grid-cols-2 gap-x-12">
      {links.map(([href, label]) => (
        <li key={href} className="border-b border-line">
          <Link href={href} className="block py-3.5 text-[15px] leading-[1.45] text-ink hover:text-[#D93A1E] transition-colors">{label}</Link>
        </li>
      ))}
    </ul>
  </div>
);
export const Cta = () => (
  <div className="mt-12 border border-line bg-paper p-6 md:p-7 max-w-[860px]">
    <p className="text-[16px] md:text-[17px] leading-[1.6] text-ink">Book a free 30-minute call. We look at your products and give you your exact setup fee and plan. No retainer and no marketing fee.</p>
    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href="/#book-call" className="btn-primary">Book a free call <span aria-hidden="true">→</span></Link>
      <Link href="/pricing" className="text-[15px] text-ink border-b border-line hover:border-ink pb-0.5">See pricing →</Link>
    </div>
  </div>
);
