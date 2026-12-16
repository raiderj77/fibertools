"use client";

import { useEffect, useId, useRef } from "react";
import { sendAnalyticsEvent } from "@/lib/analytics-sender.mjs";
import { hasCurrentAnalyticsConsent } from "@/lib/fixed-analytics";

export default function PlannerResultCta({ slug }: { slug: string }) {
  const asideRef = useRef<HTMLElement>(null);
  const hasEnteredViewport = useRef(false);
  const headingId = useId();

  useEffect(() => {
    const aside = asideRef.current;
    if (!aside || hasEnteredViewport.current || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      if (hasEnteredViewport.current || !entries.some((entry) => entry.isIntersecting)) return;

      hasEnteredViewport.current = true;
      observer.disconnect();
      if (hasCurrentAnalyticsConsent()) {
        sendAnalyticsEvent("planner_cta_view", {
          page_path: window.location.pathname,
          tool_slug: slug,
        });
      }
    });

    observer.observe(aside);
    return () => observer.disconnect();
  }, [slug]);

  function handleClick() {
    if (hasCurrentAnalyticsConsent()) {
      sendAnalyticsEvent("planner_itch_click", {
        page_path: window.location.pathname,
      });
    }
  }

  return (
    <aside ref={asideRef} aria-labelledby={headingId} className="mt-6 rounded-xl border border-sage-200 bg-sage-50 p-4 dark:border-sage-800 dark:bg-sage-900">
      <h2 id={headingId} className="text-sm font-semibold text-bark-700 dark:text-cream-200">
        Plan the whole project in one place
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-bark-500 dark:text-bark-200">
        The FiberTools Project Planner on itch has printable pages for project details, yarn, and progress. The planner is $5 minimum. Every calculator on this site stays free.
      </p>
      <a
        href="https://yourfriendlydeveloper.itch.io/fibertools-project-planner"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="mt-3 inline-flex min-h-11 items-center font-semibold text-sage-700 underline underline-offset-2 dark:text-sage-300"
      >
        Get the project planner on itch ($5+)
      </a>
    </aside>
  );
}
