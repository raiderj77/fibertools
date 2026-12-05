interface Window {
  // Current-page consent state, set synchronously by CookieConsent. A denial
  // here takes precedence over a stale stored record when storage writes fail.
  fibertoolsAnalyticsAllowed?: boolean;
  umami?: {
    track: (event: string, properties?: Record<string, unknown>) => void;
  };
}
