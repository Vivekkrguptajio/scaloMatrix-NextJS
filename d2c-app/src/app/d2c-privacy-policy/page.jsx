import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'How scaloMATRIX handles the details you share on the D2C Launch page: the lead form, WhatsApp and call follow-ups, calendar bookings, ad tracking, and the store and ad accounts we work in for you.';

export const metadata = {
  title: 'D2C Launch Privacy Policy',
  description: DESC,
  alternates: { canonical: '/d2c-privacy-policy' },
  openGraph: { images: ['/opengraph-image'], title: 'D2C Launch Privacy Policy | scaloMATRIX', description: DESC, url: '/d2c-privacy-policy', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'D2C Launch Privacy Policy | scaloMATRIX', description: DESC },
};

const EMAIL = <a href="mailto:info@krafficgroup.com">info@krafficgroup.com</a>;

const tableCls = 'w-full text-left text-[14px] border border-line [&_th]:bg-paper [&_th]:font-semibold [&_th]:text-ink [&_th]:p-3 [&_td]:p-3 [&_td]:align-top [&_th]:border [&_th]:border-line [&_td]:border [&_td]:border-line';

const collected = [
  ['The lead form (2 steps)', 'Name, mobile number, what best describes you (for example manufacturer or marketplace seller), whether you have an active GST, monthly business revenue range, product category and city', 'To call you back, check if the D2C Launch fits your business and prepare your plan and setup fee'],
  ['The FAQ question box', 'The question you type. It carries no name or phone number unless you write them in it', 'To answer you and improve our FAQ'],
  ['Calendar bookings (Calendly)', 'Name, email, the time you choose and anything you add in the booking form', 'To hold your free 30-minute call'],
  ['WhatsApp, calls and email', 'Messages, call notes and the contact details you use with us', 'To reply, agree your plan and keep a record of what was agreed'],
  ['Visits to this page', 'Device, browser, approximate location, pages and buttons clicked, and which ad or link brought you here', 'To keep the site working and measure whether our own ads and page are helping'],
];

const sections = [
  {
    title: 'About this policy',
    body: (
      <>
        <p>This policy is only for the <Link href="/">D2C Launch</Link> offer and its answers pages. It tells you what we collect when you use these pages or become a D2C Launch client, and why. For our other services and the rest of the site, our general <Link href="/privacy">Privacy Policy</Link> applies.</p>
        <p>We are <strong>Kraffic Enterprises</strong> (GSTIN 20GHGPD8892E1ZC), trading as scaloMATRIX, Patel Nagar, Delhi - 110008, India.</p>
      </>
    ),
  },
  {
    title: 'What we collect before you are a client',
    body: (
      <>
        <div className="overflow-x-auto mb-4">
          <table className={tableCls}>
            <thead>
              <tr><th>Where</th><th>What</th><th>Why</th></tr>
            </thead>
            <tbody>
              {collected.map(([where, what, why]) => (
                <tr key={where}><td className="font-medium text-ink">{where}</td><td>{what}</td><td>{why}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>We do not ask for card numbers, bank passwords, OTPs or Aadhaar on any form here. Please never send them to us.</p>
      </>
    ),
  },
  {
    title: 'What happens when you submit the form',
    body: (
      <ul>
        <li>Your details are sent to our team by email through our email provider, Resend, so someone can call you.</li>
        <li>If our WhatsApp confirmation is switched on, we may send you a WhatsApp message through the WhatsApp Business platform. We use your number for that only.</li>
        <li>On the thank-you screen you can tap &ldquo;Send my details on WhatsApp&rdquo;. That opens WhatsApp on your own phone with your details typed in, and nothing is sent until you press send.</li>
        <li>If you stop after step 1, we have only the details you entered, and we use them only to follow up on your enquiry.</li>
      </ul>
    ),
  },
  {
    title: 'Calls, WhatsApp, SMS and email',
    body: (
      <>
        <p>By ticking the box on the form you ask us to contact you by phone, WhatsApp, SMS or email about your enquiry. This is about your D2C Launch enquiry, not unrelated marketing.</p>
        <p>You can ask us to stop at any time by writing to {EMAIL} or replying STOP on WhatsApp. If your number is on a do-not-disturb list, tell us and we will respect it.</p>
      </>
    ),
  },
  {
    title: 'Cookies, ad tracking and analytics',
    body: (
      <>
        <p>This page uses:</p>
        <ul>
          <li><strong>Meta Pixel</strong>, which tells Meta when you view the page or submit the form, so we can measure and improve our own Facebook and Instagram ads</li>
          <li><strong>Microsoft Clarity</strong>, which records how visitors click and scroll (never what you type into form fields) so we can fix confusing parts of the page</li>
          <li><strong>Calendly</strong>, which loads only when you scroll to the calendar and sets its own cookies when it does</li>
        </ul>
        <p>We also record which buttons are used (for example &ldquo;Book a free call&rdquo;), using the page&apos;s own labels. You can block or delete cookies in your browser settings; the page still works, but some features, such as the calendar, may not.</p>
      </>
    ),
  },
  {
    title: 'When you become a D2C Launch client',
    body: (
      <>
        <p>To build and run your brand we also handle:</p>
        <ul>
          <li>Business and billing details, GSTIN and your product photos, prices and descriptions</li>
          <li>Access to your Shopify store, Meta ad account, payment gateway, courier account and domain, which you give us as an invited user and can remove at any time</li>
          <li>Order and performance data from those accounts, so we can run ads, reduce returns and report results</li>
        </ul>
        <p>We use this only to deliver the service. We never use your login details for anything else, and we ask you to share access through each platform&apos;s own sharing tools, not by sending passwords.</p>
      </>
    ),
  },
  {
    title: "Your customers' data",
    body: (
      <p>The people who buy from your store are <strong>your</strong> customers. You decide what data your store collects and why, and the data belongs to you. We handle it only to run your store and ads, on your instructions. We do not sell it and we do not use your customers&apos; details for our own marketing. You are responsible for your store&apos;s privacy policy and for any consent your customers must give.</p>
    ),
  },
  {
    title: 'Who we share information with',
    body: (
      <>
        <p>Only with:</p>
        <ul>
          <li>Providers that help us run this page and the service: hosting, email (Resend), WhatsApp, calendar booking (Calendly), analytics (Microsoft Clarity) and accounting</li>
          <li>Meta, for measuring and improving our own ads</li>
          <li>Professional advisers, and authorities when the law requires it</li>
          <li>A buyer or successor, if our business is ever transferred, with the same protection for your data</li>
        </ul>
        <p>We do not sell your personal information. Some of these providers may store data on servers outside India.</p>
      </>
    ),
  },
  {
    title: 'How long we keep it',
    body: (
      <p>Enquiry details are kept for up to 3 years after our last contact with you unless you ask us to delete them sooner. Client and billing records are kept for as long as tax and accounting laws require. After that we delete or anonymise them. When a client leaves, we remove our access to their accounts and the accounts stay with them.</p>
    ),
  },
  {
    title: 'Keeping your data safe',
    body: (
      <p>We use reasonable security practices: limited access, secure tools and no passwords by email or chat. No system is perfectly secure, so we cannot promise absolute security. If a breach affects your personal data, we will tell you and the authorities as the law requires.</p>
    ),
  },
  {
    title: 'Your rights',
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>Tell you what personal data we hold about you</li>
          <li>Correct or update it</li>
          <li>Delete it, except where we must keep it by law</li>
          <li>Stop contacting you, by withdrawing your consent</li>
          <li>Nominate another person to exercise these rights for you if you cannot</li>
        </ul>
        <p>Write to {EMAIL} from the email or phone number you gave us. We may need to confirm it is you. We reply within 30 days.</p>
      </>
    ),
  },
  {
    title: 'Children',
    body: (
      <p>This offer is for businesses and adults. We do not knowingly collect data from anyone under 18. If you think a child has sent us details, write to us and we will delete them.</p>
    ),
  },
  {
    title: 'Changes and contact',
    body: (
      <>
        <p>We may update this policy. The date at the top shows the latest version, and we will tell you on this site or by email about significant changes.</p>
        <p>
          <strong>Contact:</strong> Kraffic Enterprises (scaloMATRIX), Patel Nagar, Delhi - 110008, India
          <br />
          Email: {EMAIL} | Phone / WhatsApp: +91 92177 28977
        </p>
        <p>We aim to acknowledge complaints within 3 working days and resolve them within 30 days. This policy is governed by the laws of India, including the Information Technology Act, 2000 and, once in force, the Digital Personal Data Protection Act, 2023 and its Rules.</p>
      </>
    ),
  },
];

export default function D2CPrivacyPage() {
  return (
    <LegalLayout
      title="D2C Launch Privacy Policy"
      current="/d2c-privacy-policy"
      updated="9 December 2026"
      eyebrow="D2C Launch"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro="What we collect when you use the D2C Launch page or work with us on it, why we collect it, who sees it, and the control you keep. We collect only what we need, and we do not sell your personal data."
      sections={sections}
    />
  );
}
