import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const componentPath = "src/components/PlannerResultCta.tsx";

test("offers the $5 minimum project planner without gating calculators", () => {
  assert.ok(fs.existsSync(componentPath), `Missing ${componentPath}`);
  const source = fs.readFileSync(componentPath, "utf8");

  assert.match(source, /Plan the whole project in one place/);
  assert.match(source, /FiberTools Project Planner on itch/);
  assert.match(source, /The planner is \$5 minimum\. Every calculator on this site stays free\./);
  assert.match(source, /Get the project planner on itch \(\$5\+\)/);
  assert.match(source, /<a\s+href="https:\/\/yourfriendlydeveloper\.itch\.io\/fibertools-project-planner"\s+target="_blank"\s+rel="noopener noreferrer"/);
  assert.doesNotMatch(source, /—/);
});

test("places exactly one planner CTA immediately after the shared tool UI", () => {
  const layout = fs.readFileSync("src/components/ToolLayout.tsx", "utf8");

  assert.match(layout, /import PlannerResultCta from "\.\/PlannerResultCta"/);
  assert.match(layout, /\{focusedCore\}\s*<PlannerResultCta slug=\{slug\} \/>/);
  assert.equal([...layout.matchAll(/<PlannerResultCta\b/g)].length, 1);
});

test("uses fixed consent-gated impression and click events with minimal fields", () => {
  const source = fs.readFileSync(componentPath, "utf8");

  assert.match(source, /new IntersectionObserver/);
  assert.match(source, /if \(hasCurrentAnalyticsConsent\(\)\) \{\s*sendAnalyticsEvent\("planner_cta_view", \{\s*page_path: window\.location\.pathname,\s*tool_slug: slug,\s*\}\)/);
  assert.match(source, /if \(hasCurrentAnalyticsConsent\(\)\) \{\s*sendAnalyticsEvent\("planner_itch_click", \{\s*page_path: window\.location\.pathname,\s*\}\)/);
  assert.doesNotMatch(source, /google-analytics|gtag/i);
});
