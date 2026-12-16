import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'Terms of Service for d2c.scalomatrix.com and every D2C scaloMATRIX plan: fees and GST, responsibilities, ownership, cancellation, liability and disputes.';

export const metadata = {
  title: 'Terms of Service',
  description: DESC,
  alternates: { canonical: '/terms' },
  openGraph: { images: ['/opengraph-image'], title: 'Terms of Service | scaloMATRIX', description: DESC, url: '/terms', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Terms of Service | scaloMATRIX', description: DESC },
};

const MAIL = <a href="mailto:scalomatrix@gmail.com">scalomatrix@gmail.com</a>;

const sections = [
  {
    title: 'Acceptance',
    body: (
      <p>You accept these Terms when you do any one of the following: reply YES to a proposal we send you on WhatsApp or email, pay an invoice, share your details so we can start the build, or use our services. Agreeing by message or by payment is a valid electronic agreement under the Information Technology Act, 2000. If you do not agree, please do not use the Website or our services. If you accept for a business, you confirm that you have the authority to bind that business.</p>
    ),
  },
  {
    title: 'What we provide',
    body: (
      <>
        <p>We are an outsourced D2C team. Depending on the plan you choose (Silver, Gold or Platinum), we build your Shopify store, set up payments and shipping, run your ads and help with day-to-day operations. What your plan includes is listed in your proposal. Anything not listed there, such as a logo, a product photo shoot or marketplace listings, is an add-on that we quote separately.</p>
        <p>You may not copy, resell or pass off our services, templates or materials as your own.</p>
      </>
    ),
  },
  {
    title: 'Fees, GST and payment',
    body: (
      <ul>
        <li><strong>Setup fee.</strong> We quote it for your plan, confirm the final amount with you on WhatsApp, and state it in your invoice. It is payable in full before the build starts.</li>
        <li><strong>Per-order fee.</strong> On the Gold and Platinum plans we charge ₹40 for every order that is shipped. Orders cancelled before shipping are not charged. The Silver plan has no per-order fee.</li>
        <li><strong>No marketing fee and no monthly retainer.</strong> The setup fee and the per-order fee (where your plan has one) are the only fees for our services.</li>
        <li><strong>GST.</strong> Every fee is exclusive of GST. GST at the rate in force (currently 18%) is added to the amount you pay.</li>
        <li><strong>Invoices.</strong> We invoice per-order fees on the 1st of each month for the previous month. Each invoice is due within 7 days. You can pay by bank transfer or by the method shown on the invoice.</li>
        <li><strong>Overdue invoices.</strong> If an invoice is overdue, we may pause our ad and operations work until it is paid. Your store, domain, customer list and ad accounts stay with you.</li>
        <li><strong>Checking an invoice.</strong> We count orders from your Shopify and shipping data. If you disagree with an invoice, tell us in writing within 7 days of receiving it and explain why. An invoice that is not questioned within 7 days is treated as accepted.</li>
        <li><strong>Fee changes.</strong> We will give you at least 30 days&apos; notice before changing any fee for work not yet invoiced. A fee already stated in your invoice does not change.</li>
      </ul>
    ),
  },
  {
    title: 'Your responsibilities',
    body: (
      <>
        <ul>
          <li>Give us complete and correct details, products, prices, photos, policies and GST information on time. If you are late, every date moves by the same time.</li>
          <li>Sell only lawful products and make only claims you can prove. You are responsible for your licences and registrations (for example FSSAI or other approvals), product quality, labelling, pricing, taxes and legal compliance.</li>
          <li>Make sure you have the right to use every logo, image, text and other material you give us.</li>
          <li>Keep your logins, ad accounts and payment details safe.</li>
          <li>Pack, ship and deliver your orders and look after your own customers.</li>
          <li>Review and approve your store before it goes live. After you approve it, you are responsible for what is on it.</li>
          <li>Follow the rules of Shopify, Meta, Google, your payment gateway and your shipping partners.</li>
        </ul>
        <p>We may refuse or stop work on any product or content that is unlawful, unsafe, or likely to get an account suspended.</p>
      </>
    ),
  },
  {
    title: 'Third-party costs and platforms',
    body: (
      <>
        <p>Our fees do not include your Shopify plan, domain, app subscriptions, payment gateway charges, shipping charges or your ad budget. You pay these directly to the provider. Your ad budget goes straight to Meta or Google. We never hold your money.</p>
        <p>Shopify, Meta, Google, payment gateways and shipping partners are run by other companies. They can change their rules, reject ads, suspend accounts or have outages. We are not responsible for what they do, but we will help you with appeals and fixes where we reasonably can.</p>
      </>
    ),
  },
  {
    title: 'Timelines',
    body: (
      <p>Any date or go-live time we share is an estimate. It depends on you giving us complete details and approvals on time, and it is not guaranteed.</p>
    ),
  },
  {
    title: 'Ownership and content',
    body: (
      <ul>
        <li><strong>Yours:</strong> your brand name, logo, product content, the content you supply, your domain, your customer data and your ad accounts. Once we have been paid for the build, the finished store content created for you is yours too.</li>
        <li><strong>Ours:</strong> our own tools, templates, processes, know-how and reusable design elements. You may use them inside your store.</li>
        <li>You allow us to use your materials to deliver our services. Unless you tell us in writing not to, we may also show non-confidential parts of your finished store in our portfolio.</li>
        <li>Please do not use the names or logos of scaloMATRIX or Kraffic Enterprises without our written permission.</li>
      </ul>
    ),
  },
  {
    title: 'Confidentiality',
    body: (
      <p>Each of us will keep the other&apos;s non-public business information confidential, use it only for these services, and keep doing so for 2 years after we stop working together. This does not cover information that is already public, that the other side already knew, or that the law requires us to share.</p>
    ),
  },
  {
    title: 'Your customers’ data',
    body: (
      <p>You decide why and how your customers&apos; personal data (names, phone numbers, addresses, orders) is used. We handle it only on your behalf, to deliver our services, and we do not use it for anything else. You must have your own privacy policy and get any consent you need from your customers. See our <Link href="/privacy-policy">Privacy Policy</Link> for how we protect data.</p>
    ),
  },
  {
    title: 'No guarantee of results',
    body: (
      <p>We build the store and run the ads, but we do not promise any level of sales, orders, profit, ROAS or ad performance. Please read our <Link href="/disclaimer">Results &amp; Disclaimer</Link> page.</p>
    ),
  },
  {
    title: 'Cancelling and ending the services',
    body: (
      <>
        <p>You can stop at any time by telling us in writing, by WhatsApp or email. Refunds are covered in our <Link href="/refund-cancellation">Refund &amp; Cancellation Policy</Link>. We stop work from the date of your notice and invoice any per-order fees up to that date, which you must pay. We then hand over access to everything we hold for you.</p>
        <p>We may pause or end the services if you do not pay, if you break these Terms, or if the work would become unlawful. Where practical, we will tell you first.</p>
      </>
    ),
  },
  {
    title: 'Limitation of liability',
    body: (
      <p>Our services are provided &quot;as is&quot;. As far as the law allows, we are not liable for indirect or consequential loss, or for lost sales, profit, data or goodwill. Our total liability for any claim is limited to the total fees you paid us in the 3 months before the claim arose. Nothing here limits a liability that the law does not allow us to limit.</p>
    ),
  },
  {
    title: 'Indemnity',
    body: (
      <p>You will cover us for losses, claims and costs (including reasonable legal fees) that arise from your products, your content or claims, your breach of these Terms or of the law, your handling of your customers&apos; data, or anyone&apos;s claim that your materials infringe their rights.</p>
    ),
  },
  {
    title: 'Events beyond our control',
    body: (
      <p>We are not responsible for delay or failure caused by events beyond our reasonable control, such as platform or internet outages, power failures, natural events, government orders, strikes or a pandemic.</p>
    ),
  },
  {
    title: 'Governing law, disputes and jurisdiction',
    body: (
      <p>These Terms are governed by the laws of India. If you have a complaint, write to our Grievance Officer first (details in section 17) and we will try to settle it within 30 days. If it is still not resolved, the courts at Dhanbad, Jharkhand have exclusive jurisdiction.</p>
    ),
  },
  {
    title: 'General',
    body: (
      <ul>
        <li><strong>Whole agreement.</strong> Your proposal, your invoice and these Terms together are the whole agreement. A statement made on a call or in a chat that is not in these documents does not bind us. If they conflict on price or scope, the invoice comes first, then the proposal.</li>
        <li><strong>Changes.</strong> We may update these Terms. The new version is posted here with a new date and applies from then on. It does not change a fee already stated in your invoice.</li>
        <li><strong>Notices.</strong> We may send notices to the email address or WhatsApp number you gave us.</li>
        <li><strong>Other points.</strong> If any part of these Terms cannot be enforced, the rest still applies. Not enforcing a right does not mean we give it up. Nothing here makes us partners, employer and employee, or agent and principal. You may not transfer your rights to anyone else without our consent. No one else can enforce these Terms.</li>
      </ul>
    ),
  },
  {
    title: 'Contact',
    body: (
      <>
        <p>Kraffic Enterprises (D2C scaloMATRIX), {MAIL}, d2c.scalomatrix.com.</p>
        <p>Grievance Officer: Adv Sumit Kaushik. Phone <a href="tel:+919217728977">+91 9217728977</a>. Email {MAIL} or <a href="mailto:info@krafficgroup.com">info@krafficgroup.com</a>. Monday to Saturday, 9:00 to 18:00.</p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      current="/terms"
      updated="16 December 2026"
      eyebrow="D2C scaloMATRIX"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro="These Terms of Service (&quot;Terms&quot;) apply to your use of d2c.scalomatrix.com (the &quot;Website&quot;) and to every plan and service we provide under D2C scaloMATRIX. &quot;We&quot;, &quot;us&quot; and &quot;our&quot; mean Kraffic Enterprises (a proprietorship, GSTIN 20GHGPD8892E1ZC), which runs D2C scaloMATRIX. &quot;You&quot; means the business or person who enquires about, buys or uses our services."
      sections={sections}
    />
  );
}
