"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { detectGPCClient } from "@/lib/gpc";
import { ANALYTICS_CONSENT_VERSION, normalizeAnalyticsConsent } from "@/lib/analytics-consent.mjs";

type ConsentStatus = "granted" | "denied";

interface ConsentState {
  version: typeof ANALYTICS_CONSENT_VERSION;
  analytics: ConsentStatus;
  ads: ConsentStatus;
  timestamp: string;
}

type StoredConsent = ConsentState | null | "loading";

const CONSENT_STORAGE_KEY = "cookie_consent";
const CONSENT_CHANGED_EVENT = "fibertools:consent-changed";
const PRIVACY_CHOICES_EVENT = "fibertools:privacy-choices";
const ADSENSE_CLIENT_ID = "ca-pub-7171402107622932";

// Analytics on FiberTools is the self-hosted Umami counter only. It loads
// through UmamiAnalytics, which applies this same stored consent and GPC
// checks itself; this banner owns the consent record and the choices UI.
// Every application of a consent state also updates an in-memory flag, so a
// withdrawal still governs this page even if the storage write fails and a
// stale grant remains readable; the shared analytics sender enforces it.
function applyInMemoryConsent(analytics: ConsentStatus) {
  if (typeof window !== "undefined") {
    window.fibertoolsAnalyticsAllowed = analytics === "granted";
  }
}
function AdsenseScript() {
  return (
    <Script
      id="adsense"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
      strategy="lazyOnload"
    />
  );
}

export default function CookieConsent({ adsenseEnabled }: { adsenseEnabled: boolean }) {
  const [visible, setVisible] = useState(false);
  const [consent, setConsent] = useState<StoredConsent>("loading");
  const [gpcActive, setGpcActive] = useState(false);

  function saveConsent(nextConsent: ConsentState, closeChoices = true) {
    applyInMemoryConsent(nextConsent.analytics);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(nextConsent));
    } catch {
      // The choice still applies to the current page if storage is unavailable.
    }
    setConsent(nextConsent);
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: nextConsent }));
    if (closeChoices) setVisible(false);
  }

  function enforceGPC(closeChoices = true) {
    const nextConsent: ConsentState = {
      version: ANALYTICS_CONSENT_VERSION,
      analytics: "denied",
      ads: "denied",
      timestamp: new Date().toISOString(),
    };
    setGpcActive(true);
    saveConsent(nextConsent, closeChoices);
  }

  useEffect(() => {
    if (detectGPCClient()) {
      enforceGPC();
      return;
    }

    setGpcActive(false);
    let stored: string | null;
    try {
      stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch {
      setConsent(null);
      setVisible(true);
      return;
    }
    if (!stored) {
      setConsent(null);
      // First visit, show banner after a short delay
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }

    // Returning visitor, apply stored consent
    try {
      const parsed = normalizeAnalyticsConsent(JSON.parse(stored));
      if (!parsed) {
        throw new Error("Invalid consent state");
      }
      // Preserve the analytics choice and original timestamp; revoke ambiguous ads grants.
      saveConsent(parsed);
    } catch {
      // Corrupted data, show banner again
      try { localStorage.removeItem(CONSENT_STORAGE_KEY); } catch { /* Storage may be blocked. */ }
      applyInMemoryConsent("denied");
      setConsent(null);
      setVisible(true);
    }
    // Consent is initialized once per page load. GPC is checked again before any grant.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const syncConsentFromAnotherTab = (event: StorageEvent) => {
      if (event.key !== CONSENT_STORAGE_KEY && event.key !== null) return;

      if (detectGPCClient()) {
        enforceGPC(false);
        return;
      }

      try {
        const parsed = event.newValue
          ? normalizeAnalyticsConsent(JSON.parse(event.newValue))
          : null;
        if (!parsed) {
          throw new Error("Invalid consent state");
        }

        setGpcActive(false);
        // Persist migrations only when needed, avoiding a cross-tab write loop.
        if (event.newValue !== JSON.stringify(parsed)) saveConsent(parsed, false);
        else {
          applyInMemoryConsent(parsed.analytics);
          setConsent(parsed);
        }
      } catch {
        applyInMemoryConsent("denied");
        setConsent(null);
        setVisible(true);
      }
    };

    window.addEventListener("storage", syncConsentFromAnotherTab);
    return () => window.removeEventListener("storage", syncConsentFromAnotherTab);
    // The listener is registered once and reads the current GPC signal when invoked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const showChoices = () => {
      if (detectGPCClient()) {
        enforceGPC(false);
      } else {
        setGpcActive(false);
      }
      setVisible(true);
    };
    window.addEventListener(PRIVACY_CHOICES_EVENT, showChoices);
    return () => window.removeEventListener(PRIVACY_CHOICES_EVENT, showChoices);
    // The listener is registered once and re-checks the live GPC signal when invoked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAccept() {
    if (detectGPCClient()) {
      enforceGPC();
      return;
    }

    setGpcActive(false);
    const nextConsent: ConsentState = {
      version: ANALYTICS_CONSENT_VERSION,
      analytics: "granted",
      ads: "denied",
      timestamp: new Date().toISOString(),
    };
    saveConsent(nextConsent);
  }

  function handleDecline() {
    setGpcActive(detectGPCClient());
    const nextConsent: ConsentState = {
      version: ANALYTICS_CONSENT_VERSION,
      analytics: "denied",
      ads: "denied",
      timestamp: new Date().toISOString(),
    };
    saveConsent(nextConsent);
  }

  return (
    <>
      {consent !== "loading" && !gpcActive && consent?.analytics === "granted" ? (
        adsenseEnabled && consent.ads === "granted" ? <AdsenseScript /> : null
      ) : null}
      {visible ? (
        <div
          role="dialog"
          aria-label="Cookie consent"
          aria-describedby="cookie-consent-description"
          className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white dark:bg-bark-800 border-t border-bark-200 dark:border-bark-600 shadow-lg"
        >
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p id="cookie-consent-description" className="text-sm text-bark-700 dark:text-cream-300 flex-1">
              {gpcActive ? (
                <>Your browser&apos;s Global Privacy Control signal is active, so analytics and advertising remain off. </>
              ) : (
                <>With your permission, our self-hosted Umami counter helps us understand which tools and product
                  recommendations are useful. Calculator inputs and email addresses are never included in
                  analytics events. Allowing analytics does not allow advertising; ads remain off. </>
              )}
              <Link href="/cookies" className="text-sage-600 dark:text-sage-400 underline">
                Cookie Policy
              </Link>
            </p>
            <div className="flex gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDecline}
                className="min-h-11 rounded-lg border border-bark-300 px-4 py-2 text-sm font-medium text-bark-600 transition-colors hover:bg-bark-50 dark:border-bark-500 dark:text-cream-400 dark:hover:bg-bark-700"
              >
                Continue without analytics
              </button>
              {!gpcActive ? (
                <button
                  type="button"
                  onClick={handleAccept}
                  className="min-h-11 rounded-lg bg-sage-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-700"
                >
                  Allow analytics
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
