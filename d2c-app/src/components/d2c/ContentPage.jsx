import Link from 'next/link';
import SeoShell, { H1, H2, Lead, LinkList, Cta } from './SeoShell';
import { SITE_URL } from '../../utils/site';
import { CONTENT_UPDATED } from '../../data/seo';

// One renderer for every content page, driven by data/seo.
// faqSchema is false where the same questions already have their own pages (industry pages),
// so FAQ markup is not repeated across two URLs.
export default function ContentPage({ page, path, trail, eyebrow, schemaType = 'WebPage', faqSchema = true, faqLinks, related = [], relatedTitle = 'Read next' }) {
  const url = `${SITE_URL}${path}`;
  const base = {
    '@type': schemaType,
    '@id': `${url}#main`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.lead-answer'] },
  };
  let main = { ...base, isPartOf: { '@id': `${SITE_URL}/#website` } };
  if (schemaType === 'Service') main = { ...base, serviceType: page.name, provider: { '@id': `${SITE_URL}/#org` }, areaServed: { '@type': 'Country', name: 'India' } };
  if (schemaType === 'Article') main = { ...base, headline: page.title, mainEntityOfPage: url, datePublished: CONTENT_UPDATED, dateModified: CONTENT_UPDATED, author: { '@id': `${SITE_URL}/#org` }, publisher: { '@id': `${SITE_URL}/#org` } };
  const schema = [main];
  if (faqSchema && page.faqs?.length) {
    schema.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }

  return (
    <SeoShell eyebrow={eyebrow} trail={trail} schema={schema}>
      <article>
        <H1>{page.h1}</H1>
        <Lead>{page.intro}</Lead>

        <div className="mt-10 max-w-[860px] flex flex-col gap-9">
          {page.sections.map((s) => (
            <section key={s.h}>
              <H2>{s.h}</H2>
              {s.p && <p className="faq-answer text-[16px] md:text-[17px] leading-[1.7]">{s.p}</p>}
              {s.list && (
                <ul className="faq-answer list-disc pl-5 mt-3 space-y-2 text-[16px] leading-[1.65]">
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.link && (
                <a href={s.link[0]} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-[15px] text-ink border-b border-line hover:border-ink pb-0.5">{s.link[1]} →</a>
              )}
            </section>
          ))}
        </div>

        {page.faqs?.length > 0 && (
          <div className="mt-14 max-w-[860px]">
            <H2>Common questions</H2>
            <div className="border-t border-line">
              {page.faqs.map(([q, a], i) => (
                <div key={q} className="border-b border-line py-5">
                  <h3 className="text-[17px] font-medium text-ink">
                    {faqLinks ? <Link href={faqLinks[i]} className="hover:text-[#D93A1E] transition-colors">{q}</Link> : q}
                  </h3>
                  <p className="faq-answer mt-2 text-[15px] md:text-[16px] leading-[1.7]">{a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.links?.map(([href, label]) => (
          <p key={href} className="mt-6"><Link href={href} className="text-[15px] font-medium text-ink border-b border-ink pb-0.5">{label} →</Link></p>
        ))}

        <Cta />
        {related.length > 0 && <LinkList title={relatedTitle} links={related} />}
      </article>
    </SeoShell>
  );
}
