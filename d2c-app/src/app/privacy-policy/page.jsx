import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'How Kraffic Enterprises, which runs D2C scaloMATRIX, collects, uses and protects the personal data of visitors, enquiries and clients.';

export const metadata = {
  title: 'Privacy Policy',
  description: DESC,
  alternates: { canonical: '/privacy-policy' },
  openGraph: { images: ['/opengraph-image'], title: 'Privacy Policy | scaloMATRIX', description: DESC, url: '/privacy-policy', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Privacy Policy | scaloMATRIX', description: DESC },
};

const sections = [
  {
    title: 'Whose data we handle, and in what role',
    body: <p>For visitors, enquiries and clients, we decide why and how we use the data, so we are responsible for it. For the personal data of our clients&apos; own customers, the client decides why and how it is used, and we only handle it on the client&apos;s behalf to deliver our services.</p>,
  },
  {
    title: 'What we collect',
    body: (
      <ul>
        <li><strong>What you give us:</strong> your name, phone number, email address, business and brand details, product information, GST and billing details, and what you tell us on calls, WhatsApp and email.</li>
        <li><strong>Collected automatically:</strong> your IP address, device and browser type, the pages you visit, how long you stay and how you reached us. We get this through cookies, the Meta pixel and analytics tools.</li>
        <li><strong>From client accounts:</strong> when you give us access, we see data inside your Shopify store, ad accounts and shipping records, such as orders and customer details, so that we can do the work.</li>
      </ul>
    ),
  },
  {
    title: 'Why we use it',
    body: (
      <ul>
        <li>To reply to your enquiry and to call, message or email you about it.</li>
        <li>To prepare proposals and invoices, take payment and deliver our services.</li>
        <li>To run ads and report on their results.</li>
        <li>To improve our Website and services, keep them safe and prevent fraud.</li>
        <li>To meet legal, tax and accounting duties.</li>
      </ul>
    ),
  },
  {
    title: 'Calls and messages',
    body: <p>By sending us your details, you agree that we may contact you by call, WhatsApp, SMS and email about your enquiry and our services. You can tell us to stop at any time and we will stop.</p>,
  },
  {
    title: 'Who we share data with',
    body: (
      <>
        <p>We do not sell your personal data. We share it only with:</p>
        <ul>
          <li>service providers that help us run our work, such as Shopify, Meta, Google, WhatsApp, our banks and payment providers, cloud, CRM and communication tools, and shipping partners;</li>
          <li>government or legal authorities, when the law or a valid order requires it;</li>
          <li>a buyer or successor, if our business is sold or merged;</li>
          <li>anyone else, if you ask us to or agree to it.</li>
        </ul>
        <p>These providers may use the data only to serve us, under their own policies.</p>
      </>
    ),
  },
  {
    title: 'Cookies, ads and analytics',
    body: <p>We use cookies, the Meta pixel and Google Analytics to understand how the Website is used and to show our ads to the right people. Advertising partners may use their own cookies to show ads based on your visits. Read our <Link href="/cookie-policy">Cookie Policy</Link> to see how to control them. We do not respond to browser &quot;do not track&quot; signals.</p>,
  },
  {
    title: 'How long we keep data',
    body: <p>We keep enquiry data for as long as we need it to deal with you, and up to 24 months after our last contact. We keep client and billing records for as long as tax and accounting laws require. After that we delete or anonymise the data.</p>,
  },
  {
    title: 'Where data is stored',
    body: <p>We process data in India. Some of our tools and providers store data on servers outside India. We choose providers that protect data with reasonable safeguards.</p>,
  },
  {
    title: 'Security',
    body: <p>We use reasonable safeguards such as access controls and trusted providers. No system is completely safe, so we cannot promise absolute security. Clients must keep their own logins and passwords safe.</p>,
  },
  {
    title: 'Your rights',
    body: <p>You may ask us to: show you what personal data we hold, correct or complete it, delete it, or stop using it where you gave consent. You may withdraw your consent at any time. You may also nominate someone to exercise these rights for you, and you may complain to our Grievance Officer. Write to <a href="mailto:scalomatrix@gmail.com">scalomatrix@gmail.com</a> and we will respond as quickly as we can, within the time the law allows.</p>,
  },
  {
    title: 'Newsletters and messages',
    body: <p>If we send you promotions or updates, each one lets you opt out. You can also write to us. We stop promotional messages within a reasonable time of your request.</p>,
  },
  {
    title: 'Children',
    body: <p>Our Website and services are for businesses and adults. They are not for anyone under 18. If we learn that we hold data of a child, we delete it. If you believe this has happened, please tell us.</p>,
  },
  {
    title: 'Changes to this policy',
    body: <p>We may update this policy. The new version is posted here with a new date, and continuing to use the Website means you accept it.</p>,
  },
  {
    title: 'Grievance Officer',
    body: (
      <>
        <p>In line with the Information Technology Act, 2000 and its rules, the details of our Grievance Officer are:</p>
        <p>
          Adv Sumit Kaushik
          <br />
          Kraffic Enterprises
          <br />
          Phone: <a href="tel:+919217728977">+91 9217728977</a>
          <br />
          Email: <a href="mailto:scalomatrix@gmail.com">scalomatrix@gmail.com</a>
          <br />
          Email: <a href="mailto:info@krafficgroup.com">info@krafficgroup.com</a>
          <br />
          Time: Monday to Saturday, 9:00 to 18:00
        </p>
        <p>If you are a customer of one of our clients&apos; stores and have a question about your data, please contact that store first, because it decides how your data is used.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      current="/privacy-policy"
      updated="16 December 2026"
      eyebrow="D2C scaloMATRIX"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro="This Privacy Policy explains how Kraffic Enterprises (&quot;we&quot;, &quot;us&quot;), which runs D2C scaloMATRIX at d2c.scalomatrix.com, collects, uses and protects personal data. It applies to website visitors, people who send us an enquiry, and our clients. We follow the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023."
      sections={sections}
    />
  );
}
