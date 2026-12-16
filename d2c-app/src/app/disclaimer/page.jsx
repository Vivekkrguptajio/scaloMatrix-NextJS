import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'No guarantee of sales or ad results: what the examples on d2c.scalomatrix.com mean, who controls ad budget and platforms, and what you are responsible for.';

export const metadata = {
  title: 'Results & Disclaimer',
  description: DESC,
  alternates: { canonical: '/disclaimer' },
  openGraph: { images: ['/opengraph-image'], title: 'Results & Disclaimer | scaloMATRIX', description: DESC, url: '/disclaimer', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Results & Disclaimer | scaloMATRIX', description: DESC },
};

const sections = [
  {
    title: 'No guarantee of results',
    body: <p>We build your store and run your ads, but we do not promise any level of sales, orders, profit, ROAS, traffic, followers or ad performance. Results depend on many things we do not control, such as your product, price, quality, market, competition, delivery speed, ad budget and season.</p>,
  },
  {
    title: 'Examples are not promises',
    body: <p>Any example, case study, screenshot or testimonial on this Website shows what happened for one business. It is not typical, and you may get very different results.</p>,
  },
  {
    title: 'Ad budget',
    body: <p>Your ad budget is paid by you directly to Meta or Google. We cannot promise what it will earn, and spending more does not guarantee more.</p>,
  },
  {
    title: 'Platforms',
    body: <p>Shopify, Meta, Google, payment gateways and shipping partners are run by other companies. They can change rules, reject ads, suspend accounts or go offline. We are not responsible for this.</p>,
  },
  {
    title: 'General information only',
    body: <p>The content of this Website is general information. It is not legal, tax, financial or investment advice. Please speak to a qualified professional about your own situation.</p>,
  },
  {
    title: 'Your decisions',
    body: <p>You are responsible for your business decisions, products, pricing and claims.</p>,
  },
  {
    title: 'Provided as is',
    body: <p>This Website is provided &quot;as is&quot;, and we do not promise that it will always be available or free of errors.</p>,
  },
  {
    title: 'Links',
    body: <p>Our Website may link to other sites. We do not control them and are not responsible for them.</p>,
  },
];

export default function DisclaimerPage() {
  return (
    <LegalLayout
      title="Results & Disclaimer"
      current="/disclaimer"
      updated="16 December 2026"
      eyebrow="D2C scaloMATRIX"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro={<>For how we work with clients, see our <Link href="/terms">Terms of Service</Link>.</>}
      sections={sections}
    />
  );
}
