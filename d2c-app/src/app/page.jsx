import dynamic from 'next/dynamic';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import SmoothScroll from '../components/SmoothScroll';
import Loader from '../components/Loader';
import ScrollToTop from '../components/ScrollToTop';
import WhatsAppButton from '../components/WhatsAppButton';
import StickyAudit from '../components/StickyAudit';
import ScrollReveal, { ScrollProgressBar } from '../components/ScrollReveal';
import Hero from '../components/d2c/Hero';
import TrustBar from '../components/d2c/TrustBar';
import BenefitsStrip from '../components/d2c/BenefitsStrip';
import BrandLaunchBill from '../components/d2c/BrandLaunchBill';
import LaunchRiskSection from '../components/d2c/LaunchRiskSection';
import OurModel from '../components/d2c/OurModel';
import D2CJsonLd from '../components/d2c/D2CJsonLd';
import Link from 'next/link';
import { D2C_LEGAL_LINKS } from '../utils/d2cLegal';
import { allD2CAnswers } from '../utils/d2cAnswers';
import { collections } from '../data/seo';
import BookCall from '../components/d2c/BookCall';

const IsThisForYou = dynamic(() => import('../components/d2c/IsThisForYou'));
const WhatsIncludedTabs = dynamic(() => import('../components/d2c/WhatsIncludedTabs'));
const HappyClients = dynamic(() => import('../components/HappyClients'));
const CaseStudiesGrid = dynamic(() => import('../components/CaseStudiesGrid'));
const FirstNinetyDays = dynamic(() => import('../components/d2c/FirstNinetyDays'));
const FounderSection = dynamic(() => import('../components/d2c/FounderSection'));
const Faq = dynamic(() => import('../components/d2c/Faq'));
const ContactUs = dynamic(() => import('../components/d2c/ContactUs'));

const TITLE = 'D2C Brand Building for Manufacturers: Store, Ads & Growth';
const DESCRIPTION =
  'Done-for-you D2C brand building for manufacturers and sellers. We build your Shopify store, run Meta ads, and set up shipping & payments. Pay once to start; earn only when you sell.';

export const metadata = {
  title: { absolute: `${TITLE} | scaloMATRIX` },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  keywords: ['D2C brand building India','Shopify store setup for manufacturers','done for you D2C','Meta ads agency for manufacturers','Amazon seller to D2C brand','scaloMATRIX'],
  openGraph: { images: ['/opengraph-image'], title: `${TITLE} | scaloMATRIX`, description: DESCRIPTION, url: '/', type: 'website' },
  twitter: { card: 'summary_large_image', title: `${TITLE} | scaloMATRIX`, description: DESCRIPTION },
};

export default function D2CBrandLaunchPage() {
  return (
    <SmoothScroll>
      <D2CJsonLd />
      <Loader />
      <div className="relative min-h-screen bg-[#0a0a0a] font-sans overflow-x-clip">
        <ScrollProgressBar />
        <ScrollToTop />
        <WhatsAppButton />
        <StickyAudit />
        <Navbar />

        <main className="page-frame main-curve d2c-curve relative z-20 bg-cream shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Same order as the home page: Hero > highlight cards > partners > proof > calculator-style
              costs > approach > who it is for > book a call > contact form > FAQ > footer */}
          <Hero />
          <BenefitsStrip />
          <ScrollReveal><TrustBar /></ScrollReveal>
          <ScrollReveal variant="scaleUp"><HappyClients /></ScrollReveal>
          <ScrollReveal variant="scaleUp"><CaseStudiesGrid /></ScrollReveal>
          <ScrollReveal><BrandLaunchBill /></ScrollReveal>
          <ScrollReveal variant="blur"><LaunchRiskSection /></ScrollReveal>
          <ScrollReveal variant="blur"><OurModel /></ScrollReveal>
          <ScrollReveal><WhatsIncludedTabs /></ScrollReveal>
          <ScrollReveal><FirstNinetyDays /></ScrollReveal>
          <ScrollReveal><IsThisForYou /></ScrollReveal>
          <ScrollReveal variant="scaleUp"><FounderSection /></ScrollReveal>
          <ScrollReveal variant="scaleUp"><div id="services"><BookCall /></div></ScrollReveal>
          <ContactUs />
          <Faq />
          <section aria-label="Explore D2C guidance" className="w-full py-12 md:py-16 bg-paper border-b border-line">
            <div className="container-x grid md:grid-cols-3 gap-8">
              {Object.values(collections).map((c) => (
                <div key={c.path}>
                  <h2 className="h-display text-[20px] text-ink mb-3"><Link href={c.path} className="hover:text-brand">{c.name} →</Link></h2>
                  <ul className="border-t border-line">
                    {c.items.map((p) => (
                      <li key={p.slug} className="border-b border-line">
                        <Link href={`${c.path}/${p.slug}`} className="block py-2.5 text-[15px] text-ink hover:text-[#D93A1E] transition-colors">{p.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section aria-labelledby="d2c-answers-title" className="w-full py-12 md:py-16 bg-cream border-b border-line">
            <div className="container-x flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <h2 id="d2c-answers-title" className="h-display text-[22px] md:text-[28px] leading-[1.2] text-ink">Still have questions? Browse {allD2CAnswers.length} D2C launch answers.</h2>
                <p className="lead mt-2 max-w-[640px]">Pricing, Shopify, Meta ads, COD and shipping, GST, branding and your first 90 days, each answered on its own page.</p>
              </div>
              <Link href="/d2c-answers" className="btn-primary shrink-0">Read all answers <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        </main>

        <Contact reveal={true} legalLinks={D2C_LEGAL_LINKS} />
      </div>
    </SmoothScroll>
  );
}
