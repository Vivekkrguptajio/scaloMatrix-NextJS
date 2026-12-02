"use client";
import { useState } from 'react';
import Image from 'next/image';

const guests = [
  {
    name: 'Hello Sunshine',
    category: 'Ethnic Wear',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1796158528/shopify-app/logo/hellosunshine.png',
    url: 'https://hellosunshinecollections.com/',
  },
  {
    name: 'GameForge',
    category: 'Gaming PCs',
    url: 'https://gamingpc-rouge.vercel.app/',
  },
  {
    name: 'Drapes Corner',
    category: 'Home Decor',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509469/shopify-app/logo/drapes.png',
    url: 'https://www.drapescorner.com',
  },
  {
    name: 'Veeyuu',
    category: 'Ethnic Wear',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1796158528/shopify-app/logo/veeyuu.png',
    url: 'https://veeyuu.com',
  },
  {
    name: 'Spot Hippo',
    category: 'Wellness',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1796190973/shopify-app/logo/spothippo.png',
    url: 'https://spothippo.com/',
  },
  {
    name: 'Simon Raks',
    category: 'Coffee & Beverage',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1796191218/shopify-app/logo/simonraks.png',
    url: 'https://www.simonraks.com/',
  },
  {
    name: 'House of Nada',
    category: 'Fashion',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509471/shopify-app/logo/Nada.png',
    url: 'https://www.houseofnada.com',
  },
  {
    name: 'Velmukha',
    category: 'Jewellery',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509473/shopify-app/logo/velmukha.png',
    url: 'https://www.velmukha.com/',
  },
  {
    name: 'Nutraphyll',
    category: 'Wellness',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509472/shopify-app/logo/Nutraphyll.png',
    url: 'https://www.nutraphyll.com',
  },
  {
    name: 'Wayora Natural',
    category: 'Food & Spices',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509474/shopify-app/logo/Wayora.png',
    url: 'https://www.wayoranatural.com',
  },
  {
    name: 'Wayora Styleverse',
    category: 'Clothing',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509474/shopify-app/logo/Wayora.png',
    url: 'https://wayorastyleverse.com/en-in',
  },
  {
    name: 'Judex',
    category: 'Fragrance',
    logo: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509470/shopify-app/logo/Judex.png',
    url: 'https://www.judex.in',
  },
];

function GuestCell({ brand, className = '' }) {
  return (
    <li
      className={`group relative aspect-[16/10] bg-white overflow-hidden ${className}`}
    >
      <a
        href={brand.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${brand.name} — ${brand.category}`}
        className="flex h-full w-full flex-col items-center justify-between px-3.5 py-2.5 sm:px-4 sm:py-3 text-center transition-colors duration-300"
      >
        <span
          aria-hidden="true"
          className="self-end font-mono text-[10px] leading-none opacity-0 transition-opacity duration-200 group-hover:opacity-100 text-[#141210]/60"
        >
          ↗
        </span>

        <span className="flex w-full flex-1 min-h-0 items-center justify-center px-1">
          {brand.logo ? (
            <Image
              src={brand.logo}
              alt={`${brand.name} logo`}
              width={240}
              height={120}
              className="h-auto w-auto max-h-[72%] max-w-[80%] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <span className="font-display font-extrabold text-sm sm:text-base tracking-tight leading-tight text-[#141210] transition-transform duration-300 group-hover:scale-105">
              {brand.name.toUpperCase()}
            </span>
          )}
        </span>

        <span className="font-mono text-[9px] sm:text-[9.5px] tracking-[0.12em] uppercase whitespace-nowrap text-[#5C564E]">
          {brand.category}
        </span>
      </a>
    </li>
  );
}

// On phones/tablets only the first few brands show; "Show all" reveals the rest.
// The extra cards are hidden with CSS, so all brands stay in the page HTML for search engines.
const INITIAL_VISIBLE = 6;

export default function GuestList() {
  const [showAll, setShowAll] = useState(false);
  const topRow = guests.slice(0, 7);
  const bottomRow = guests.slice(7);

  return (
    <section id="guestlist" className="relative bg-cream py-16 md:py-20 font-sans">
      {/* Orange tab pinned to the section's top-left corner, matching Partners */}
      <span className="eyebrow">GuestList</span>

      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <h2 className="h-display h-section !text-[clamp(1.4rem,2.3vw,33px)] max-w-[480px]">
            D2C brands on our{' '}
            <span className="accent">GuestList.</span>
          </h2>
          <p className="lead max-w-[360px]">
            Founder-led stores we&apos;ve designed, built, and scaled across India.
          </p>
        </div>

        {/* Mobile & Tablet: rectangular cards joined in a 2-col / 3-col hairline grid; first 6, then "Show all" */}
        <ul id="guestlist-grid" className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-px bg-line border border-line">
          {guests.map((brand, i) => (
            <GuestCell key={brand.name} brand={brand} className={!showAll && i >= INITIAL_VISIBLE ? 'hidden' : ''} />
          ))}
        </ul>
        {guests.length > INITIAL_VISIBLE && (
          <div className="lg:hidden mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              aria-controls="guestlist-grid"
              className="btn-ghost"
            >
              {showAll ? 'Show less' : `Show all ${guests.length} brands`}
            </button>
          </div>
        )}

        {/* Desktop: 7 joined rectangles on top, 3 joined rectangles centered below */}
        <div className="hidden lg:block @container w-full">
          <ul className="grid grid-cols-7 gap-px bg-line border border-line">
            {topRow.map((brand) => (
              <GuestCell key={brand.name} brand={brand} />
            ))}
          </ul>

          {bottomRow.length > 0 && (
            <ul className="mx-auto -mt-px flex w-fit gap-px bg-line border border-line">
              {bottomRow.map((brand) => (
                <GuestCell
                  key={brand.name}
                  brand={brand}
                  className="w-[calc((100cqw-8px)/7)] shrink-0"
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
