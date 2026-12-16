/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  // Dev only: let phones / other devices on your Wi-Fi open the dev server by its network IP
  // (otherwise Next.js 16 blocks the dev assets & hot-reload from that origin and the page breaks).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.16.*.*'],
  images: {
    loader: 'custom',
    loaderFile: './src/utils/cloudinaryLoader.js',
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384, 480],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    const main = 'https://www.scalomatrix.com';
    // Old links to pages that only exist on the main site
    const mainPages = ['/stores', '/blog', '/answers', '/legal'];
    return [
      { source: '/d2c-brand-launch', destination: '/', permanent: true },
      { source: '/d2c-terms', destination: '/terms', permanent: true },
      { source: '/d2c-answers/why-is-there-a-different-charge-above-rs-1-300', destination: '/d2c-answers/which-plans-have-a-per-order-fee', permanent: true },
      { source: '/refund-policy', destination: '/refund-cancellation', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/d2c-privacy-policy', destination: '/privacy-policy', permanent: true },
      { source: '/d2c-answers/why-is-the-minimum-3-months', destination: '/d2c-answers/how-long-should-i-give-a-new-brand', permanent: true },
      { source: '/d2c-answers/what-happens-after-the-3-months', destination: '/d2c-answers/what-happens-after-i-stop-working-with-you', permanent: true },
      { source: '/d2c-answers/can-i-cancel-before-3-months', destination: '/d2c-answers/how-do-i-cancel', permanent: true },
      { source: '/d2c-answers/why-is-there-a-3-month-minimum', destination: '/d2c-answers/why-should-i-give-a-launch-three-months', permanent: true },
      { source: '/d2c-answers/what-if-i-want-to-leave-after-three-months', destination: '/d2c-answers/what-if-i-want-to-leave', permanent: true },
      ...mainPages.flatMap((p) => [
        { source: p, destination: main + p, permanent: false },
        { source: p + '/:path*', destination: main + p + '/:path*', permanent: false },
      ]),
    ];
  },
  async rewrites() {
    return [
      {
        source: '/icon-48.png',
        destination: 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_48,h_48,c_fit,f_png/v1796189829/shopify-app/brand/scalomatrix-icon.png',
      },
      {
        source: '/icon-96.png',
        destination: 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_96,h_96,c_fit,f_png/v1796189829/shopify-app/brand/scalomatrix-icon.png',
      },
      {
        source: '/icon-192.png',
        destination: 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_192,h_192,c_fit,f_png/v1796189829/shopify-app/brand/scalomatrix-icon.png',
      },
      {
        source: '/icon.png',
        destination: 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_512,h_512,c_fit,f_png/v1796189829/shopify-app/brand/scalomatrix-icon.png',
      },
      {
        source: '/apple-icon.png',
        destination: 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_180,h_180,c_fit,b_rgb:ffffff,f_png/v1796189829/shopify-app/brand/scalomatrix-icon.png',
      },
      {
        source: '/favicon.ico',
        destination: 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_48,h_48,c_fit,f_ico/v1796189829/shopify-app/brand/scalomatrix-icon.png',
      },
    ];
  },
  async headers() {
    return [
      {
        // Safe security headers. A full Content-Security-Policy is left out on purpose: the site uses
        // inline scripts plus Calendly, Cloudinary and Fontshare, so a CSP needs testing before it ships.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
