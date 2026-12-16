// Per-page metadata so every page gets its own title, description, canonical and share card.
export function pageMeta({ title, description, path, type = 'website' }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | scaloMATRIX`, description, url: path, type, images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title: `${title} | scaloMATRIX`, description, images: ['/opengraph-image'] },
  };
}
