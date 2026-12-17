// Google Analytics 4. Only loads on the published site, so local previews
// and testing never show up in the reports.
const GA_ID = 'G-07S7K04QBC';
const LIVE_HOST = 'shreyas7122.github.io';

const enabled = typeof window !== 'undefined' && window.location.hostname === LIVE_HOST;

export function initAnalytics() {
  if (!enabled) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // Page views (including Journal <-> About) are counted by GA's built-in
  // "page changes based on browser history events" measurement
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export function trackEvent(name, params) {
  if (enabled && window.gtag) window.gtag('event', name, params);
}
