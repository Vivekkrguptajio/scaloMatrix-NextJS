'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// The visitor's choice about non-essential cookies (ads and analytics).
export const CONSENT_KEY = 'cookie-consent';
export const CONSENT_EVENT = 'cookie-consent-change';
const OPEN_EVENT = 'cookie-consent-open';

export function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

/** Re-opens the banner so an earlier choice can be changed. */
export function CookieChoiceButton({ children = 'Change my cookie choice', className }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {children}
    </button>
  );
}

// Cookies set by the Meta pixel, Clarity and Google Analytics
const TRACKING_COOKIE = /^(_fbp|_fbc|_clck|_clsk|_ga|_gid)/;

function clearTrackingCookies() {
  const domains = ['', `;domain=.${window.location.hostname.split('.').slice(-2).join('.')}`];
  document.cookie.split(';').forEach((pair) => {
    const name = pair.split('=')[0].trim();
    if (!TRACKING_COOKIE.test(name)) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
    });
  });
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const choose = (choice) => {
    const before = readConsent();
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
    setOpen(false);
    if (choice === 'accepted') {
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } else if (before === 'accepted') {
      // Scripts already running can only be stopped by loading the page again without them
      clearTrackingCookies();
      window.location.reload();
    }
  };

  if (!open) return null;

  const button = 'flex-1 sm:flex-none h-[40px] px-5 text-[14px] font-semibold rounded-xl border transition-colors';

  return (
    <div
      role="region"
      aria-label="Cookie choice"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-[420px] z-[100] rounded-2xl border border-line bg-paper text-ink p-4 sm:p-5 shadow-[0_18px_40px_rgba(0,0,0,0.22)] font-sans"
    >
      <p className="text-[14px] leading-[1.55] text-muted">
        We use essential cookies to run the site. With your permission we also use analytics and advertising cookies.{' '}
        <Link href="/cookie-policy" className="underline underline-offset-2 text-ink hover:text-brand">Cookie Policy</Link>
      </p>
      <div className="mt-3 flex gap-2 sm:justify-end">
        <button type="button" onClick={() => choose('declined')} className={`${button} border-ink text-ink hover:bg-cream`}>Decline</button>
        <button type="button" onClick={() => choose('accepted')} className={`${button} border-brand bg-brand text-white hover:border-ink`}>Accept</button>
      </div>
    </div>
  );
}
