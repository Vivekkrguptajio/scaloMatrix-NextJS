import "./globals.css";
import Analytics from "../components/Analytics";
import { GlobalJsonLd } from "../components/JsonLd";
import { SITE_URL } from "../utils/site";

const TITLE = "Shopify Website Design & Development Company in India | scaloMATRIX";
const DESCRIPTION =
  "Shopify website design & development company in India. We build custom Shopify stores, CRO redesigns & high-converting landing pages. Book a free audit.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | scaloMATRIX" },
  description: DESCRIPTION,
  applicationName: "scaloMATRIX",
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Shopify website design company in India",
    "Shopify website design India",
    "Shopify website designers",
    "Shopify development company in India",
    "Shopify developer India",
    "Shopify agency India",
    "Shopify expert India",
    "custom Shopify store development",
    "Shopify store redesign India",
    "Shopify theme development",
    "Shopify conversion rate optimization",
    "Shopify D2C ecommerce agency",
    "Shopify landing page design",
    "hire dedicated Shopify developer",
    "Shopify speed optimization",
    "Shopify Plus agency India",
    "Shopify store audit",
    "scaloMATRIX",
    "Scalomatrix",
    "Scalo Matrix",
    "Shopify CRO agency",
    "Amazon Growth Agency",
  ],
  authors: [{ name: "scaloMATRIX", url: SITE_URL }],
  creator: "scaloMATRIX",
  publisher: "scaloMATRIX",
  category: "ecommerce",
  classification: "Shopify Website Design, Development & CRO Agency",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "scaloMATRIX",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "scaloMATRIX — Shopify Website Design & Development Company in India",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    other: {
      "facebook-domain-verification": ["5gbwuuz13w7ko052s19rfrzpqwvzqf"],
    },
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F5' },
    { media: '(prefers-color-scheme: dark)', color: '#0E0D0C' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <GlobalJsonLd />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs-full.txt knowledge base" />
        <meta name="facebook-domain-verification" content="5gbwuuz13w7ko052s19rfrzpqwvzqf" />
        <script dangerouslySetInnerHTML={{ __html: "var d=false;try{d=localStorage.getItem('theme-v3')==='dark'}catch(e){}if(d)document.documentElement.setAttribute('data-theme','dark')" }} />
        {/* Preconnect: fonts + image CDN (faster first paint / LCP) */}
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {/* General Sans (Fontshare) — the one font used across the whole site */}
        {/* Loaded as media="print" so it does not block first paint (Lighthouse: ~800 ms render-blocking),
            then switched to "all" once it arrives. display=swap keeps text visible meanwhile. */}
        <link id="gs-font" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" rel="stylesheet" media="print" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: "var l=document.getElementById('gs-font');if(l){if(l.sheet){l.media='all'}else{l.addEventListener('load',function(){l.media='all'})}}" }} />
        <noscript><link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" rel="stylesheet" /></noscript>
      </head>
      <body className="min-h-full">
        {children}
        {/* Microsoft Clarity + Meta Pixel + automatic click tracking, on every page */}
        <Analytics />
      </body>
    </html>
  );
}
