import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'Terms for the scaloMATRIX D2C Launch: one-time setup fee, per-order charge, ad budget, minimum 3 months, ownership of your store and data, and your responsibilities as a seller.';

export const metadata = {
  title: 'D2C Launch Terms & Conditions',
  description: DESC,
  alternates: { canonical: '/d2c-terms' },
  openGraph: { title: 'D2C Launch Terms & Conditions | scaloMATRIX', description: DESC, url: '/d2c-terms', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'D2C Launch Terms & Conditions | scaloMATRIX', description: DESC },
};

const EMAIL = <a href="mailto:info@krafficgroup.com">info@krafficgroup.com</a>;

const sections = [
  {
    title: 'About these terms',
    body: (
      <>
        <p>1.1 These terms apply only to the <Link href="/d2c-brand-launch">D2C Launch</Link> offer: the done-for-you service where we build your Shopify store, run your Meta ads and set up shipping and payments, for a one-time setup fee and a small charge per order. Other services, such as custom Shopify builds and redesigns, are covered by our general <Link href="/terms">Terms &amp; Conditions</Link>.</p>
        <p>1.2 The service is provided by <strong>Kraffic Enterprises</strong> (GSTIN 20GHGPD8892E1ZC), trading as scaloMATRIX, Patel Nagar, Delhi - 110008, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;). &ldquo;You&rdquo; means the seller or business that signs up.</p>
        <p>1.3 These terms apply from the moment you accept our plan and scope (in writing, by email or by WhatsApp) or pay the setup fee. If your written plan says something different on a point, the plan prevails for that point only.</p>
      </>
    ),
  },
  {
    title: 'What we do for you',
    body: (
      <>
        <p>We will:</p>
        <ul>
          <li>Design, build and launch a Shopify store for your brand and products</li>
          <li>Connect a payment gateway and set up COD with confirmation and address checks</li>
          <li>Set up shipping through a courier or aggregator of your choice</li>
          <li>Install tracking, including the Meta Pixel, so orders can be measured</li>
          <li>Create, run and optimise Meta (Facebook and Instagram) ads for your store</li>
          <li>Report results to you in plain language and keep improving the store and ads while we work together</li>
        </ul>
        <p>The exact scope for your brand, such as the number of products, is written in the plan we share before you pay.</p>
      </>
    ),
  },
  {
    title: 'What you do',
    body: (
      <>
        <p>You will:</p>
        <ul>
          <li>Give us accurate product details, photos, prices, GST details and any documents the payment gateway needs</li>
          <li>Approve the store design and your ads before they go live, and reply promptly so the timeline holds</li>
          <li>Keep enough stock ready, and pack and dispatch orders on time</li>
          <li>Handle customer service, refunds and returns under the policies on your store, with our guidance on setup</li>
          <li>Hold every licence, registration and permission your products need (for example FSSAI for food)</li>
        </ul>
        <p>Timelines such as &ldquo;live within 2 weeks&rdquo; depend on you supplying these on time and on third parties such as the payment gateway approving your account.</p>
      </>
    ),
  },
  {
    title: 'Fees: what you pay us',
    body: (
      <>
        <p>4.1 <strong>One-time setup fee.</strong> It covers building and launching your brand. We tell you the exact amount in writing after seeing your products. You pay it before we start building.</p>
        <p>4.2 <strong>Per-order charge.</strong> After launch you pay <strong>Rs 40 for every order you receive</strong> on your Shopify store. For products priced above Rs 1,300, the charge is <strong>3% of the order value</strong> instead.</p>
        <p>4.3 <strong>No retainer, no marketing fee.</strong> We do not charge a monthly retainer or a separate ad management fee.</p>
        <p>4.4 <strong>Returned and cancelled orders.</strong> We do not charge the per-order charge on orders that are returned or cancelled, including COD orders refused at delivery.</p>
        <p>4.5 <strong>Counting orders.</strong> Orders are counted from your Shopify store data. We send you a statement for each billing period before we invoice, and you can compare it with your own dashboard.</p>
        <p>4.6 <strong>Tax.</strong> GST is added to our invoices as the law requires. Invoices are due by the date stated on them.</p>
        <p>4.7 The setup fee, and its refund, are governed by our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.</p>
      </>
    ),
  },
  {
    title: 'Costs you pay others',
    body: (
      <>
        <p>These costs are yours and are paid directly to the provider, never through us:</p>
        <ul>
          <li><strong>Ad budget:</strong> paid to Meta from your own ad account. You decide the amount and can raise, lower or pause it at any time.</li>
          <li><strong>Shopify plan:</strong> paid to Shopify for your store subscription</li>
          <li><strong>Payment gateway fees</strong> on online payments, and <strong>courier charges</strong> for shipping</li>
          <li>Paid apps you choose to install, packaging, product photography or shoots, domain renewal and similar costs</li>
        </ul>
        <p>We tell you the cost of any paid app or extra before it is added.</p>
      </>
    ),
  },
  {
    title: 'Minimum period and stopping',
    body: (
      <>
        <p>6.1 Building a brand takes time, so we work together for a <strong>minimum of 3 months</strong> from the date we begin.</p>
        <p>6.2 After the minimum period you can stop at any time by telling us in writing (email is enough). The per-order charge applies to orders received until the end date you give us.</p>
        <p>6.3 We may end the engagement by written notice if you do not pay an invoice when due, supply false information, sell products that are illegal or banned by Meta or Shopify, or put our ad accounts or reputation at risk. Ending the engagement does not cancel amounts already due.</p>
        <p>6.4 When the engagement ends we help you with an orderly handover: your accounts stay in your name, and we remove our access if you ask us to.</p>
      </>
    ),
  },
  {
    title: 'Who owns what',
    body: (
      <>
        <p>7.1 <strong>You own your business assets.</strong> The Shopify store account, domain, customer list, order data, ad accounts, pixel and audience data are created in your name and belong to you, before, during and after our work.</p>
        <p>7.2 You own the content you give us (photos, logos, product copy). You allow us to use it to build your store and ads, and to show your store as an example of our work only if you agree in writing.</p>
        <p>7.3 We keep ownership of our own tools, templates, methods and know-how. The store design and copy we create for you are yours to use for your brand once the relevant fees are paid.</p>
        <p>7.4 We access your accounts only as invited users to do the work. You remain the owner on each account and can change or remove our access at any time.</p>
      </>
    ),
  },
  {
    title: 'No guarantee of sales',
    body: (
      <>
        <p>We do our work with care, but sales depend on your product, price, stock, market and many things outside our control. We do not guarantee orders, revenue, return on ad spend or any particular result.</p>
        <p>Any figures on this site, including case study numbers, describe other brands in their own situations and are not a promise for yours.</p>
      </>
    ),
  },
  {
    title: 'Ads, platforms and third parties',
    body: (
      <p>Meta, Shopify, payment gateways, couriers and other platforms have their own rules and can change or suspend accounts, approvals and prices without notice. We follow their rules in the work we do, but we are not responsible for decisions or outages by these providers. Your use of each platform is also under that platform&apos;s own terms.</p>
    ),
  },
  {
    title: 'Products, claims and compliance',
    body: (
      <>
        <p>You are responsible for your products being legal, safe, correctly labelled and truthfully described, and for the licences, GST registration and tax filings your business needs. We write copy and ads from the facts you give us and we are not a law firm or tax adviser. Please take professional advice on legal and tax matters.</p>
        <p>We may refuse or pause work for a product we believe is unlawful, restricted or likely to get ad accounts blocked.</p>
      </>
    ),
  },
  {
    title: 'Your customers and their data',
    body: (
      <p>For the customers who buy from your store, <strong>you</strong> decide what data is collected and why, and you are responsible for your store&apos;s own privacy policy and for any consent your customers must give. We handle that data only to deliver the service you asked for, on your instructions, and we do not sell it or use it for our own marketing. How we handle your own information is explained in our <Link href="/d2c-privacy-policy">D2C Privacy Policy</Link>.</p>
    ),
  },
  {
    title: 'Confidentiality',
    body: (
      <p>Each side keeps the other&apos;s non-public business information (such as costs, supplier details, sales figures and account access) confidential and uses it only for this engagement. This does not cover information that is public, already known to the other side, or that the law requires to be disclosed.</p>
    ),
  },
  {
    title: 'Limits on our liability',
    body: (
      <>
        <p>13.1 We are not liable for loss of profit, loss of sales, loss of data, or any indirect or consequential loss, including loss caused by ad platform decisions, courier failures, stock-outs or customer behaviour.</p>
        <p>13.2 Our total liability for any claim connected with the service is limited to the setup fee and per-order charges you paid us in the 3 months before the event that gave rise to the claim.</p>
        <p>13.3 Nothing here limits liability that cannot be limited by law.</p>
      </>
    ),
  },
  {
    title: 'Events outside our control',
    body: (
      <p>Neither side is liable for delay caused by events beyond its reasonable control, such as natural disasters, government action, internet or platform outages or power failures. Payment of amounts already due is not suspended.</p>
    ),
  },
  {
    title: 'Governing law and disputes',
    body: (
      <>
        <p>15.1 These terms are governed by the laws of India.</p>
        <p>15.2 If there is a dispute, write to us first and we will both try to settle it in good faith within 15 days.</p>
        <p>15.3 If it is not settled, it will be referred to a sole arbitrator appointed by mutual agreement under the Arbitration and Conciliation Act, 1996. The seat and venue is New Delhi, the language is English and the award is final and binding. Subject to that, the courts at New Delhi have jurisdiction.</p>
      </>
    ),
  },
  {
    title: 'General and contact',
    body: (
      <>
        <p>16.1 These terms, the plan we share with you and the <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link> are the whole agreement for the D2C Launch. Changes must be agreed in writing.</p>
        <p>16.2 We may update these terms. The version in force when you accepted your plan applies to your engagement unless we both agree in writing to a newer one.</p>
        <p>16.3 We work as an independent service provider. Nothing here makes us partners, employees or agents of each other.</p>
        <p>16.4 If part of these terms cannot be enforced, the rest still applies.</p>
        <p><strong>Contact:</strong> Kraffic Enterprises (scaloMATRIX), {EMAIL}, +91 92177 28977, Patel Nagar, Delhi - 110008, India.</p>
      </>
    ),
  },
];

export default function D2CTermsPage() {
  return (
    <LegalLayout
      title="D2C Launch Terms & Conditions"
      current="/d2c-terms"
      updated="9 December 2026"
      eyebrow="D2C Launch"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro="The rules for the scaloMATRIX D2C Launch: what we build, what you pay (a one-time setup fee and a small charge per order), who owns what, and what each of us is responsible for. Please read them before you pay."
      sections={sections}
    />
  );
}
