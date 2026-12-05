export function getAnalyticsTracker():
  | ((event: string, properties?: Record<string, unknown>) => void)
  | undefined;
export function sendAnalyticsEvent(
  event: string,
  properties?: Record<string, unknown>,
): boolean;
