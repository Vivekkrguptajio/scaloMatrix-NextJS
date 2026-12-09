'use client';
import { useEffect, useRef } from 'react';
import { trackMetaEvent } from '../Analytics';

const CALENDLY_URL = 'https://calendly.com/scalomatrix/30min?hide_gdpr_banner=1&primary_color=fd5800';
const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

// Calendar booking block for the D2C page. Same Calendly link as the main site; the script loads only
// when the block is near the screen, and a booking fires the Meta Pixel "Schedule" event.
export default function BookCall() {
  const ref = useRef(null);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== 'https://calendly.com') return;
      if (e.data?.event === 'calendly.event_scheduled') {
        trackMetaEvent('Schedule', { content_name: 'D2C Launch: Free 30-min Call' });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const init = () => {
      if (!window.Calendly?.initInlineWidget) return;
      el.innerHTML = '';
      window.Calendly.initInlineWidget({ url: CALENDLY_URL, parentElement: el, resize: true });
    };
    const load = () => {
      if (window.Calendly?.initInlineWidget) { init(); return; }
      let script = document.querySelector(`script[src="${CALENDLY_SCRIPT}"]`);
      if (!script) {
        script = document.createElement('script');
        script.src = CALENDLY_SCRIPT;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener('load', init, { once: true });
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { io.disconnect(); load(); }
    }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="book-call" aria-labelledby="book-call-title" className="relative w-full py-16 md:py-24 bg-cream font-sans border-b border-line scroll-mt-28">
      <span className="eyebrow">Book a call</span>
      <div className="container-x">
        <div className="mb-10 md:mb-12 flex flex-col lg:flex-row w-full justify-between items-start lg:items-end gap-6">
          <div className="lg:w-[58%]">
            <h2 id="book-call-title" className="h-display h-section">
              Book your <span className="accent">free</span> 30-min call.
            </h2>
          </div>
          <p className="lead lg:w-[34%] lg:text-right">
            Pick a time slot on the calendar. We will walk through your products and your exact setup fee. Zero sales pitch.
          </p>
        </div>
        <div className="w-full bg-paper border border-line overflow-hidden">
          <div ref={ref} className="w-full flex items-center justify-center" style={{ minWidth: '320px', height: '680px', minHeight: '680px' }}>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-[15px] text-ink border-b border-line hover:border-ink pb-0.5">
              Loading calendar… or open the booking page →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
