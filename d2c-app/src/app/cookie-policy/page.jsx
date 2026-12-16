import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import { CookieChoiceButton } from '../../components/CookieConsent';
import { D2C_DOCS, D2C_LEGAL_LINKS } from '../../utils/d2cLegal';

const DESC = 'How d2c.scalomatrix.com uses essential, analytics and advertising cookies and pixels, and how you can accept, decline or delete them.';

export const metadata = {
  title: 'Cookie Policy',
  description: DESC,
  alternates: { canonical: '/cookie-policy' },
  openGraph: { images: ['/opengraph-image'], title: 'Cookie Policy | scaloMATRIX', description: DESC, url: '/cookie-policy', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Cookie Policy | scaloMATRIX', description: DESC },
};

const sections = [
  {
    title: 'What cookies are',
    body: <p>Cookies are small files saved on your device when you visit a website. Similar tools include tracking pixels and web beacons. They help a website work, remember your choices and show how it is used.</p>,
  },
  {
    title: 'What we use',
    body: (
      <ul>
        <li><strong>Essential cookies:</strong> needed for the Website to load and work properly.</li>
        <li><strong>Analytics cookies:</strong> such as Google Analytics and Microsoft Clarity, which show us which pages are visited and how people use the Website.</li>
        <li><strong>Advertising cookies and pixels:</strong> such as the Meta pixel, which help us measure our ads and show them to people who may be interested.</li>
      </ul>
    ),
  },
  {
    title: 'How to control them',
    body: (
      <>
        <p>You can accept or decline non-essential cookies on our cookie banner. You can also block or delete cookies in your browser settings. Google gives a browser add-on to opt out of Google Analytics. If you block cookies, some parts of the Website may not work well.</p>
        <p><CookieChoiceButton className="underline underline-offset-2 text-brand-text font-medium" /></p>
      </>
    ),
  },
  {
    title: 'Do not track',
    body: <p>Our Website does not respond to browser &quot;do not track&quot; signals.</p>,
  },
  {
    title: 'Changes and contact',
    body: <p>We may update this policy and will post the new version here with a new date. For questions, write to <a href="mailto:scalomatrix@gmail.com">scalomatrix@gmail.com</a>. See also our <Link href="/privacy-policy">Privacy Policy</Link>.</p>,
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      current="/cookie-policy"
      updated="16 December 2026"
      eyebrow="D2C scaloMATRIX"
      docs={D2C_DOCS}
      footerLinks={D2C_LEGAL_LINKS}
      intro="This Cookie Policy explains how d2c.scalomatrix.com, run by Kraffic Enterprises, uses cookies and similar tools."
      sections={sections}
    />
  );
}
