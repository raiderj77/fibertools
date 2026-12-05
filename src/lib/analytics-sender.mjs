// FiberTools analytics events go to the self-hosted Umami counter only.
// Google Analytics was removed on December 5, 2026; nothing in this module
// (or anywhere in the site) loads or calls a Google analytics service.
//
// Umami itself loads only after the visitor grants analytics consent (see
// UmamiAnalytics), and every caller still checks consent and GPC before
// sending, so an absent tracker simply means "do not record this event".

export function getAnalyticsTracker() {
  if (typeof window === "undefined") return undefined;
  // In-memory denial wins over a stale stored grant: if a visitor withdraws
  // consent but the storage write fails, CookieConsent has already recorded
  // the withdrawal on this flag, and no event may be sent against it.
  if (window.fibertoolsAnalyticsAllowed === false) return undefined;
  const umami = window.umami;
  if (!umami || typeof umami.track !== "function") return undefined;
  return (event, properties) => {
    umami.track(event, properties);
  };
}

export function sendAnalyticsEvent(event, properties) {
  const tracker = getAnalyticsTracker();
  if (!tracker) return false;
  try {
    tracker(event, properties);
    return true;
  } catch {
    return false;
  }
}
