import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FiberTools handles your data. We collect minimal analytics, run no ads tracking without consent, and never sell your personal information.",
  keywords: ["privacy policy", "data protection", "fiber arts tools privacy", "FiberTools privacy"],
  openGraph: {
    title: "Privacy Policy",
    description:
      "How FiberTools handles your data. We collect minimal analytics, run no ads tracking without consent, and never sell your personal information.",
    url: "https://fibertools.app/privacy",
    images: [{ url: "https://fibertools.app/og-image.png", width: 1200, height: 630, alt: "Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description:
      "How FiberTools handles your data. We collect minimal analytics, run no ads tracking without consent, and never sell your personal information.",
    images: ["https://fibertools.app/og-image.png"],
  },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-bark-800 dark:text-cream-100 mb-2">
        Privacy Policy
      </h1>
      <p className="text-sm text-bark-500 dark:text-cream-400 mb-8">
        Last updated: December 2, 2026
        <br />Analytics consent clarification: October 13, 2026
      </p>

      <div className="prose prose-bark dark:prose-invert max-w-none space-y-6 text-bark-700 dark:text-cream-300">
        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Who We Are at FiberTools
          </h2>
          <p>
            FiberTools (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;)
            operates the website{" "}
            <a
              href="https://fibertools.app"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              fibertools.app
            </a>
            . We provide free, browser-based calculators and tools for knitters,
            crocheters, weavers, spinners, and embroiderers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            What Data We Collect
          </h2>
          <p>
            Core calculator arithmetic runs in your browser. Measured swatch values and
            calculated results are not sent to FiberTools by the calculation itself. The Yarn
            Calculator can also request optional pattern recommendations after a result is shown and
            you select &ldquo;Load Ravelry recommendations&rdquo;; that request sends the selected yarn-weight category, craft, and project-type filter
            through a FiberTools endpoint to Ravelry, but not the measured swatch values or calculated
            yardage. The optional paid Planning Pack, StitchProof report exports, and Designer Pattern
            Preflight are separate services and use only the information described below. Here is what we collect:
          </p>
          <p>
            <strong>Analytics (Google Analytics 4):</strong> We use GA4 to
            understand how people use the site, which pages are visited, how
            long sessions last, and general geographic region. GA4 uses
            first-party cookies. We have IP anonymization enabled. No personally
            identifiable information is collected through analytics.
          </p>
          <p>
            <strong>Analytics (Umami):</strong> We also use Umami, an
            open-source usage counter that we host ourselves on our own
            server. Like Google Analytics on this site, Umami loads only
            after you choose to allow analytics. Umami does not use cookies
            or local storage. For each visit it records the page viewed, the
            referring page, the browser and device type, language, screen
            size, and the approximate country or region derived from your IP
            address; the IP address itself is not stored. It does not record
            calculator inputs or anything you type into a form, and it does
            not track you across other websites. We use this aggregate data
            only to see which pages and tools are used. It is not shared
            with or sold to any third party.
          </p>
          <p>
            <strong>Advertising (Google AdSense):</strong> If and when ads are
            displayed, Google AdSense may use cookies to serve ads based on your
            prior visits to this or other websites. You can opt out of
            personalized advertising at{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Google Ad Settings
            </a>
            .
          </p>
          <p>
            <strong>Affiliate click measurement:</strong> When you follow an Amazon product link,
            we may send Google Analytics an event containing the page, link placement, content type,
            merchant, and general product category. The event does not contain calculator inputs or
            an email address. Amazon receives the normal information involved in visiting its site and
            handles that information under its own privacy notice.
          </p>
          <p>
            <strong>Optional newsletter:</strong> If you choose to subscribe, your email address is
            transmitted to Beehiiv, our newsletter provider, so it can manage the subscription and send
            messages. Newsletter signup is optional and is not required to use a FiberTools calculator.
            Beehiiv retains subscription information according to its service terms and your subscription
            status; you can unsubscribe using the link in any newsletter.
          </p>
          <p>
            <strong>Designer Pattern Preflight pilot:</strong> If you choose this paid manual service,
            we collect your name, email address, pattern title, terminology, intended skill level,
            pattern type, optional comments, consent record, payment status, and a customer-controlled
            Google Drive, Dropbox, or OneDrive share link. FiberTools does not accept a direct upload
            or place the pattern in a public storage bucket during this pilot. Do not paste pattern text
            into the comments field.
          </p>
          <p>
            <strong>Fiber Project Planning Pack purchase:</strong> Checkout occurs on Stripe. After
            payment, FiberTools receives the Checkout Session ID in Stripe&apos;s return URL and retrieves
            that session to verify the account, offer, and paid status. A Stripe Checkout Session can
            include contact or billing details entered at checkout, but FiberTools application code does
            not use those details to deliver the pack, place them in analytics, or copy them into a
            FiberTools customer database. Supabase privately stores the product PDF, not a purchaser row.
          </p>
          <p>
            <strong>Local Storage:</strong> Some tools save your preferences
            (such as unit toggle between yards and meters) in your
            browser&apos;s localStorage. This data never leaves your device.
          </p>
          <p>
            <strong>StitchProof Designer workspace:</strong> Pattern text, pattern
            title, designer nickname, version, review date, section labels, notes,
            corrections, and comparison data are processed in your browser and are
            not sent to FiberTools servers. StitchProof does not use session recording.
            It does not persist a project unless you explicitly choose to save it on
            this device. An opted-in saved project uses browser-local IndexedDB, is
            specific to that browser profile and device, and is removed if you delete
            it in StitchProof or clear the relevant browser site data.
          </p>
          <p>
            StitchProof can create JSON backups, CSV issue files, printer-friendly
            reports, and PDF output through your browser&apos;s print feature. Those files
            are created on your device. FiberTools does not receive them, but any
            download folder, printer, cloud-drive destination, browser extension, or
            other destination you choose may handle them under its own settings. The
            default report excludes full pattern instructions. Instruction excerpts
            are included only when you explicitly select that option.
          </p>
          <p>
            <strong>StitchProof report purchase:</strong> When you choose to buy or
            verify access, FiberTools receives a random project reference and recovery
            key over an encrypted connection. Its private payment records store a hash
            of that key, Stripe payment references, and payment-processing state, not
            the key itself, pattern text, project title, nickname, or stitch values.
            FiberTools sends Stripe only opaque purchase references and checkout
            configuration; payment details are entered on Stripe. Payment verification may retrieve Stripe billing data,
            but application code does not copy those billing fields into the StitchProof
            payment records or analytics. Payment records support purchase recovery and
            reconciliation; deleting a browser-local project does not delete them.
          </p>
          <p>
            If Managed Payments checkout is available, preparing a new checkout also
            sends your selected country code to FiberTools. The private purchase
            record and Stripe checkout metadata bind that declared country, the
            market-policy version, and the product tax code to the attempt. The
            selection is not independently verified and is not saved in your draft,
            recovery backup, or analytics. Billing addresses are entered on Stripe,
            not in the workspace, and are not copied into these private payment records.
          </p>
          <p>
            A recovery backup contains your project and a private purchase recovery key.
            Keep it private and do not send it to support. Browser-local saving remains
            optional, and restoring a backup does not upload its pattern contents. An
            online payment check is required for paid exports; already downloaded files
            do not need an online check to open. Contact hello@fibertools.app for questions
            about payment records without sending your pattern or recovery key.
          </p>
          <p>
            With analytics consent, StitchProof may send fixed event names and only
            closed aggregate fields such as a selected unsupported-notation category,
            a fixed parser-rule identifier, or a bounded range for how many rounds
            were unsupported. It
            never sends pattern text, instruction excerpts, titles, designer names,
            notes, correction text, exported files, or calculated stitch values.
            These events are also suppressed when Global Privacy Control is active.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Cookies and Tracking Technologies
          </h2>
          <p>
            Analytics is optional. FiberTools does not download the Google
              Analytics script or load Umami until you choose to allow analytics. This choice does
              not authorize advertising. Ads remain off, and previously saved advertising
              grants from this banner are reset to denied while preserving your analytics
              choice. Any future advertising requires a separate consent process. For full details, see
            our{" "}
            <a
              href="/cookies"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Cookie Policy
            </a>
            . You can manage your cookie preferences at any time through the
            cookie consent banner or your browser settings.
          </p>
          <p>
            If advertising is enabled, Google may use cookies to serve and measure
            ads according to your consent choices. You can opt out of personalized
            advertising at{" "}
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              My Ad Center
            </a>{" "}
            or the{" "}
            <a
              href="https://optout.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Digital Advertising Alliance opt-out portal
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            How We Use Your Information
          </h2>
          <p>We use the limited data we collect to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Understand which tools are most popular so we can improve them</li>
            <li>Monitor site performance and fix errors</li>
            <li>Display relevant advertising to support the free self-service calculator library</li>
            <li>Record fixed, consented interactions with the optional Fiber Project Planning Pack page and checkout action</li>
            <li>Measure fixed, consented StitchProof workflow events without pattern content or calculated stitch values</li>
            <li>Verify and recover StitchProof project purchases without storing their patterns</li>
            <li>Verify payment and privately deliver the optional Fiber Project Planning Pack</li>
            <li>Accept payment for, fulfill, deliver, and support the optional Designer Pattern Preflight</li>
          </ul>
          <p>
            We do <strong>not</strong> sell, rent, or share your personal
            information with third parties for their own marketing purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Embedded Calculators and Digital Product
          </h2>
          <p>
            Dedicated calculator routes under <code>/embed/</code> do not load
            FiberTools analytics, advertising, affiliate tracking, cookie consent,
            newsletter forms, or saved unit preferences. Calculator inputs and results
            stay in the embedded page and are not sent to FiberTools analytics.
          </p>
          <p>
            The Fiber Project Planning Pack page records only fixed page-visit,
            checkout-click, or launch-interest events after analytics consent. These
            events do not contain calculator inputs, results, project names, email
            addresses, or free-form content. If checkout is enabled, Stripe processes
            the payment information you submit under its own privacy policy. After
            payment, FiberTools receives the Stripe Checkout Session ID in the return
            URL, verifies that the session is paid and matches the approved offer, and
            uses it only to provide the private PDF download. FiberTools does not put
            the Checkout Session ID or product-file contents into analytics events.
          </p>
          <p>
            StitchProof Designer workspace inputs, corrections, comparisons, and
            reports remain in the browser. Browser-local saving is off until you
            choose it, and you can delete the saved project or export a JSON backup.
            Browser print, CSV, and JSON exports do not upload those contents to
            FiberTools. Optional paid report access uses the separate payment-verification
            flow described above. New purchases remain unavailable unless the checkout
            readiness checks pass; an existing purchase is verified independently of
            whether new sales are open.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Third-Party Services We Use
          </h2>
          <p>We use the following third-party services:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Google Analytics 4</strong>, website analytics (
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                Google Privacy Policy
              </a>
              )
            </li>
            <li>
              <strong>Umami</strong>, website analytics software we host
              ourselves on our own server, so no third party receives this
              usage data (loaded only after you allow analytics)
            </li>
            <li>
              <strong>Google AdSense</strong>, configured for advertising but not currently enabled (
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                How Google uses cookies in advertising
              </a>
              )
            </li>
            <li>
              <strong>Ravelry</strong>, optional pattern recommendations loaded only after you select the
              recommendation button in the Yarn Calculator. FiberTools sends the selected yarn-weight category,
              craft, and project-type filter through its server endpoint; measured swatch values and calculated
              yarn amounts are not included. (
              <a
                href="https://www.ravelry.com/about/privacy"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                Ravelry Privacy Policy
              </a>
              )
            </li>
            <li>
              <strong>Vercel</strong>, hosting and CDN (
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                Vercel Privacy Policy
              </a>
              )
            </li>
            <li>
              <strong>Amazon Associates</strong>, affiliate product links. We may
              earn a small commission when you purchase through our links. This does
              not affect the price you pay. (
              <a
                href="https://www.amazon.com/gp/help/customer/display.html?nodeId=468496"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-sage-600 dark:text-sage-400 underline"
              >
                Amazon Privacy Notice
              </a>
              )
            </li>
            <li>
              <strong>Stripe</strong>, payment processing for the optional Fiber Project Planning Pack
              and Designer Pattern Preflight. For the Planning Pack, FiberTools uses the returned Checkout
              Session ID and the offer and payment fields in the retrieved session to verify delivery; it
              does not use session contact or billing details for analytics or a FiberTools customer database.
              For Designer Pattern Preflight, FiberTools sends Stripe the internal submission ID and customer
              email needed for checkout, but not the pattern link, pattern content, comments, or report findings.
            </li>
            <li>
              <strong>Supabase</strong>, private object storage for the Planning Pack PDF and private database
              storage for Designer Pattern Preflight submission details and payment status. The Planning Pack
              object is read server-side only after payment verification; its bucket is not public. Direct
              anonymous and signed-in browser access to the Designer Pattern Preflight tables is disabled.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Your Data Privacy Rights
          </h2>
          <p>
            <strong>GDPR (EU/EEA/UK users):</strong> You have the right to
            access, correct, delete, or port your personal data. You may also
            object to or restrict processing. Since we collect minimal data, most
            of these rights are satisfied by default. Contact us if you have
            questions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Children&apos;s Privacy Protection
          </h2>
          <p>
            FiberTools is not directed at children under 13. We do not knowingly
            collect personal information from children. If you believe a child
            has provided us with personal data, please contact us and we will
            delete it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Data Retention and Storage
          </h2>
          <p>
            Analytics data is retained according to Google Analytics settings
            (14 months). Umami usage data is stored on the server we host it
            on. FiberTools does not maintain a customer-account database.
            Beehiiv stores information submitted through the optional newsletter
            form as described above. For Designer Pattern Preflight, the owner manually
            removes the stored share link, comments, internal notes, and customer submission
            details no later than 30 days after report delivery, except limited payment or
            transaction records retained when reasonably necessary for accounting, disputes,
            fraud prevention, or legal obligations. This deletion is a weekly manual workflow,
            not an automated retention job.
          </p>
          <p>
            FiberTools servers do not retain StitchProof pattern projects. If you
            explicitly save a project in the browser, it remains on that device until
            you delete it or clear the relevant browser site data. A JSON, CSV, or PDF
            file—or a printed copy—remains wherever you chose to save or print it; FiberTools
            cannot delete a copy stored outside the site.
          </p>
          <p>
            Submitted patterns are never used for AI training, public examples, marketing,
            or product development without separate written permission. Pattern content,
            filenames, customer names, email addresses, share links, comments, and report
            findings are not placed in analytics events.
          </p>
        </section>

        <section id="california-privacy" aria-labelledby="california-heading">
          <h2 id="california-heading" className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            California Privacy Rights (CCPA/CPRA)
          </h2>

          <p>
            If you are a California resident, the California Consumer Privacy Act (CCPA) as amended
            by the California Privacy Rights Act (CPRA) grants you specific rights regarding your
            personal information. These rights are effective as of January 1, 2026.
          </p>

          <h3>Information We Collect</h3>
          <p>In the past 12 months we have collected the following categories of personal information:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Identifiers:</strong> IP address, browser type, and device identifiers collected through consented analytics and, if enabled, advertising.</li>
            <li><strong>Internet or network activity:</strong> Pages visited, tools used, time on site, referring URLs.</li>
            <li><strong>Commercial information:</strong> Aggregate interactions with Amazon product links, such as the page, placement, and general product category.</li>
            <li><strong>Optional product and service information:</strong> For a Planning Pack purchase, FiberTools receives the Stripe Checkout Session ID and retrieves the offer and payment fields needed to verify and deliver the PDF; the application does not copy session contact or billing details into a FiberTools customer database. For Designer Pattern Preflight, FiberTools stores the name, email, pattern title and type, share link, consent record, payment status, and fulfillment status described above.</li>
            <li><strong>Inferred data:</strong> Interests or preferences that analytics providers and, if enabled, advertising providers may infer from browsing behavior, subject to your consent choices.</li>
          </ul>

          <h3>Sensitive Personal Information</h3>
          <p>
            As of January 1, 2026, California law defines an expanded category of sensitive personal
            information. <strong>FiberTools does not collect sensitive personal information</strong>
            {" "}as defined under CPRA, which includes: precise geolocation data, racial or ethnic origin,
            religious beliefs, union membership, contents of private communications, genetic data,
            biometric data, health or medical information, sexual orientation, or financial account data.
          </p>

          <h3>Data Minimization</h3>
          <p>
            We collect only the minimum personal information necessary to operate and improve this service.
            If advertising is enabled after approval, it may also support the free self-service calculator library. We do not collect personal information beyond what is
            reasonably necessary and proportionate to the purposes disclosed in this policy.
          </p>

          <h3>How We Use Your Information</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>If enabled after approval, to display advertising through Google AdSense</li>
            <li>To provide relevant product recommendations through the Amazon Associates program</li>
            <li>To analyze site traffic and improve tool functionality via analytics</li>
            <li>To maintain site security and prevent fraud</li>
          </ul>
          <p>We do not sell your personal information as defined under CCPA. If advertising is enabled, disclosures to an advertising partner for targeted advertising may constitute &ldquo;sharing&rdquo; under CPRA; you may opt out using the methods below.</p>

          <h3>Your Rights as a California Resident</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Right to Know:</strong> Request disclosure of categories and specific pieces of personal information collected in the past 12 months.</li>
            <li><strong>Right to Delete:</strong> Request deletion of personal information we have collected, subject to certain exceptions.</li>
            <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information.</li>
            <li><strong>Right to Opt-Out:</strong> Opt out of the sale or sharing of your personal information. You may also use a Global Privacy Control (GPC) signal, which we honor automatically.</li>
            <li><strong>Right to Limit Use of Sensitive Information:</strong> Direct us to limit use of sensitive personal information to necessary service functions.</li>
            <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of these rights.</li>
          </ul>

          <h3>Do Not Sell or Share My Personal Information</h3>
          <p>
            To opt out of sharing for advertising purposes, use a{" "}
            <a
              href="https://globalprivacycontrol.org/"
              rel="noopener noreferrer"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Global Privacy Control (GPC)
            </a>-enabled
            browser, or contact us via the{" "}
            <a
              href="/contact"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Contact page
            </a>{" "}
            to submit a manual opt-out request.
          </p>

          <h3>How to Submit a Request</h3>
          <p>
            Contact us via the{" "}
            <a
              href="/contact"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Contact page
            </a>
            . We will respond within 45 days. Identity verification may be required.
          </p>

          <h3>Data Retention</h3>
          <p>Analytics data is retained for 14 months. Server logs are retained for 90 days. FiberTools servers do not retain tool calculation inputs. A StitchProof project persists only when the user explicitly saves it in that browser and remains subject to the user-controlled local deletion described above. Designer Pattern Preflight submission data follows the manual 30-day post-delivery deletion process described above.</p>
        </section>

        <section id="state-privacy" aria-labelledby="state-heading">
          <h2 id="state-heading" className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Additional U.S. State Privacy Rights
          </h2>
          <p>
            Residents of the following states have privacy rights similar to California&apos;s CCPA/CPRA.
            To exercise your rights, contact us via the{" "}
            <a href="/contact" className="text-sage-600 dark:text-sage-400 underline">Contact page</a>.
            We will respond within the timeframe required by your state&apos;s law.
          </p>
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Law</th>
                <th>Effective</th>
                <th>Key Rights</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Colorado</td><td>CPA</td><td>Jul 2023</td><td>Access, delete, correct, opt-out, portability</td></tr>
              <tr><td>Connecticut</td><td>CTDPA</td><td>Jul 2023</td><td>Access, delete, correct, opt-out, portability</td></tr>
              <tr><td>Virginia</td><td>VCDPA</td><td>Jan 2023</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Texas</td><td>TDPSA</td><td>Jul 2024</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Florida</td><td>FDBR</td><td>Jul 2024</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Montana</td><td>MTCPA</td><td>Oct 2024</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Oregon</td><td>OCPA</td><td>Jul 2024</td><td>Access, delete, correct, opt-out, portability</td></tr>
              <tr><td>Tennessee</td><td>TIPA</td><td>Jul 2025</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Minnesota</td><td>MNDPA</td><td>Jul 2025</td><td>Access, delete, correct, opt-out, portability</td></tr>
              <tr><td>Maryland</td><td>MODPA</td><td>Apr 2026</td><td>Access, delete, correct, opt-out, portability; bans sale of sensitive data; honors GPC</td></tr>
              <tr><td>Indiana</td><td>IDCPA</td><td>Jan 2026</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Kentucky</td><td>KYCPA</td><td>Jan 2026</td><td>Access, delete, correct, opt-out</td></tr>
              <tr><td>Rhode Island</td><td>RIDPA</td><td>Jan 2026</td><td>Access, delete, correct, opt-out</td></tr>
            </tbody>
          </table>
          <p className="mt-4">
            We honor Global Privacy Control (GPC) signals from all states that require it.
            We do not sell personal information to third parties. We do not engage in targeted
            advertising using sensitive personal information.
          </p>

          <h3>Maryland Online Data Privacy Act (MODPA), Effective April 1, 2026</h3>
          <p>
            Maryland&apos;s Online Data Privacy Act (MODPA, Commercial Law § 14-4604) grants Maryland residents enhanced privacy rights, including:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Right to Access:</strong> Request disclosure of personal data we collect and process.</li>
            <li><strong>Right to Delete:</strong> Request deletion of personal data, subject to certain legal exceptions.</li>
            <li><strong>Right to Correct:</strong> Request correction of inaccurate personal data.</li>
            <li><strong>Right to Opt-Out:</strong> Opt out of the sale, sharing, or targeted advertising of personal data.</li>
            <li><strong>Right to Portability:</strong> Request a copy of your personal data in a portable, machine-readable format.</li>
            <li><strong>GPC Honoring:</strong> We automatically honor Global Privacy Control (GPC) signals and treat them as a valid opt-out request.</li>
          </ul>
          <p>
            <strong>Response Timeframe:</strong> We will respond to MODPA requests within 45 days of receipt. If verification is required, the clock restarts after we receive sufficient information. You may contact us via the{" "}
            <a
              href="/contact"
              className="text-sage-600 dark:text-sage-400 underline"
            >
              Contact page
            </a>.
          </p>
          <p>
            <strong>Sensitive Data:</strong> MODPA bans the sale of sensitive personal information. FiberTools does not collect or process sensitive personal information as defined under MODPA.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Changes to This Policy
          </h2>
          <p>
            We may update this policy from time to time. Changes will be posted
            on this page with an updated date. Continued use of the site after
            changes constitutes acceptance.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-bark-800 dark:text-cream-100">
            Contact Us About Privacy
          </h2>
          <p>
            Questions about this policy? Email us at{" "}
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
