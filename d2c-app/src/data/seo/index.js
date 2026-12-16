import services from './services';
import industries from './industries';
import guides from './guides';
import { pricing, about, work, contact } from './pages';

export const CONTENT_UPDATED = '2026-12-16';

export { services, industries, guides, pricing, about, work, contact };

// Each collection has a hub page at `path` and one page per item under it.
export const collections = {
  services: {
    path: '/services', name: 'Services', items: services,
    title: 'D2C Launch Services',
    h1: 'What we build and run for your brand',
    description: 'Shopify store build, Meta ads, shipping and COD, payments, WhatsApp follow-ups and growth support for new D2C brands.',
  },
  industries: {
    path: '/industries', name: 'Industries', items: industries,
    title: 'D2C Launch by Product Category',
    h1: 'D2C guidance for your kind of product',
    description: 'What selling direct involves for clothing, food, beauty, decor, jewellery, wellness, fragrance, bags, footwear and toys.',
  },
  guides: {
    path: '/guides', name: 'Guides', items: guides,
    title: 'D2C Guides for Indian Manufacturers',
    h1: 'Practical guides before you launch',
    description: 'Guides on starting a D2C brand in India: unit economics, COD returns, ad budget, product photos, paperwork and the first 90 days.',
  },
};

export const singlePages = [pricing, about, work, contact];
