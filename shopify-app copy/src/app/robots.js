import { SITE_URL } from '../utils/site';

export default function robots() {
  const aiAndSearchAgents = [
    '*',
    'Googlebot',
    'Google-Extended',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'ClaudeBot',
    'Claude-SearchBot',
    'Applebot-Extended',
    'bingbot',
  ];

  return {
    rules: aiAndSearchAgents.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: ['/api/'],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
