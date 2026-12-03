import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How FiberTools uses cookies, analytics, advertising, and how to manage your preferences.",
  keywords: ["cookie policy", "cookies", "analytics cookies", "FiberTools cookies"],
  openGraph: {
    title: "Cookie Policy",
    description:
      "How FiberTools uses cookies, analytics, advertising, and how to manage your preferences.",
    url: "https://fibertools.app/cookies",
    images: [{ url: "https://fibertools.app/og-image.png", width: 1200, height: 630, alt: "Cookie Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy",
    description:
      "How FiberTools uses cookies, analytics, advertising, and how to manage your preferences.",
    images: ["https://fibertools.app/og-image.png"],
  },
  alternates: { canonical: "/cookies" },
};

export default function CookiePolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-bark-800 dark:text-cream-100 mb-2">
        Cookie Policy
      </h1>
      <p className="text-sm text-bark-500 dark:text-cream-400 mb-8">
        Last updated: December 2, 2026
        <br />Analytics consent clarification: October 13, 2026
      </p>

      <div className="prose prose-bark dark:prose-invert max-w-none space-y-6 text-bark-700 dark:text-cream-300">
        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            What Are Browser Cookies
          </h2>
          <p>
            Cookies are small text files stored on your device when you visit a
            website. They help the site remember your preferences and understand
            how you use it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Cookies Used on FiberTools
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-bark-200 dark:border-bark-600">
                  <th className="text-left py-2 pr-4 font-semibold">Cookie</th>
                  <th className="text-left py-2 pr-4 font-semibold">Provider</th>
                  <th className="text-left py-2 pr-4 font-semibold">Purpose</th>
                  <th className="text-left py-2 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bark-100 dark:divide-bark-700">
                <tr>
                  <td className="py-2 pr-4">_ga, _ga_*</td>
                  <td className="py-2 pr-4">Google Analytics</td>
                  <td className="py-2 pr-4">
                    Distinguish unique users, track page views and sessions
                  </td>
                  <td className="py-2">2 years</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">_gid</td>
                  <td className="py-2 pr-4">Google Analytics</td>
                  <td className="py-2 pr-4">Distinguish users</td>
                  <td className="py-2">24 hours</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">_gat</td>
                  <td className="py-2 pr-4">Google Analytics</td>
                  <td className="py-2 pr-4">Throttle request rate</td>
                  <td className="py-2">1 minute</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Various</td>
                  <td className="py-2 pr-4">Google AdSense (not currently enabled)</td>
                  <td className="py-2 pr-4">
                    Serve and measure advertisements
                  </td>
                  <td className="py-2">Not currently set</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">empire_gpc</td>
                  <td className="py-2 pr-4">FiberTools</td>
                  <td className="py-2 pr-4">
                    Preserve the browser&apos;s Global Privacy Control opt-out for
                    client-side consent checks
                  </td>
                  <td className="py-2">Up to 30 days; deleted when the signal is absent</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Analytics Without Cookies (Umami)
          </h2>
          <p>
            With your permission, FiberTools also runs Umami, an open-source
            usage counter that we host ourselves on our own server. Umami sets
            no cookies and uses no local storage, so it does not appear in the
            table above. It loads only after you allow analytics, under the
            same choice that controls Google Analytics. For each visit it
            records the page viewed, the referring page, the browser and
            device type, language, screen size, and the approximate country or
            region derived from your IP address; the IP address itself is not
            stored. It does not record calculator inputs or anything you type
            into a form, and it does not track you across other websites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Local Storage and Preferences
          </h2>
          <p>
            In addition to cookies, FiberTools uses your browser&apos;s
            localStorage to save preferences like your preferred unit system
            (yards vs. meters) and dark mode setting. This data never leaves
            your device and is not shared with anyone.
          </p>
          <p>
            StitchProof Designer projects are stored in IndexedDB only when you explicitly
            choose &ldquo;Save on this device.&rdquo; This browser-local project storage is
            not an analytics cookie, does not sync between devices, and is specific
            to the browser profile where it was saved. Deleting the project in
            StitchProof or clearing the site&apos;s browser data removes it. JSON backup,
            CSV download, and browser-print or PDF files are separate files on your
            device and are not controlled by the cookie banner.
          </p>
          <p>
            A StitchProof purchase recovery key is included only in the local project
            backup or saved project you choose to keep. It is not an analytics cookie.
            Payment verification sends the random project reference and recovery key
            to FiberTools, never the pattern or its metadata. Keep recovery files
            private; deleting browser data does not remove backups you downloaded or
            the separate payment records needed to verify a purchase.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Essential vs. Non-Essential Cookies
          </h2>
          <p>
            <strong>Functional and privacy preference:</strong> All tools work
            without a required account or analytics cookie. When your browser sends
            a Global Privacy Control signal, FiberTools may set the first-party
            <code> empire_gpc</code> bridge cookie so client-side controls honor that
            opt-out. It is not used for advertising or cross-site tracking.
          </p>
          <p>
            <strong>Non-essential (analytics &amp; advertising):</strong> Google
            Analytics cookies are non-essential, and the self-hosted Umami
            counter described above (which sets no cookies) runs only under the
            same analytics choice. If enabled after approval, AdSense cookies
            are non-essential too.
            The analytics choice does not authorize advertising. Ads remain off. Older
            advertising grants from this banner are reset to denied without changing a valid
            analytics choice; any future advertising requires a separate consent process.
            You can withdraw analytics consent at any time through the Privacy choices link
            in the footer.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Google Consent Mode v2
          </h2>
          <p>
            We use a prior-consent setup with Google Consent Mode v2, which means:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Before you consent, FiberTools does not download Google Analytics or
              advertising scripts
            </li>
            <li>
              After you allow analytics, analytics can run, but advertising storage,
              ad user data and ad personalization remain denied
            </li>
            <li>
              If you decline, the scripts are not loaded and no Google tracking
              cookies are set by FiberTools
            </li>
            <li>
              Umami follows the same rule: it does not load before you consent,
              and it never sets cookies
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            How to Manage Cookies
          </h2>
          <p>You can manage cookies in several ways:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Privacy choices:</strong> Use the consent banner when you first
              visit, or the Privacy choices link in the footer later, to allow or
              decline analytics
            </li>
            <li>
              <strong>Browser settings:</strong> Most browsers let you block or
              delete cookies through their settings menu
            </li>
            <li>
              <strong>StitchProof projects:</strong> Use the in-tool delete control
              for a saved project, or clear FiberTools site data in your browser.
              Export a JSON backup first if you want a portable copy
            </li>
            <li>
              <strong>Google opt-out:</strong> Visit{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
            </li>
            <li>
              <strong>Ad personalization:</strong> Visit{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                Google Ad Settings
              </a>{" "}
              to manage personalized ads
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Contact Us About Cookies
          </h2>
          <p>
            Questions about cookies? Email us at{" "}
            <a
              href="mailto:hello@fibertools.app"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              hello@fibertools.app
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
