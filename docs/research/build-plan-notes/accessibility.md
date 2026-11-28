# Accessibility-check step: prior art, free APIs, and headless-browser feasibility on Vercel Hobby (as of 11 Nov 2026)

Note on verification: pages were read through a fetch tool that summarises with a small model. Numbers marked "(count via summary)" were counted by that model from the raw file and should be recounted before being quoted publicly. Anything not directly read from a primary source is in a Gaps section.

## 1. The tools: axe-core, pa11y, Lighthouse, IBM Equal Access, WAVE, HTML_CodeSniffer — licence, cost, what they detect, browser vs static HTML

### Takeaway
axe-core (MPL-2.0) is the engine underneath almost everything free (Lighthouse, pa11y's axe runner), and it is the only mainstream engine with documented, if limited, jsdom support; its one named jsdom casualty is colour contrast, which is also the single most common failure on the web. Every other option either needs a real browser (pa11y, IBM checker, Lighthouse) or is a paid hosted API (WAVE).

### Cited Findings

axe-core
- Licence: "Axe-core is distributed under the Mozilla Public License, version 2.0". Free. — [axe-core README](https://github.com/dequelabs/axe-core/blob/develop/README.md)
- Covers WCAG 2.0, 2.1 and 2.2 at levels A, AA and AAA plus best-practice rules. — [axe-core README](https://github.com/dequelabs/axe-core/blob/develop/README.md)
- Rule inventory (count via summary): 60 WCAG 2.0 A/AA, 3 WCAG 2.1 A/AA, 1 WCAG 2.2 A/AA, 27 best practices, 3 AAA, 6 experimental, 5 deprecated; 105 total listed. — [axe-core rule-descriptions.md](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- Vendor claim in README: axe can "find on average 57% of WCAG issues automatically" and "returns zero false positives (bugs notwithstanding)". Elements it cannot decide on are returned as "incomplete", meaning "manual review is needed". — [axe-core README](https://github.com/dequelabs/axe-core/blob/develop/README.md)
- jsdom: "There is limited support for JSDOM." and "Currently the `color-contrast` rule is known not to work with JSDOM." The README recommends turning off rules that cannot run there. No other rule is named. — [axe-core README](https://github.com/dequelabs/axe-core/blob/develop/README.md)
- Why contrast fails in jsdom: the check relies on `document.createRange()` / `range.getClientRects`, which jsdom does not implement; a user reported `TypeError: range.getClientRects is not a function` and that bad contrast "never created violations" (a false pass). — [Lightrun mirror of axe-core issue "color-contrast check doesn't work in JSDOM"](https://lightrun.com/answers/dequelabs-axe-core-the-color-contrast-check-doesnt-work-in-jsdom)
- In non-rendering environments the contrast rule lands in `incomplete`, not `passes`, so code that only reads `violations` silently drops it. — [DEV Community post on colour contrast disappearing in CI](https://dev.to/jangwook_kim_e31e7291ad98/why-color-contrast-disappears-when-you-put-axe-core-in-ci-2ak8) (secondary source)
- Supported real browsers: Edge 40+, Chrome 42+, Firefox 38+, Safari 7+; only Chrome and Firefox are tested on every pull request. — [axe-core README](https://github.com/dequelabs/axe-core/blob/develop/README.md)

pa11y
- Licence LGPL-3.0-only. Current major version 10, which "requires an even numbered version of Node.js 22.13.0 or above" and pairs with Puppeteer ^25. — [pa11y README](https://github.com/pa11y/pa11y/blob/main/README.md)
- Runners: `htmlcs` (default, HTML_CodeSniffer) and `axe` (axe-core). Default standard `WCAG2AA`. Runs in headless Chrome via Puppeteer; a runner "is evaluated in a browser context". — [pa11y README](https://github.com/pa11y/pa11y/blob/main/README.md)

HTML_CodeSniffer
- Licence BSD 3-Clause. Covers WCAG 2.1 at all three conformance levels and US Section 508. — [HTML_CodeSniffer README](https://github.com/squizlabs/HTML_CodeSniffer/blob/master/README.markdown)
- Can run as a browser bookmarklet, in headless Chrome via puppeteer-core, or as an npm module; the README has a JSDom example that runs "entirely server side without a headless browser" on HTML fragments. — [HTML_CodeSniffer README](https://github.com/squizlabs/HTML_CodeSniffer/blob/master/README.markdown)
- In the GOV.UK audit HTML_CodeSniffer found 20% of barriers (34% including potential barriers), below aXe's 29%. — [GOV.UK accessibility tool audit](https://alphagov.github.io/accessibility-tool-audit/)

Lighthouse accessibility category
- The accessibility category in Lighthouse's default config lists 76 audit refs: 66 automated and 10 manual (count via summary). 58 automated audits carry weight; 8 automated ones have weight 0 (4 low-impact best practices, 1 AAA, 3 hidden experimental). The config comment says weights derive from axe-core impact and tags. — [Lighthouse default-config.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js)
- Lighthouse needs a real Chrome to run; the free route that avoids running one yourself is the PageSpeed Insights API (see question 2). — [PageSpeed Insights API get-started](https://developers.google.com/speed/docs/insights/v5/get-started)

IBM Equal Access accessibility-checker
- Licence Apache-2.0. Integrates with "Selenium, Puppeteer, Playwright, Jest, and Zombie"; can "Scan single or multiple files, directories, or URLs"; outputs JSON, CSV, HTML or XLSX; README lists Node 18. — [IBM accessibility-checker README](https://github.com/IBMa/equal-access/blob/master/accessibility-checker/README.md)

WAVE API (WebAIM)
- Paid hosted API: "$.04/credit" for 250–999 credits ($10 minimum), "$.03/credit" for 1,000–9,999, "$.025/credit" for 10,000+. "All new accounts get 100 free credits." Basic analysis costs 1 credit per page; advanced report types cost 2 or 3. — [WAVE API](https://wave.webaim.org/api/)
- "The API engine evaluates your web page after CSS and JavaScript has been applied", so it is a hosted rendered-DOM check that needs no browser on your side. A stand-alone installable engine is licensed separately. — [WAVE API](https://wave.webaim.org/api/)
- WAVE found 30% of barriers (39% including potential) in the GOV.UK audit. — [GOV.UK accessibility tool audit](https://alphagov.github.io/accessibility-tool-audit/)

### Inferences
- Roughly two-thirds of axe-core's non-deprecated rules have a matching Lighthouse audit (66 automated audits against about 100 non-deprecated axe rules), and nearly all of axe's WCAG A/AA rules appear to be included. This is arithmetic on two summary counts, not a published figure.
- axe-core plus jsdom on fetched HTML is the only free option that runs inside a plain Vercel function with no browser and no third-party quota. It sees only server-rendered HTML (client-rendered SPAs will look empty), cannot do contrast, and any rule depending on layout or computed visibility is suspect. Results must read `incomplete` as well as `violations`.
- WAVE's 100 free credits make it unusable for an app left running unattended for weeks without paying.
- LGPL (pa11y) and MPL (axe-core) are both fine for use as unmodified npm dependencies in a hosted app; neither forces the app's own code open. This is a general reading of the licences, not legal advice.

### Gaps
- No primary source lists which axe rules besides `color-contrast` misbehave in jsdom. Layout-dependent rules (`target-size`, `link-in-text-block`, hidden-content checks) are likely affected but this was not verified.
- IBM checker rule-set names, report levels (violation / potential violation / recommendation / manual) and whether it accepts raw HTML strings without a browser were not in the README fetched; not verified.
- HTML_CodeSniffer's maintenance status and last release date were not verified.
- WAVE API rate and concurrency limits are not stated on its page.
- Not researched: Siteimprove Alfa, QualWeb, Google's Accessibility Scanner, Microsoft Accessibility Insights (axe-based).

## 2. How much of Lighthouse accessibility is available through the free PageSpeed Insights API

### Takeaway
The PageSpeed Insights v5 API accepts `category=ACCESSIBILITY` and returns a full `lighthouseResult` from Google's own Chrome, which gives the complete Lighthouse accessibility category, including rendered-DOM colour contrast, with no browser on Vercel. It is the lowest-effort route to real-browser results; the commonly cited quota is 25,000 requests a day with a free API key.

### Cited Findings
- `runPagespeed` takes a `category` enum with values `ACCESSIBILITY`, `BEST_PRACTICES`, `PERFORMANCE`, `SEO`: "A Lighthouse category to run; if none are given, only Performance category will be run." `strategy` is `DESKTOP` or `MOBILE`. Only `url` is required. — [PageSpeed Insights API runPagespeed reference](https://developers.google.com/speed/docs/insights/rest/v5/pagespeedapi/runpagespeed)
- The response includes a `lighthouseResult` object with `audits`, `categories`, `categoryGroups`, `lighthouseVersion`, `finalUrl` and `configSettings`. An API key is passed as `key=yourAPIKey`. — [PageSpeed Insights API get-started](https://developers.google.com/speed/docs/insights/v5/get-started)
- The accessibility category it would return is the 66 automated plus 10 manual audit refs described above (count via summary). — [Lighthouse default-config.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js)
- Quota: most third-party sources give 25,000 queries per day and 400 per 100 seconds with an API key, heavily throttled without one. — [Addy Osmani on the PSI API](https://dev.to/addyosmani/monitoring-performance-with-the-pagespeed-insights-api-33k7); contradicted on the per-100-seconds figure by [Screaming Frog](https://www.screamingfrog.co.uk/guides/pagespeed-insights-integration) (60 per 100 seconds per user) and [Unlighthouse](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api/rate-limits) (about 240 per minute per project, 60 per 100 seconds per user)
- Lighthouse's accessibility score is a weighted average of applicable audits, so a score is not a pass percentage. — [DebugBear on Lighthouse accessibility](https://www.debugbear.com/blog/lighthouse-accessibility) (secondary source)

### Inferences
- PSI returns Lighthouse's formatted audit output (failing node snippets and selectors per audit), not raw axe results. axe's `incomplete` bucket is not exposed as such, so "needs review" items are mostly lost.
- A single PSI call that also runs the performance category typically takes tens of seconds. Requesting only `ACCESSIBILITY` should be faster, and either fits easily inside the 300-second Hobby limit. Not measured.
- PSI fetches the page from Google's infrastructure, so sites that block Google lab crawlers, require login, or geo-block will fail; the app needs a fallback path (axe-core plus jsdom on fetched HTML is the obvious one).

### Gaps
- Google's own page does not state the quota or that the API is free; the 25,000/day figure is third-party only. Check the Cloud Console quota page for the project.
- Whether `category` can be repeated in one request is not stated in the reference page (it is widely done in practice; not verified here).
- Which Lighthouse version, and therefore which axe-core version, PSI currently runs was not checked.
- The exact share of axe rules included in Lighthouse is my arithmetic, not a published number. Low-authority sources say "40–50 rules", which is lower than the 66 counted from the current config.

## 3. What share of WCAG issues automated tools can detect

### Takeaway
Published figures range from about 13–40% of deliberately planted barriers (GOV.UK, 2018) to 57% of issues by volume (Deque, vendor study, 2021), with 20–30% of WCAG success criteria being the usual criteria-based figure. All sources agree an empty automated report does not mean a page is accessible.

### Cited Findings
- Deque (March 2021): across 2,000+ audits, 13,000+ pages and nearly 300,000 issues, "57.38% of total issues were identified using Deque's automated tests". Coverage is measured by issue volume, not by success criteria. — [Deque Automated Accessibility Coverage Report](https://www.deque.com/automated-accessibility-coverage-report/); [Deque blog](https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues)
- Same report, criteria view: automated issues were found for 16 of the 50 success criteria in WCAG 2.1 AA, which Deque says supports the commonly cited 20–30% figure. The top five issue categories made up over 78% of all issues. — [Deque Automated Accessibility Coverage Report](https://www.deque.com/automated-accessibility-coverage-report/)
- GOV.UK (results last updated 13 April 2018): 142 deliberate barriers on one page, 13 tools. Barriers found: SortSite 40%, Tenon 34%, AChecker 31%, WAVE 30%, aXe 29%, Siteimprove 29%, ASLint 28%, FAE 28%, Asqatasun 25%, HTML_CodeSniffer 20%, EIII 17%, Google ADT 17%, Nu Html Checker 13%. Counting "potential barriers" too, the best was FAE at 50%. — [GOV.UK accessibility tool audit](https://alphagov.github.io/accessibility-tool-audit/)
- WebAIM Million 2026 (February 2026 scan of the top one million home pages, using the WAVE stand-alone API on the rendered DOM): 95.9% of home pages had detected WCAG 2 failures, averaging 56.1 errors per page. — [WebAIM Million](https://webaim.org/projects/million/)
- Six failure types account for 96% of all detected errors: low-contrast text 83.9% of home pages, missing image alt text 53.1%, missing form input labels 51%, empty links 46.3%, empty buttons 30.6%, missing document language 13.5%. — [WebAIM Million](https://webaim.org/projects/million/)
- "All automated tools, including WAVE, have limitations—not all conformance failures can be automatically detected" and "Absence of detected errors does not indicate that a page is accessible or conformant." — [WebAIM Million](https://webaim.org/projects/million/)

### Inferences
- The Deque and GOV.UK numbers are not in conflict: one counts real-world issue volume (dominated by a few repetitive, machine-detectable failures), the other counts distinct planted barrier types. An honest product claim is "catches the most common machine-detectable failures", not a WCAG percentage.
- Five of the six WebAIM top failures (alt text, labels, empty links, empty buttons, document language) are detectable from static HTML. The most common one, low contrast on 83.9% of pages, is exactly the one axe-core cannot do in jsdom. That makes a rendered-DOM source (PSI or a real browser) worth the effort for contrast alone.
- The GOV.UK figures are eight years old and tool versions have moved on; aXe's 29% then is not its coverage now.

### Gaps
- No independent (non-vendor) replication of Deque's 57% figure was found.
- No newer GOV.UK re-run of the tool audit was found.

## 4. Headless Chrome on Vercel serverless in 2026, and free hosted browser alternatives

### Takeaway
Yes, it is feasible on Hobby in principle: Vercel publishes an official guide and template using `puppeteer-core` with `@sparticuz/chromium-min`, and Hobby functions now get 2 GB / 1 vCPU and 300 seconds under Fluid compute. The risks are the 250 MB bundle limit, a cold start that downloads and decompresses Chromium, and version-pinning breakage; hosted free tiers exist but are small (Cloudflare 10 minutes a day, Browserless 1,000 units a month).

### Cited Findings

Vercel limits (docs last updated 24 Aug 2026)
- Hobby: memory "2 GB / 1 vCPU" default and maximum; max duration "300s default and maximum" with Fluid compute. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Bundle size: 250 MB uncompressed for Node. "Large functions" (beta) allow up to 5 GB, require Fluid compute with Active CPU, and "New projects are eligible for large functions by default"; existing projects opt in with `VERCEL_SUPPORT_LARGE_FUNCTIONS=1`. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Request and response body limit 4.5 MB (not applied to streamed responses); 1,024 file descriptors shared across concurrent executions. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- The docs name "Puppeteer with its bundled Chromium" as a common cause of exceeding the size limit. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)

Vercel's own Puppeteer guide (published 3 Nov 2025, updated 10 Nov 2025)
- Recommends `puppeteer-core` plus `@sparticuz/chromium-min` because full `puppeteer` does not fit the 250 MB limit, and links a "Puppeteer on Vercel" template. — [Vercel KB: Deploying Puppeteer with Next.js](https://vercel.com/kb/guide/deploying-puppeteer-with-nextjs-on-vercel); [template](https://vercel.com/templates/next.js/puppeteer-on-vercel)

@sparticuz/chromium
- Licence MIT. Version numbers track the Chromium major version. — [Sparticuz/chromium README](https://github.com/Sparticuz/chromium/blob/master/README.md)
- "The -min package does NOT include the Chromium Brotli files"; you supply a location or a remote pack tar URL. The full package's `chromium.br` is "over 50 MB"; the uncompressed binary is about 130.6 MiB. — [Sparticuz/chromium README](https://github.com/Sparticuz/chromium/blob/master/README.md)
- Cold start: "On the first run, `@sparticuz/chromium` will download the pack tar file, untar the files to `/tmp/chromium-pack`, and then decompress the `chromium` binary to `/tmp/chromium`"; warm starts reuse it. Brotli inflation alone is about 0.6–0.8 s. — [Sparticuz/chromium README](https://github.com/Sparticuz/chromium/blob/master/README.md)
- Memory: "You should allocate at least 512 MB of RAM to your instance; however, 1600 MB (or more) is recommended." — [Sparticuz/chromium README](https://github.com/Sparticuz/chromium/blob/master/README.md)
- The npm package ships x64 binaries only; arm64 is available from v135 as release artifacts for use with `-min`. — [Sparticuz/chromium README](https://github.com/Sparticuz/chromium/blob/master/README.md)
- Known issues listed: no system fonts (only Open Sans bundled), Chromium timeouts or failures on close, `Target.closed` errors with `BrowserContext`, and the bundler error `The input directory "/var/task/bin" does not exist`, fixed by marking the package external. With `playwright-core`, `/tmp` can fill across warm invocations unless a unique `--user-data-dir` is used and removed. — [Sparticuz/chromium README](https://github.com/Sparticuz/chromium/blob/master/README.md)

Community breakage reports (single-source, lower confidence)
- A function measured at 57.43 MB failed until Chromium was fetched remotely the way `chromium-min` does. — [DEV: Next.js HTML-to-PDF with Puppeteer on Vercel](https://dev.to/harshvats2000/creating-a-nextjs-api-to-convert-html-to-pdf-with-puppeteer-vercel-compatible-16fc)
- A `libnspr4.so` missing-library error on newer Node runtimes is reported, with `AWS_LAMBDA_JS_RUNTIME=nodejs22.x` as a fix. — [DEV: fixing Chromium on Vercel / libnspr4.so](https://dev.to/qudratullahdev/how-to-fix-chromium-on-vercel-a-complete-guide-to-solving-the-libnspr4so-error-4i9j)

Hosted browser APIs
- Cloudflare Browser Rendering, Workers Free plan: "10 minutes per day" of browser time and 3 concurrent browsers. Paid: 10 hours a month then $0.09 per hour. — [Cloudflare Browser Rendering pricing](https://developers.cloudflare.com/browser-rendering/pricing/)
- Cloudflare's REST API is described as "HTTP endpoints for one-off requests or external integration", authenticated with a custom API token, with endpoints including `/content` (rendered HTML), `/screenshot`, `/snapshot`, `/scrape`, `/links`, `/markdown` and `/accessibilityTree`. — [Cloudflare Browser Rendering REST API](https://developers.cloudflare.com/browser-rendering/rest-api/)
- Browserless free plan: 1,000 units a month, where a unit is "a block of browser time of up to 30 seconds per browser connection"; 2 concurrent browsers; 2-minute max session. Cheapest paid plan $25 a month billed annually. — [Browserless pricing](https://www.browserless.io/pricing)
- Browserbase free tier: 1 browser hour a month; concurrency reported as 1 in June 2026 and 3 in September 2026. — [agentdeals.dev Browserbase listing](https://agentdeals.dev/vendor/browserbase) (aggregator; not confirmed on the vendor's site)

### Inferences
- The Vercel docs still say the listed Fluid environment variables (`AWS_EXECUTION_ENV`, `AWS_LAMBDA_FUNCTION_NAME` and others) are not accessible under Fluid compute. `@sparticuz/chromium` historically used Lambda environment detection to set up its library paths, which fits the `libnspr4.so` reports. Expect to spend debugging time here; use Vercel's template rather than assembling it by hand.
- `chromium-min` pulling a roughly 60 MB pack from a remote URL on every cold start makes cold starts slow (several seconds plus download) and adds an external dependency that can break an unattended app. Hosting the pack in the app's own `public/` folder or blob storage removes the GitHub dependency.
- With 2 GB and 300 s, one axe-core run per request in headless Chrome fits comfortably. Memory, not time, is the constraint if several pages are audited in parallel in one invocation.
- Cloudflare's `/content` endpoint returns rendered HTML, which could be fed to axe-core plus jsdom to cover client-rendered sites, but that still gives no contrast results. `/accessibilityTree` is a different thing from an audit. 10 minutes a day is a few dozen page loads.
- Browserless's 1,000 units is on the order of 1,000 short page audits a month over a WebSocket from `puppeteer-core`, which avoids bundling Chromium at all. It is a quota that can run out mid-month on an unattended app.
- Ranking for a weekend build on Hobby: PSI API first (zero infrastructure), axe-core plus jsdom as the always-available fallback, self-hosted Chromium only if raw axe output with `incomplete` items is needed.

### Gaps
- No measured cold-start time for Chromium on Vercel Hobby in 2026 was found; the "several seconds" estimate is mine.
- Whether Hobby projects specifically get the 5 GB large-functions beta is not stated; the docs say only "new projects" and that Active CPU must be enabled.
- Vercel's guide gives no pinned package versions; the current working `puppeteer-core` / `@sparticuz/chromium-min` pair was not verified.
- Whether Hobby's fair-use terms permit a public scraping-style tool was not checked. Hobby is restricted to non-commercial use; confirm against Vercel's terms.
- Cloudflare REST API free-plan rate limits and whether scripts can be injected and evaluated through the REST endpoints were not stated on the pages read.
- Browserbase figures come from an aggregator and conflict between dates.

## 5. LLMs for explaining, prioritising, or judging what automated tools cannot

### Takeaway
There is real published work showing LLMs catch semantic failures that rule engines miss (alt-text quality, link purpose, language of parts), but the same literature reports hallucinated issues and unstable output. The supported use is an LLM that explains and ranks deterministic findings and flags "possible" semantic issues as advisory, not one that issues pass/fail verdicts.

### Cited Findings
- López-Gil and Pereira, "Turning manual web accessibility success criteria into automatic: an LLM-based approach", Universal Access in the Information Society (accepted Feb 2024, published March 2024): tested WCAG 1.1.1 Non-text Content, 2.4.4 Link Purpose (In Context) and 3.1.2 Language of Parts. Existing automated evaluators often missed or only warned on these; the LLM-based scripts reached 87.18% detection across the test cases. The authors say more test cases and content types are needed. — [Springer, DOI 10.1007/s10209-024-01108-z](https://link.springer.com/10.1007/s10209-024-01108-z) (figure taken from search snippets of the abstract; full text is behind a login redirect and was not read)
- Aljedaani and Mollik, "Large Language Models for Web Accessibility: A Systematic Literature Review" (arXiv May 2026, accepted at W4A 2026): reviews 38 peer-reviewed studies. Most apply LLMs to "text-centric and structurally explicit accessibility tasks", "predominantly rely on general-purpose LLMs and prompt-based interactions", and "evaluation practices vary widely and often lack direct involvement of users with disabilities". Missing or vague alt text is the most frequently addressed issue. — [arXiv 2605.13873](https://arxiv.org/abs/2605.13873)
- Andruccioli et al. (Big Data and Cognitive Computing 9(10), 247, 2025): an LLM flagged violations static analysers miss in dynamically generated HTML but also produced false positives the authors call hallucinated issues. — [Andruccioli et al., via University of Bologna repository](https://cris.unibo.it/retrieve/9ef136dd-78cf-4fad-8eae-a08e1ac3b6c1/BDCC-09-00247-v2%20%281%29.pdf) (from search snippet; paper not read in full)
- Paternò et al. (CHItaly 2025) propose LLM support for automated WCAG validation and note earlier LLM work showed a tendency to hallucinate. — [CHItaly 2025 paper, CNR repository](https://iris.cnr.it/retrieve/af8db3e4-a656-4e49-ab4f-989e0f1e32c2/CHItaly2025_paper_LLM-accessibility-published-openaccess.pdf) (from search snippet)
- Baseline tools disagree with each other too: on the same GPT-3.5-generated sites AChecker reported 296 violations and WAVE 572. — [search summary of Aljedaani et al. 2024, via arXiv 2501.03572 related work](https://arxiv.org/html/2501.03572v1) (secondary; original not read)
- Vendor commentary argues ChatGPT cannot perform a full audit; it offers no controlled measurements and has a commercial interest. — [accessible.org](https://accessible.org/chatgpt-audit-website-accessibility/)

### Inferences
- The three criteria López-Gil and Pereira tested map directly onto what a text-only LLM can judge from HTML: whether alt text is a filename or placeholder, whether link text like "click here" is meaningful in context, whether heading order is logical. Whether alt text actually describes the image needs a vision model and the image bytes, which costs more per page and was the weakest area in the benchmarks surfaced.
- To contain hallucination: pass the LLM only elements extracted by code (the img/alt pairs, link texts, heading outline), require it to quote the element it is judging, label its output as "suggested review" separately from deterministic failures, and never let it change a score.
- Using the LLM to rewrite axe or Lighthouse findings into plain language and order them by user impact is the lowest-risk use, because the facts come from the rule engine. No study measuring this specific use was found.

### Gaps
- Could not read the full López-Gil and Pereira paper. A second figure from search snippets (accuracy "0% to 59%" on passing samples and "0% for the intentional failures") appears to describe the baseline tools rather than the LLM; this could not be confirmed.
- Hinderks et al. (2025) compared GPT-4o with Lighthouse (Lighthouse at a 24% detection rate) but the GPT-4o figure was not recoverable from snippets.
- No study was found that measures LLM precision and false-positive rate against axe and WAVE on the same real-world pages.
- No open-source project doing LLM-based triage of axe results was verified; several "accessibility agent" skill packages appeared in search results but were not examined.
- A claim that an LLM caught 38% of what a scanner finds on mobile apps could not be traced to a primary source.

## 6. Per-option summary: licence, cost, limits, Vercel-serverless fit, reliability

### Takeaway
Three options run on Vercel Hobby at zero cost: the PageSpeed Insights API (real-browser Lighthouse results, external quota), axe-core with jsdom (in-process, no contrast, static HTML only), and self-hosted Chromium via `@sparticuz/chromium-min` (full axe, highest fragility).

### Cited Findings

| Option | Licence | Cost / free tier | Needs real browser | Runs on Vercel serverless | Source |
|---|---|---|---|---|---|
| PageSpeed Insights API, `category=ACCESSIBILITY` | Google API | Free; about 25,000/day with key (third-party figure) | Google runs it | Yes, plain HTTPS call | [API reference](https://developers.google.com/speed/docs/insights/rest/v5/pagespeedapi/runpagespeed); [quota, third-party](https://dev.to/addyosmani/monitoring-performance-with-the-pagespeed-insights-api-33k7) |
| axe-core + jsdom | MPL-2.0 | Free | No, but "limited support"; `color-contrast` does not work | Yes, pure JS | [axe-core README](https://github.com/dequelabs/axe-core/blob/develop/README.md) |
| axe-core in headless Chrome (`puppeteer-core` + `@sparticuz/chromium-min`) | MPL-2.0 + MIT | Free | Yes | Yes, per Vercel's guide; 250 MB limit, 2 GB RAM, 300 s on Hobby | [Vercel KB guide](https://vercel.com/kb/guide/deploying-puppeteer-with-nextjs-on-vercel); [Vercel limits](https://vercel.com/docs/functions/limitations) |
| pa11y 10 | LGPL-3.0-only | Free | Yes (Puppeteer ^25, Node 22.13+) | Only with the Chromium setup above | [pa11y README](https://github.com/pa11y/pa11y/blob/main/README.md) |
| HTML_CodeSniffer | BSD-3-Clause | Free | No; README shows a JSDom server-side example | Yes in principle | [HTML_CodeSniffer README](https://github.com/squizlabs/HTML_CodeSniffer/blob/master/README.markdown) |
| IBM Equal Access accessibility-checker | Apache-2.0 | Free | Integrates via Puppeteer, Playwright, Selenium | Only with the Chromium setup above | [IBM README](https://github.com/IBMa/equal-access/blob/master/accessibility-checker/README.md) |
| WAVE API | Proprietary | 100 free credits, then $0.025–$0.04 per credit | WebAIM runs it | Yes, plain HTTPS call | [WAVE API](https://wave.webaim.org/api/) |
| Cloudflare Browser Rendering REST | Proprietary | Free plan: 10 browser-minutes/day, 3 concurrent | Cloudflare runs it | Yes, plain HTTPS call with API token | [pricing](https://developers.cloudflare.com/browser-rendering/pricing/); [REST API](https://developers.cloudflare.com/browser-rendering/rest-api/) |
| Browserless | Proprietary | Free plan: 1,000 units/month (30 s each), 2 concurrent, 2-minute sessions | Browserless runs it | Yes, `puppeteer-core` over WebSocket | [Browserless pricing](https://www.browserless.io/pricing) |

### Inferences
- Reliability for an unattended app, best to worst: axe-core plus jsdom (no external dependency), PSI API (Google-run, generous quota, but fails on sites that block it), hosted browser free tiers (quota exhaustion), self-hosted Chromium on Vercel (cold starts, version drift, library errors).
- A two-layer design covers the gaps cheaply: call PSI for the rendered-DOM audit including contrast, and run axe-core plus jsdom on the fetched HTML both as fallback and to obtain axe's raw `incomplete` items for the LLM to explain.

### Gaps
- None of these options was run during this research; all fit and reliability judgements are from documentation, not tests.
- PSI response time for an accessibility-only request and its failure rate on bot-protected sites were not measured.
