"use client";

import { useEffect } from "react";
import { hasCurrentAnalyticsConsent } from "@/lib/fixed-analytics";

const CONSENT_CHANGED_EVENT = "fibertools:consent-changed";
const UMAMI_SRC = "https://yfd-umami.vercel.app/script.js";
const UMAMI_WEBSITE_ID = "a6a43aa3-dd8b-49c4-a118-d6604c0d9195";

function loadUmami() {
  if (document.querySelector("script[data-website-id=\"" + UMAMI_WEBSITE_ID + "\"]")) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = UMAMI_SRC;
  script.setAttribute("data-website-id", UMAMI_WEBSITE_ID);
  document.head.appendChild(script);
}

// Umami is cookie-free, but FiberTools gates all analytics on the visitor"s
// stored analytics consent (and GPC), so the tracker loads only after the
// same consent check the rest of the site uses, including later grants.
export default function UmamiAnalytics() {
  useEffect(() => {
    if (hasCurrentAnalyticsConsent()) loadUmami();
    const onConsentChanged = () => {
      if (hasCurrentAnalyticsConsent()) loadUmami();
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, onConsentChanged);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onConsentChanged);
  }, []);
  return null;
}
