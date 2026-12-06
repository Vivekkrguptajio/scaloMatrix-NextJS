export const blogPosts = [
  {
    slug: 'shopify-pdp-above-the-fold-cro-checklist',
    title: 'Shopify Product Page Above-the-Fold CRO Checklist for D2C Brands',
    description: 'Practical above-the-fold layout principles for Shopify PDPs: clear value proposition, thumb-friendly variant selection, trust cues, and fast LCP media.',
    category: 'Shopify CRO',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Make the first screen answer what the product does and who it is for',
        body: 'Paid social traffic typically decides whether to keep scrolling within the first few seconds. Keep the gallery crisp, avoid stacking oversized announcement bars above navigation, and place price, review summary, and key benefit bullets directly beside or below the primary gallery.',
      },
      {
        heading: 'Reduce variant friction on mobile viewports',
        body: 'Default to an in-stock variant with visual swatches instead of generic dropdown menus. Clear size or shade labels reduce mis-taps and prevent users from abandoning the cart funnel before reaching checkout.',
      },
      {
        heading: 'Protect Largest Contentful Paint (LCP) while adding proof',
        body: 'Preload only the primary product hero image, serve WebP/AVIF formats via CDN, and defer heavy third-party review scripts or chat widgets until after initial paint so conversion gains are never offset by slow mobile load times.',
      },
    ],
  },
  {
    slug: 'reducing-cod-rto-friction-indian-shopify-stores',
    title: 'Structuring Checkout & Trust Signals for Indian D2C Shopify Stores',
    description: 'How clearer delivery timelines, prepaid incentives, and transparent return policies reduce cart drop-offs on mobile Shopify storefronts in India.',
    category: 'D2C Growth',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    readTime: '3 min read',
    sections: [
      {
        heading: 'State dispatch and delivery estimates before checkout',
        body: 'Shoppers abandon carts late in the funnel when shipping cost or delivery windows remain unclear until the payment screen. A concise pincode or dispatch timeline line above the Add to Cart CTA removes uncertainty early.',
      },
      {
        heading: 'Frame prepaid benefits clearly inside the slide-out cart',
        body: 'Highlighting instant UPI or card checkout reliability alongside COD availability helps balance conversion rate with lower return-to-origin (RTO) risk without cluttering product pages.',
      },
    ],
  },
];

export function findPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
