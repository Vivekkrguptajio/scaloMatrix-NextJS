'use client';
import { useEffect } from 'react';

// Microsoft Clarity + Meta Pixel, with automatic click tracking for every link, button and clickable card.
// New buttons are picked up on their own; nothing has to be tagged by hand.
const CLARITY_ID = 'zmvsru4w63';
const META_PIXEL_ID = '1579529926801442';
// Only the real site reports, so local and preview visits never pollute the data
const LIVE_HOST = /(^|\.)scalomatrix\.com$/;

const CHECKOUT_WORDS = /\b(buy|order|pay|purchase)\b/i;
const LEAD_WORDS = /\b(sign[\s-]?up|submit|contact|get started|book)\b/i;
// Keywords only count on short, button-like labels, so an FAQ question or a long article title
// containing "pay" or "order" is not mistaken for buying intent
const MAX_ACTION_LABEL = 40;

const CLICKABLE = 'a, button, summary, [role="button"], input[type="button"], input[type="submit"], [data-track]';

function findClickable(target) {
  if (!(target instanceof Element)) return null;
  const direct = target.closest(CLICKABLE);
  if (direct) return direct;
  if (target.closest('input, select, textarea, label')) return null;
  // Clickable cards are often plain <div>s: take the outermost element that shows a pointer cursor
  let card = null;
  for (let el = target; el && el !== document.body; el = el.parentElement) {
    if (getComputedStyle(el).cursor !== 'pointer') break;
    card = el;
  }
  return card;
}

// Reads only the site's own labels, never anything a visitor typed into a field
function labelOf(el) {
  const text =
    el.getAttribute('data-track') ||
    el.getAttribute('aria-label') ||
    (el.matches('input') ? el.value : el.innerText) ||
    el.getAttribute('title') ||
    el.querySelector('img[alt]')?.alt ||
    '';
  return text.replace(/\s+/g, ' ').trim().slice(0, 100) || 'unlabelled';
}

function trackClick(event) {
  const el = findClickable(event.target);
  if (!el) return;
  const buttonText = labelOf(el);
  const data = { button_text: buttonText, page_url: window.location.pathname };
  const isAction = buttonText.length <= MAX_ACTION_LABEL;

  // A click on "Buy" is intent, not a paid order, so it is InitiateCheckout. Send Purchase only
  // from a payment success page, otherwise Meta optimises ads on sales that never happened.
  if (isAction && CHECKOUT_WORDS.test(buttonText)) window.fbq('track', 'InitiateCheckout', data);
  else if (isAction && LEAD_WORDS.test(buttonText)) window.fbq('track', 'Lead', data);
  else window.fbq('trackCustom', 'AutoButtonClick', data);
}

function loadScript(src) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

// Sets up both queues at once (so early clicks are kept) and downloads the vendor files
// only after the page has loaded, to protect page speed
function startVendors() {
  if (window.__trackingStarted) return;
  window.__trackingStarted = true;

  const fbq = function () {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
    else fbq.queue.push(arguments);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = window._fbq = fbq;
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView'); // later page changes are picked up by the pixel itself

  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };

  const download = () => {
    const run = () => {
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
      loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
    };
    if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 3000 });
    else setTimeout(run, 1500);
  };
  if (document.readyState === 'complete') download();
  else window.addEventListener('load', download, { once: true });
}

export default function Analytics() {
  useEffect(() => {
    if (!LIVE_HOST.test(window.location.hostname)) return undefined;
    startVendors();
    // capture phase: still counted when a component stops the event from bubbling
    document.addEventListener('click', trackClick, true);
    return () => document.removeEventListener('click', trackClick, true);
  }, []);

  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img height="1" width="1" alt="" style={{ display: 'none' }} src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
    </noscript>
  );
}
