// GA4 via gtag.js. Set VITE_GA_ID=G-XXXXXXXXXX in .env.local (or CI env) to enable.
// SPA page views come from GA4 Enhanced Measurement ("page changes based on browser history"), on by default.
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID: string | undefined = import.meta.env.VITE_GA_ID;

export function initAnalytics() {
  if (!GA_ID) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // gtag expects the arguments object itself, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
}

const C27_ID: string | undefined = import.meta.env.VITE_GA_C27_ID;

/** Send a page_view to the Channel 27 property; call on /channel-27 mount. Its stream has
 * history-based page views off, so leaving the page adds nothing there. */
// ponytail: once configured, later events (clicks, scrolls) on other pages also reach the C27
// property until reload; switch to send_to on each event if that skews its reports.
export function trackChannel27Page() {
  if (C27_ID) window.gtag?.("config", C27_ID);
}

export function track(event: string, params?: Record<string, string>) {
  window.gtag?.("event", event, params);
}

/** Click on any Channel 27 promo on the site; `slot` says which one. */
export const trackChannel27 = (slot: string) =>
  track("select_promotion", { promotion_id: "channel27", promotion_name: "Channel 27 NYE 2026", creative_slot: slot });

/** Click on a "Become a Partner" email link. */
export const trackPartnerLead = (slot: string) =>
  track("generate_lead", { lead_source: "channel27", creative_slot: slot });
