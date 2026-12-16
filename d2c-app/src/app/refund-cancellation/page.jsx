import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'Refund and cancellation rules for every D2C scaloMATRIX plan: setup fee, per-order fees, GST, how to cancel and how refunds are paid.';

export const metadata = {
  title: 'Refund & Cancellation Policy',
  description: DESC,
  alternates: { canonical: '/refund-cancellation' },
  openGraph: { images: ['/opengraph-image'], title: 'Refund & Cancellation Policy | scaloMATRIX', description: DESC, url: '/refund-cancellation', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Refund & Cancellation Policy | scaloMATRIX', description: DESC },
};

const sections = [
  {
    title: 'Setup fee',
    body: (
      <ul>
        <li><strong>Before work starts:</strong> if you cancel before we start work, you get a full refund of the setup fee you paid.</li>
        <li><strong>After work starts:</strong> once work has started, the setup fee is not refunded, because your store build, accounts and ad setup are already in progress.</li>
      </ul>
    ),
  },
  {
    title: 'When work is considered started',
    body: <p>Work is considered started on the earlier of these two moments: our kick-off call with you, or the day you share the details, logins or accounts we need to begin the build.</p>,
  },
  {
    title: 'Per-order fees',
    body: <p>Per-order fees are charged for orders that have been shipped, and they are not refunded. Orders cancelled before shipping are not charged.</p>,
  },
  {
    title: 'GST',
    body: <p>GST is charged on every fee. If we refund a fee under this policy, the GST on that amount is cancelled with it through a credit note.</p>,
  },
  {
    title: 'How to cancel or ask for a refund',
    body: <p>Tell us in writing by WhatsApp or email at <a href="mailto:scalomatrix@gmail.com">scalomatrix@gmail.com</a>. Please give your name, the brand name and your invoice number. We will reply within 3 working days.</p>,
  },
  {
    title: 'How we pay a refund',
    body: <p>If your refund is approved, we pay it within 7 working days. We send it by bank transfer to the account you paid from, unless you give us another account in writing.</p>,
  },
  {
    title: 'What happens after you cancel',
    body: <p>We stop work from the date of your notice. You pay any per-order fees up to that date. We then hand over access to your store, domain, ad accounts and customer data.</p>,
  },
  {
    title: 'Questions about an invoice',
    body: <p>If you think an invoice is wrong, tell us within 7 days of receiving it. We will check it against your Shopify and shipping data and correct it if there is a mistake.</p>,
  },
];

export default function RefundCancellationPage() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      current="/refund-cancellation"
      updated="16 December 2026"
      eyebrow="D2C scaloMATRIX"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro={<>This policy applies to every plan sold by Kraffic Enterprises under D2C scaloMATRIX. It forms part of our <Link href="/terms">Terms of Service</Link>.</>}
      sections={sections}
    />
  );
}
