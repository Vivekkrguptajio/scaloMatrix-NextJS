import { clients } from '../d2c/work';

// Single pages rendered by the same template as services and guides. Fee wording follows /terms.
export const pricing = {
  slug: 'pricing', name: 'Pricing',
  title: 'D2C Launch Pricing: Silver, Gold, Platinum',
  h1: 'What a D2C launch costs',
  description: 'One-time setup fee plus, on Gold and Platinum, ₹40 per shipped order. Silver has no per-order fee. No retainer or marketing fee. GST extra.',
  intro: 'There is no monthly retainer and no marketing fee. You pay a setup fee for your plan, and on two plans a flat fee for each shipped order.',
  sections: [
    { h: 'Plans', p: 'What each plan includes is written in your proposal.', list: ['Silver: setup fee. No per-order fee.', 'Gold: setup fee plus ₹40 for every shipped order.', 'Platinum: setup fee plus ₹40 for every shipped order.'] },
    { h: 'GST and invoices', p: 'All fees are exclusive of GST, currently 18%. Per-order fees are invoiced on the 1st of each month for the previous month and are due within 7 days. Orders cancelled before shipping are not charged; shipped orders are, including ones later returned.' },
    { h: 'Paid directly to others', p: 'These are not part of our fee.', list: ['Meta or Google ad budget', 'Shopify plan, domain and apps', 'Payment gateway charges', 'Courier charges'] },
    { h: 'Setup fee', p: 'It depends on your plan and catalogue. We confirm the amount on WhatsApp and state it in your invoice before work starts. The full conditions are in our Terms of Service.' },
  ],
  faqs: [
    ['Is there a monthly fee to scaloMATRIX?', 'No monthly retainer and no marketing fee. Gold and Platinum plans pay per shipped order.'],
    ['Is GST included?', 'No. GST at the rate in force is added to every fee.'],
    ['Which plan has no per-order fee?', 'Silver.'],
    ['Can fees change?', 'For work not yet invoiced we give at least 30 days’ notice. A fee already on your invoice does not change.'],
  ],
  links: [['/terms', 'Read the Terms of Service']],
};

export const about = {
  slug: 'about', name: 'About',
  title: 'About D2C scaloMATRIX',
  h1: 'An outsourced D2C team for manufacturers and sellers',
  description: 'D2C scaloMATRIX is run by Kraffic Enterprises, Patel Nagar, Delhi. We build Shopify stores, set up payments and shipping and run Meta ads.',
  intro: 'D2C scaloMATRIX is an outsourced D2C team run by Kraffic Enterprises. We help people who make or already sell products build a brand of their own online.',
  sections: [
    { h: 'What we do', p: 'Shopify store, payments, shipping, Meta ads and day-to-day operations support.' },
    { h: 'How we work', p: 'Your store, domain, customer list and ad accounts stay in your name. We do not promise sales or ad results.' },
    { h: 'Business details', p: 'For verification and formal notices.', list: ['Kraffic Enterprises, a proprietorship', 'GSTIN: 20GHGPD8892E1ZC', 'Patel Nagar, Delhi 110008', 'Phone: +91 92177 28977', 'Email: scalomatrix@gmail.com'] },
    { h: 'Grievances', p: 'Grievance Officer: Adv Sumit Kaushik, Monday to Saturday, 9:00 to 18:00, at the phone and email above.' },
  ],
};

export const work = {
  slug: 'work', name: 'Work',
  title: 'D2C and Shopify Stores We Have Worked On',
  h1: 'Stores we have worked on',
  description: 'Live online stores from fashion, food, wellness, fragrance, jewellery and home categories that scaloMATRIX has worked on.',
  intro: 'These are live stores you can open and check. Figures shown are reported for that store and are not a promise of what another business will achieve.',
  sections: clients.map((c) => ({
    h: c.name,
    p: [c.category, c.revenue && `revenue ${c.revenue}`, c.aov && `average order value ${c.aov}`].filter(Boolean).join(' · '),
    link: c.url && [c.url, `Visit ${c.name}`],
  })),
};

export const contact = {
  slug: 'contact', name: 'Contact',
  title: 'Contact D2C scaloMATRIX',
  h1: 'Talk to us about your brand',
  description: 'Call or WhatsApp +91 92177 28977, or email scalomatrix@gmail.com, to discuss your D2C launch. Free 30-minute call.',
  intro: 'Tell us what you make or sell. The first 30-minute call is free.',
  sections: [
    { h: 'Phone and WhatsApp', p: '+91 92177 28977', link: ['https://wa.me/919217728977', 'Message us on WhatsApp'] },
    { h: 'Email', p: 'scalomatrix@gmail.com', link: ['mailto:scalomatrix@gmail.com', 'Write an email'] },
    { h: 'Office', p: 'Kraffic Enterprises, Patel Nagar, Delhi 110008' },
    { h: 'What to keep ready', p: 'These make the call useful.', list: ['Product list and rough prices', 'Whether you have GST and category licences', 'Where you sell today', 'Ad budget you are comfortable testing with'] },
  ],
  links: [['/#book-call', 'Book a call']],
};
