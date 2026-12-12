// Lightweight event tracker. Works with Google Analytics (gtag) if VITE_GA_ID is set.
export function track(event, params = {}) {
  try {
    if (typeof window.gtag === "function") window.gtag("event", event, params);
    (window.dataLayer = window.dataLayer || []).push({ event, ...params });
  } catch { /* never break the UI for analytics */ }
}
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID;
  if (!id || window.gtag) return;
  const s = document.createElement("script");
  s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date()); window.gtag("config", id, { anonymize_ip: true });
}
