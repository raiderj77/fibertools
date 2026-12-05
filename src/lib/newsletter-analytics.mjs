import { hasAnalyticsConsent } from "./tool-completion-tracker.mjs";

export function recordNewsletterSignupSuccess({
  source,
  storage,
  gpcActive,
  getTracker,
}) {
  if (gpcActive || !hasAnalyticsConsent(storage)) return false;

  const tracker = getTracker();
  if (typeof tracker !== "function") return false;

  tracker("newsletter_signup_success", {
    signup_source: source,
  });
  return true;
}
