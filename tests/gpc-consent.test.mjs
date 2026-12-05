import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { normalizeAnalyticsConsent } from "../src/lib/analytics-consent.mjs";
import {
  detectGPCClient,
  hasGPCConsentCookie,
} from "../src/lib/gpc-client.mjs";

const cookieConsent = fs.readFileSync("src/components/CookieConsent.tsx", "utf8");
const middleware = fs.readFileSync("src/middleware.ts", "utf8");
const layout = fs.readFileSync("src/app/layout.tsx", "utf8");
const fixedAnalytics = fs.readFileSync("src/lib/fixed-analytics.ts", "utf8");
const stitchProofAnalytics = fs.readFileSync("src/lib/stitchproof-analytics.ts", "utf8");
const affiliateTracker = fs.readFileSync("src/components/AffiliateClickTracker.tsx", "utf8");
const affiliateLink = fs.readFileSync("src/components/AffiliateLink.tsx", "utf8");
const toolCompletion = fs.readFileSync("src/lib/useToolCompletion.ts", "utf8");

test("the analytics-only action never grants advertising consent", () => {
  const accept = cookieConsent.split("function handleAccept()")[1].split("function handleDecline()")[0];
  assert.doesNotMatch(accept, /ads:\s*"granted"/);
  assert.match(accept, /ads:\s*"denied"/);
  assert.match(accept, /analytics:\s*"granted"/);
});

test("migrates historical choices without creating an advertising grant", () => {
  for (const version of [undefined, 2]) {
    for (const analytics of ["granted", "denied"]) {
      for (const ads of ["granted", "denied"]) {
        const stored = { version, analytics, ads, timestamp: "2026-01-01T00:00:00Z" };
        const normalized = normalizeAnalyticsConsent(stored);
        assert.deepEqual(normalized, { version: 2, analytics, ads: "denied", timestamp: stored.timestamp });
        assert.deepEqual(normalizeAnalyticsConsent(normalized), normalized, "migration must be idempotent");
        assert.equal(stored.ads, ads, "do not mutate the caller's record");
      }
    }
  }
});

test("malformed or unknown-version consent cannot authorize analytics", () => {
  for (const value of [null, [], true, "granted", {}, { analytics: "yes", ads: "granted" },
    { analytics: "granted" }, { analytics: "granted", ads: "yes" },
    { version: 99, analytics: "granted", ads: "granted" }]) {
    assert.equal(normalizeAnalyticsConsent(value), null);
  }
});

test("initialization and cross-tab updates never resurrect an advertising grant", () => {
  assert.match(cookieConsent, /normalizeAnalyticsConsent\(JSON\.parse\(stored\)\)/);
  assert.match(cookieConsent, /normalizeAnalyticsConsent\(JSON\.parse\(event\.newValue\)\)/);
  assert.match(cookieConsent, /event\.key !== CONSENT_STORAGE_KEY && event\.key !== null/);
  assert.doesNotMatch(cookieConsent, /ads:\s*"granted"/);
});

test("Google Analytics is fully removed from the consent and analytics path", () => {
  for (const source of [cookieConsent, layout, fixedAnalytics, stitchProofAnalytics, affiliateTracker, affiliateLink, toolCompletion]) {
    assert.doesNotMatch(source, /gtag|googletagmanager|google-analytics|GOOGLE_MEASUREMENT_ID|dataLayer/);
  }
  assert.doesNotMatch(cookieConsent, /updateGoogleConsent|clearGoogleAnalyticsCookies|GoogleServices/);
  assert.equal(fs.existsSync("src/components/SanitizedPageViewTracker.tsx"), false);
  assert.equal(fs.existsSync("src/lib/analytics-page-context.mjs"), false);
  assert.equal(fs.existsSync("src/types/gtag.d.ts"), false);
});

test("analytics events route only to the self-hosted Umami counter", () => {
  const sender = fs.readFileSync("src/lib/analytics-sender.mjs", "utf8");
  assert.match(sender, /window\.umami/);
  assert.match(sender, /umami\.track\(event, properties\)/);
  assert.doesNotMatch(sender, /googletagmanager|google-analytics|gtag/);
  assert.match(layout, /<UmamiAnalytics \/>/);
});

test("an in-memory withdrawal blocks sends even when a stale grant remains stored", async () => {
  const { sendAnalyticsEvent } = await import("../src/lib/analytics-sender.mjs");
  const calls = [];
  globalThis.window = {
    fibertoolsAnalyticsAllowed: false,
    umami: { track: (...args) => calls.push(args) },
  };
  try {
    assert.equal(sendAnalyticsEvent("affiliate_click", { merchant: "amazon" }), false);
    assert.deepEqual(calls, []);

    globalThis.window.fibertoolsAnalyticsAllowed = true;
    assert.equal(sendAnalyticsEvent("affiliate_click", { merchant: "amazon" }), true);
    assert.deepEqual(calls, [["affiliate_click", { merchant: "amazon" }]]);
  } finally {
    delete globalThis.window;
  }
  assert.match(cookieConsent, /window\.fibertoolsAnalyticsAllowed = analytics === "granted"/);
  assert.match(fixedAnalytics, /window\.fibertoolsAnalyticsAllowed === false/);
});

test("recognizes only the explicit FiberTools GPC cookie", () => {
  assert.equal(hasGPCConsentCookie("empire_gpc=1"), true);
  assert.equal(hasGPCConsentCookie("theme=dark; empire_gpc=1; session=abc"), true);
  assert.equal(hasGPCConsentCookie("empire_gpc=0"), false);
  assert.equal(hasGPCConsentCookie("not_empire_gpc=1"), false);
});

test("honors either the browser GPC property or the server-set cookie", () => {
  assert.equal(
    detectGPCClient({ navigatorObject: { globalPrivacyControl: true }, cookieString: "" }),
    true,
  );
  assert.equal(
    detectGPCClient({ navigatorObject: { globalPrivacyControl: false }, cookieString: "empire_gpc=1" }),
    true,
  );
  assert.equal(
    detectGPCClient({ navigatorObject: { globalPrivacyControl: false }, cookieString: "empire_gpc=0" }),
    false,
  );
});

test("forces denial before reading a stored grant and gates services on consent", () => {
  const initialGPCCheck = cookieConsent.indexOf("if (detectGPCClient())");
  const storedConsentRead = cookieConsent.indexOf("localStorage.getItem(CONSENT_STORAGE_KEY)");

  assert.ok(initialGPCCheck >= 0 && initialGPCCheck < storedConsentRead);
  assert.match(cookieConsent, /function enforceGPC/);
  assert.match(
    cookieConsent,
    /consent !== "loading" && !gpcActive && consent\?\.analytics === "granted"/,
  );
  assert.match(cookieConsent, /adsenseEnabled && consent\.ads === "granted"/);
});

test("rechecks GPC before accepting and does not offer a grant while active", () => {
  assert.match(
    cookieConsent,
    /function handleAccept\(\) \{\s*if \(detectGPCClient\(\)\) \{\s*enforceGPC\(\);\s*return;/,
  );
  assert.match(cookieConsent, /\{!gpcActive \? \(\s*<button[\s\S]*?Allow analytics/);
});

test("keeps the server bridge cookie aligned with the current GPC signal", () => {
  assert.match(middleware, /if \(gpc\) \{[\s\S]*response\.cookies\.set\('empire_gpc', '1'/);
  assert.match(
    middleware,
    /else if \(request\.cookies\.has\('empire_gpc'\)\) \{[\s\S]*response\.cookies\.delete\('empire_gpc'\)/,
  );
});

test("reacts to cross-tab consent revocation and fails closed", () => {
  assert.match(cookieConsent, /window\.addEventListener\("storage", syncConsentFromAnotherTab\)/);
  assert.match(cookieConsent, /dispatchEvent\(new CustomEvent\(CONSENT_CHANGED_EVENT/);
  assert.match(cookieConsent, /event\.newValue !== JSON\.stringify\(parsed\)/);
});

test("rechecks stored consent and GPC before every affiliate analytics event", () => {
  assert.match(fixedAnalytics, /export function hasCurrentAnalyticsConsent/);
  assert.match(fixedAnalytics, /if \(detectGPCClient\(\)\) return false/);
  assert.match(fixedAnalytics, /analytics === "granted"/);
  for (const source of [affiliateTracker, affiliateLink]) {
    assert.match(source, /hasCurrentAnalyticsConsent\(\)/);
    assert.ok(source.indexOf("hasCurrentAnalyticsConsent()") < source.indexOf('sendAnalyticsEvent("affiliate_click"'));
  }
});

test("rechecks GPC for each StitchProof event instead of trusting initial consent", () => {
  assert.match(stitchProofAnalytics, /getGpcActive: \(\) => detectGPCClient\(\)/);
  assert.match(stitchProofAnalytics, /getStorage: \(\) => window\.localStorage/);
  assert.match(stitchProofAnalytics, /recordStitchProofBrowserEvent/);
  assert.match(stitchProofAnalytics, /getTracker: getAnalyticsTracker/);
});

test("rechecks GPC for each calculator completion event", () => {
  assert.match(toolCompletion, /getGpcActive: \(\) => detectGPCClient\(\)/);
  assert.match(toolCompletion, /getTracker: getAnalyticsTracker/);
});
