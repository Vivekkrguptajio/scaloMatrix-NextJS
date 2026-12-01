"use client";
import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

const storesData = [
  {
    id: 'hellosunshine',
    name: 'Hello Sunshine',
    category: 'Ethnic Wear',
    url: 'https://hellosunshinecollections.com/',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto,w_1200/v1796158523/shopify-app/work/hellosunshine-home.jpg',
  },
  {
    id: 'gameforge',
    name: 'GameForge',
    category: 'Gaming PCs',
    url: 'https://gamingpc-rouge.vercel.app/',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto,w_1200/v1796158524/shopify-app/work/gameforge-home.png',
    canEmbed: true,
  },
  {
    id: 'drapescorner',
    name: 'Drapes Corner',
    category: 'Home Decor',
    url: 'https://www.drapescorner.com',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509485/shopify-app/photsWork/Drapes.webp',
    mobileImg: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509479/shopify-app/phoneView/Drapes_phone_view.webp',
  },
  {
    id: 'veeyuu',
    name: 'Veeyuu',
    category: 'Ethnic Wear',
    url: 'https://veeyuu.com',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/v1794639406/shopify-app/work/veeyuu-home.webp',
    mobileImg: 'https://res.cloudinary.com/dqtzchlqj/image/upload/v1794639408/shopify-app/work/veeyuu-mobile.webp',
  },
  {
    id: 'houseofnada',
    name: 'House of Nada',
    category: 'Fashion',
    url: 'https://www.houseofnada.com',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509488/shopify-app/photsWork/Nada.webp',
    mobileImg: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509482/shopify-app/phoneView/Nada%20_phone_view.webp',
  },
  {
    id: 'velmukha',
    name: 'Velmukha',
    category: 'Jewellery',
    url: 'https://www.velmukha.com/',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509490/shopify-app/photsWork/Velmukha.webp',
  },
  {
    id: 'nutraphyll',
    name: 'Nutraphyll',
    category: 'Wellness',
    url: 'https://www.nutraphyll.com',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509489/shopify-app/photsWork/Nutraphyll.webp',
    mobileImg: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509483/shopify-app/phoneView/Nutraphyll_phone_view.webp',
  },
  {
    id: 'wayora-natural',
    name: 'Wayora Natural',
    category: 'Food & Spices',
    url: 'https://www.wayoranatural.com',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/v1794639403/shopify-app/work/wayora-home.webp',
    mobileImg: 'https://res.cloudinary.com/dqtzchlqj/image/upload/v1794639405/shopify-app/work/wayora-mobile.webp',
  },
  {
    id: 'wayora-styleverse',
    name: 'Wayora Styleverse',
    category: 'Clothing',
    url: 'https://wayorastyleverse.com/en-in',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto,w_1200/v1796158525/shopify-app/work/wayorastyleverse-home.jpg',
  },
  {
    id: 'judex',
    name: 'Judex Fragrance',
    category: 'Fragrance',
    url: 'https://www.judex.in',
    img: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509486/shopify-app/photsWork/Judex.webp',
    mobileImg: 'https://res.cloudinary.com/dqtzchlqj/image/upload/q_auto,f_auto/v1787509480/shopify-app/phoneView/judex_phone_view.webp',
  },
];

const CATEGORIES = ['All', ...Array.from(new Set(storesData.map((s) => s.category)))];

const DEVICES = [
  { id: 'laptop', label: 'Laptop' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'mobile', label: 'Mobile' },
];

function DeviceIcon({ id }) {
  if (id === 'laptop') {
    return (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path strokeLinecap="round" d="M2 19h20" />
      </svg>
    );
  }
  if (id === 'tablet') {
    return (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <rect x="5" y="2.5" width="14" height="19" rx="2" />
        <circle cx="12" cy="18.5" r="0.7" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path strokeLinecap="round" d="M11 18.5h2" />
    </svg>
  );
}

const SCROLL_PX_PER_SEC = 160;

function DeviceFrame({ store, device }) {
  const src = device === 'mobile' && store.mobileImg ? store.mobileImg : store.img;
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const [scrollDur, setScrollDur] = useState(14);

  const updateDuration = useCallback(() => {
    const box = boxRef.current;
    const img = imgRef.current;
    if (!box || !img) return;
    const dist = Math.max(0, img.offsetHeight - box.offsetHeight);
    if (dist > 0) setScrollDur(Math.max(1.5, dist / SCROLL_PX_PER_SEC));
  }, []);

  useEffect(() => {
    if (imgRef.current?.complete) updateDuration();
    window.addEventListener('resize', updateDuration, { passive: true });
    return () => window.removeEventListener('resize', updateDuration);
  }, [src, updateDuration]);

  const imgStyle = { '--scroll-dur': `${scrollDur.toFixed(2)}s` };

  if (device === 'mobile') {
    return (
      <div className="w-full h-[300px] sm:h-[320px] flex items-center justify-center bg-[#f4f1ec] dark:bg-[#1d1a17] p-3 border-b border-line">
        <div ref={boxRef} className="card-scroll-well relative h-full aspect-[9/19] bg-paper border border-line rounded-[14px] overflow-hidden shadow-sm">
          <img
            ref={imgRef}
            src={src}
            alt={`${store.name} mobile view`}
            onLoad={updateDuration}
            style={imgStyle}
            className="w-full h-auto min-h-full block animate-card-scroll"
          />
        </div>
      </div>
    );
  }

  if (device === 'tablet') {
    return (
      <div className="w-full h-[300px] sm:h-[320px] flex items-center justify-center bg-[#f4f1ec] dark:bg-[#1d1a17] p-3 border-b border-line">
        <div ref={boxRef} className="card-scroll-well relative h-full w-full max-w-[330px] aspect-[4/3] bg-paper border border-line rounded-[8px] overflow-hidden shadow-sm">
          <img
            ref={imgRef}
            src={src}
            alt={`${store.name} tablet view`}
            onLoad={updateDuration}
            style={imgStyle}
            className="w-full h-auto min-h-full block animate-card-scroll"
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={boxRef} className="card-scroll-well relative w-full h-[260px] sm:h-[280px] overflow-hidden bg-paper border-b border-line">
      <img
        ref={imgRef}
        src={src}
        alt={`${store.name} homepage preview`}
        onLoad={updateDuration}
        style={imgStyle}
        className="w-full h-auto min-h-full block animate-card-scroll"
      />
    </div>
  );
}

export default function StoresShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [device, setDevice] = useState('laptop');
  const [viewMode, setViewMode] = useState('screenshot');
  const [previewStore, setPreviewStore] = useState(null);

  const openPreview = (store) => {
    setPreviewStore(store);
    setDevice('laptop');
    setViewMode(store.canEmbed ? 'live' : 'screenshot');
  };

  const filtered = activeCategory === 'All'
    ? storesData
    : storesData.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (!previewStore) return;
    const onKey = (e) => { if (e.key === 'Escape') setPreviewStore(null); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [previewStore]);

  return (
    <div>
      {/* Controls Bar: Category Filter */}
      <div className="pb-6 border-b border-line">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter stores by category">
          {CATEGORIES.map((cat) => {
            const count = cat === 'All' ? storesData.length : storesData.filter((s) => s.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                  active
                    ? 'bg-brand text-white border-brand'
                    : 'bg-paper text-ink border-line hover:border-ink'
                }`}
              >
                {cat} <span className={active ? 'text-white/80' : 'text-muted'}>({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stores Grid */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((store) => (
          <article
            key={store.id}
            className="group bg-paper border border-line hover:border-ink transition-colors flex flex-col"
          >
            <button
              type="button"
              onClick={() => openPreview(store)}
              className="text-left w-full cursor-pointer"
              aria-label={`Preview ${store.name}`}
            >
              <DeviceFrame store={store} device="laptop" />
            </button>

            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="h-card text-lg text-ink truncate">{store.name}</h2>
                <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted mt-1">{store.category}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openPreview(store)}
                  className="px-3 py-1.5 border border-line font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink hover:border-ink transition-colors"
                >
                  Preview
                </button>
                <a
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-brand text-white font-mono text-[10.5px] uppercase tracking-[0.1em] hover:bg-ink transition-colors"
                >
                  Live ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full Device Preview Modal — portaled to body so it covers Navbar and page margins completely */}
      {previewStore && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-[#0E0D0C]/95 backdrop-blur-md flex flex-col p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewStore.name} device preview`}
        >
          {/* Modal Top Bar */}
          <div className="w-full max-w-[1440px] mx-auto bg-paper border border-line px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-display font-bold text-base sm:text-lg text-ink truncate">{previewStore.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 bg-cream border border-line text-muted">
                {previewStore.category}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {previewStore.canEmbed && (
                <div className="inline-flex border border-line bg-cream" role="group" aria-label="Preview source">
                  <button
                    type="button"
                    onClick={() => setViewMode('live')}
                    className={`px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                      viewMode === 'live' ? 'bg-brand text-white' : 'text-ink hover:text-brand'
                    }`}
                  >
                    Live Site
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('screenshot')}
                    className={`px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                      viewMode === 'screenshot' ? 'bg-brand text-white' : 'text-ink hover:text-brand'
                    }`}
                  >
                    Scroll View
                  </button>
                </div>
              )}

              {/* Corner Device Size Switcher: Laptop / Tablet / Mobile */}
              <div className="inline-flex border border-line bg-cream" role="group" aria-label="Switch preview device">
                {DEVICES.map((d) => {
                  const active = device === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDevice(d.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                        active ? 'bg-ink text-paper' : 'text-ink hover:text-brand'
                      }`}
                    >
                      <DeviceIcon id={d.id} />
                      <span className="hidden sm:inline">{d.label}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={previewStore.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-brand text-white font-mono text-[10.5px] uppercase tracking-[0.1em] hover:bg-ink transition-colors"
              >
                Visit Live ↗
              </a>

              <button
                type="button"
                onClick={() => setPreviewStore(null)}
                aria-label="Close preview"
                className="w-9 h-9 border border-line flex items-center justify-center text-ink hover:border-ink font-mono text-sm"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Resizable Scrollable Device Window */}
          <div className="w-full max-w-[1440px] mx-auto flex-1 min-h-0 flex items-center justify-center pt-3 overflow-hidden">
            <div
              className={`h-full bg-paper border border-line shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
                device === 'mobile'
                  ? 'w-[390px] max-w-full rounded-[16px]'
                  : device === 'tablet'
                    ? 'w-[768px] max-w-full rounded-[10px]'
                    : 'w-full rounded-none'
              }`}
            >
              {previewStore.canEmbed && viewMode === 'live' ? (
                <iframe
                  key={`${previewStore.id}-live`}
                  src={previewStore.url}
                  title={`${previewStore.name} live preview`}
                  className="w-full h-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              ) : (
                <div className="flex-1 overflow-y-auto bg-paper" data-lenis-prevent>
                  <img
                    src={device === 'mobile' && previewStore.mobileImg ? previewStore.mobileImg : previewStore.img}
                    alt={`${previewStore.name} ${device} preview`}
                    className="w-full h-auto block"
                  />
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
