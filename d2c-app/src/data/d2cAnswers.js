// D2C Launch Q&A library: general topics plus one topic per industry. Powers /d2c-answers and every /d2c-answers/<question> page.
// The answers are practical guidance for the D2C launch model. They avoid results that nobody can promise.
import model from './d2c-answers/model';
import fit from './d2c-answers/fit';
import store from './d2c-answers/store';
import ads from './d2c-answers/ads';
import ship from './d2c-answers/ship';
import pay from './d2c-answers/pay';
import brand from './d2c-answers/brand';
import launch from './d2c-answers/launch';
import grow from './d2c-answers/grow';
import own from './d2c-answers/own';
import industries from './seo/industries';

export const d2cTopicsData = [
  { id: 'pricing-model', title: 'Pricing and the pay-per-order model', blurb: 'Setup fee, per-order charge, ad budget and what you really pay.', items: model },
  { id: 'is-it-for-you', title: 'Is D2C right for you?', blurb: 'Manufacturers, marketplace sellers, products that work and who should not start.', items: fit },
  { id: 'shopify-store', title: 'Your Shopify store build', blurb: 'What we build, how long it takes and what you can control.', items: store },
  { id: 'meta-ads', title: 'Meta ads for a new brand', blurb: 'Budget, tracking, creatives, audiences and what to expect.', items: ads },
  { id: 'shipping-cod-returns', title: 'Shipping, COD and returns', blurb: 'Couriers, COD confirmation, RTO and return policy.', items: ship },
  { id: 'payments-gst', title: 'Payments, GST and compliance', blurb: 'Gateways, GST, licences, policies and records.', items: pay },
  { id: 'branding-content', title: 'Branding, photos and product pages', blurb: 'Names, logos, photos, descriptions, packaging and pricing.', items: brand },
  { id: 'first-90-days', title: 'Launch timeline and the first 90 days', blurb: 'Week by week, what we do and what you do.', items: launch },
  { id: 'growth-retention', title: 'Growth and repeat customers', blurb: 'Scaling ads, WhatsApp and email, bundles and retention.', items: grow },
  { id: 'ownership-trust', title: 'Ownership, risk and comparisons', blurb: 'You own everything. Risk, agencies, marketplaces and contacts.', items: own },
  // One topic per industry page; appended last so earlier slugs never change
  ...industries.map((i) => ({ id: `industry-${i.slug}`, title: i.name, blurb: i.description, items: i.faqs })),
];
