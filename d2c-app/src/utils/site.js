// Canonical origin of the D2C site.
// Override with NEXT_PUBLIC_SITE_URL if the domain ever changes.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://d2c.scalomatrix.com').replace(/\/$/, '');
