'use client';
import { useEffect } from 'react';
import CookieConsent, { CONSENT_EVENT, readConsent } from './CookieConsent';

// Microsoft Clarity + Meta Pixel (+ Google Analytics once an ID is set), only after the visitor accepts cookies, with automatic click tracking for links, buttons, and WhatsApp CTAs.
const CLARITY_ID = 'zmvsru4w63';
const META_PIXEL_ID = '1495112688836778';
// GA4 Measurement ID (G-XXXXXXXXXX). Google Analytics stays off until this is set in Vercel.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
// Only the real site reports, so local and preview visits never pollute the data
const LIVE_HOST = /(^|\.)scalomatrix\.com$/;

const CHECKOUT_WORDS = /\b(buy|order|pay|purchase)\b/i;
// Keywords only count on short, button-like labels, so an FAQ question or a long article title
// containing "pay" or "order" is not mistaken for buying intent
const MAX_ACTION_LABEL = 40;

const CLICKABLE = 'a, button, summary, [role="button"], input[type="button"], input[type="submit"], [data-track]';
const WHATSAPP_HREF = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i;

/** Fire a standard Meta Pixel event safely when running on the live domain. */
export function trackMetaEvent(eventName, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  if (params && Object.keys(params).length > 0) window.fbq('track', eventName, params);
  else window.fbq('track', eventName);
}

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
  const href = el.getAttribute?.('href') || '';
  const buttonText = labelOf(el);
  const data = { button_text: buttonText, page_url: window.location.pathname };

  if (WHATSAPP_HREF.test(href)) {
    window.fbq('track', 'Contact', data);
    return;
  }

  // Only fire standard Lead on verified form submission (ContactUs.jsx); generic CTA clicks stay custom.
  const isAction = buttonText.length <= MAX_ACTION_LABEL;
  if (isAction && CHECKOUT_WORDS.test(buttonText)) window.fbq('track', 'InitiateCheckout', data);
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

  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  const download = () => {
    const run = () => {
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
      loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
      if (GA_ID) loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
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
    const start = () => {
      startVendors();
      // capture phase: still counted when a component stops the event from bubbling
      document.addEventListener('click', trackClick, true);
    };
    if (readConsent() === 'accepted') start();
    window.addEventListener(CONSENT_EVENT, start);
    return () => {
      window.removeEventListener(CONSENT_EVENT, start);
      document.removeEventListener('click', trackClick, true);
    };
  }, []);

  return <CookieConsent />;
}
