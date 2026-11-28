# Performance and SEO audit steps: prior art (as of 2026-11-11)

Method note: findings marked "direct probe" are commands I ran on 2026-11-11 against the live endpoint or the npm registry; the cited URL is the endpoint probed. Everything else comes from the linked page. Anything I could not source is under Gaps, not Cited Findings.

## Google PageSpeed Insights API v5: categories, one-call usage, size and latency, quota, terms, failure modes, screenshot

### Takeaway
PSI v5 returns exactly four Lighthouse categories (performance, accessibility, best-practices, seo; PWA was removed in May 2024) and all four can be requested in one GET by repeating `category=`. It is the only way to get a real Lighthouse run without shipping Chromium, but it must be called with your own API key: keyless calls hit a shared Google project whose daily quota was already exhausted when I tested, and Google does not publish the quota numbers in its docs.

### Cited Findings
- Endpoint is `GET https://www.googleapis.com/pagespeedonline/v5/runPagespeed`; `url` is the only required parameter. — [PSI runPagespeed reference](https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed)
- `category` accepts `accessibility`, `best-practices`, `performance`, `seo`. "If none are given, only Performance category will be run." PWA is not listed. — [PSI runPagespeed reference](https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed)
- `strategy` accepts `desktop` and `mobile`; the reference states desktop is the default. Other parameters: `locale`, `utm_campaign`, `utm_source`. — [PSI runPagespeed reference](https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed)
- Multiple categories in one call are requested by repeating the parameter: `...&category=performance&category=accessibility`. The official reference does not document repetition; this comes from a third-party guide. — [Unlighthouse PSI API guide](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api)
- Top-level response fields: `captchaResult`, `kind`, `id`, `loadingExperience`, `originLoadingExperience`, `lighthouseResult`, `analysisUTCTimestamp`, `version`. `lighthouseResult` holds `requestedUrl`, `finalUrl`, `lighthouseVersion`, `userAgent`, `fetchTime`, `environment`, `runWarnings`, `configSettings`, `audits`, `categories`, `categoryGroups`, `runtimeError`, `timing`, `i18n`. — [PSI runPagespeed reference](https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed)
- PWA category was removed from the API on 10 May 2024 with the Lighthouse 12.0 update ("breaking changes"). PSI and the API moved to Lighthouse 13.0 on 20 Oct 2025; that is the newest release-note entry. On 5 Dec 2024 the CPU throttling factor was adjusted, raising mobile lab TBT scores. — [PSI release notes](https://developers.google.com/speed/docs/insights/release_notes)
- The get-started page carries a notice with no date: "We plan to discontinue including real-world data from the Chrome User Experience Report in this API." It points to the CrUX API and CrUX History API instead. — [PSI get started](https://developers.google.com/speed/docs/insights/v5/get-started); a web search found no announcement or removal date for this, and the release notes do not mention it — [PSI release notes](https://developers.google.com/speed/docs/insights/release_notes)
- API key: the official page says only that "After you have an API key, your application can append the query parameter `key=yourAPIKey` to all request URLs"; its JavaScript example omits the key. It does not say a key is required and states no quota. — [PSI get started](https://developers.google.com/speed/docs/insights/v5/get-started)
- Direct probe, keyless, 2026-11-11, three calls a few minutes apart: HTTP 429 in under 1 second, body `"Quota exceeded for quota metric 'Queries' and limit 'Queries per day' of service 'pagespeedonline.googleapis.com' for consumer 'project_number:583797351490'"`, status `RESOURCE_EXHAUSTED`. Keyless traffic is billed to one shared Google project, and that project's per-day quota was spent. — [PSI endpoint](https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://example.com)
- Quota with a key, per third-party guide (not in Google's docs): 25,000 queries per day per Google Cloud project, about 240 per minute per project; the same page also lists 60 per 100 seconds per key and cites a Google Cloud default of 400 per 100 seconds without reconciling them. Daily quota resets at midnight Pacific. Increases need manual Google review. — [Unlighthouse PSI rate limits](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api/rate-limits)
- The API sends no `X-RateLimit-*` headers; 429 is the documented rate-limit signal; HTTP 500 is reported anecdotally as undocumented per-origin throttling after sustained use, with advice to wait 60 to 180 seconds. — [Unlighthouse PSI rate limits](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api/rate-limits)
- Full responses can be "up to several MBs"; restricting categories reduces size. — [Unlighthouse PSI API guide](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api)
- Test environment per third-party guide: Google data centres (Oregon, South Carolina, Netherlands, Taiwan) picked from the caller's IP; mobile emulates a Moto G4 on slow 4G with CPU throttling; desktop is unthrottled wired. — [Unlighthouse PSI API guide](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api)
- Any Lighthouse error fails the whole request, so field data is lost too when the lab run fails (Lighthouse maintainer comment). Intermittent HTTP 500 that succeeds on a later retry is reported by users. — [Lighthouse issue 15989](https://www.github.com/GoogleChrome/lighthouse/issues/15989)
- `FAILED_DOCUMENT_REQUEST` ("Lighthouse was unable to reliably load the page you requested") means no response was received, not an HTTP error status; sites that block Google's fetcher (403, `ERR_ACCESS_DENIED`) trigger it. — [DebugBear test errors](https://www.debugbear.com/docs/test-errors)
- `NO_FCP` is reported when nothing paints; one guide ties it to a 15-second timeout. — [woorkup NO_FCP guide](https://woorkup.com/lighthouse-returned-error-no_fcp/)
- Screenshot: Lighthouse's default config includes a `final-screenshot` audit (in the performance category, weight 0, hidden group) and a `FullPageScreenshot` artifact gatherer; `full-page-screenshot` is not an audit. Direct probe of the file confirmed both lines. — [Lighthouse default-config.js](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js)
- A 2020 sample PSI v5 response shows `final-screenshot` carrying `data:image/jpeg;base64,...`. — [Addy Osmani, The PageSpeed Insights API](https://addyosmani.com/blog/pagespeed-insights-api/)
- Best-practices category audits in current Lighthouse main: `is-on-https` (5), `redirects-http` (1), `geolocation-on-start` (1), `notification-on-start` (1), `paste-preventing-inputs` (3), `image-aspect-ratio` (1), `image-size-responsive` (1), `doctype` (1), `charset` (1), `deprecations` (5), `third-party-cookies` (5), `errors-in-console` (1), `inspector-issues` (1), plus unweighted `csp-xss`, `has-hsts`, `origin-isolation`, `clickjacking-mitigation`, `trusted-types-xss`, `baseline`, `js-libraries`, `valid-source-maps`. — [Lighthouse default-config.js](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js)
- Lighthouse main now also defines a fifth category, `agentic-browsing` (audits such as `llms-txt`, `agent-accessibility-tree`, `ard-schema`). The PSI reference does not list it as a `category` value. — [Lighthouse default-config.js](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js); [PSI runPagespeed reference](https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed)
- npm `lighthouse` latest is 13.6.0 (2026-10-27), Apache-2.0, 19 MB unpacked. The old `psi` wrapper is 4.1.0 from 2021-01-07 (stale). Direct probe. — [npm registry: lighthouse](https://registry.npmjs.org/lighthouse); [npm registry: psi](https://registry.npmjs.org/psi)

### Inferences
- A public, anonymous-trigger app cannot rely on keyless PSI. It needs a server-side key in an env var, and the per-project daily quota becomes the app's global budget, so each visitor run should cost one PSI call (all four categories, one strategy) and the app needs its own per-IP throttle.
- PSI covers the accessibility and best-practices steps as well as performance and SEO, so one call can feed several audit steps; a PSI failure then takes all of them down together. The cheerio-based SEO checks below are independent of PSI and can still render when PSI fails.
- Because any Lighthouse error fails the whole response, the PSI step needs a timeout, one retry, and a degraded "lab data unavailable" state rather than failing the run.
- Given the discontinuation notice, do not build on `loadingExperience`; fetch field data from the CrUX API directly.
- A "several MB" response must not be proxied to the browser whole on Vercel (4.5 MB body limit); extract scores and failing audits server-side. Dropping `final-screenshot`, `screenshot-thumbnails` and `fullPageScreenshot` removes the base64 bulk.
- Mobile is the strategy to request explicitly; do not depend on the default.

### Gaps
- Official quota numbers: Google's docs state none. 25,000/day and 240/minute are third-party figures; the real values are whatever the Cloud Console quota page shows for the project. Not verified with a keyed project.
- Typical latency and exact response size with all four categories: my measurement attempt was blocked by the keyless 429. No source gave a figure. From general experience a keyed run takes roughly 10 to 40 seconds, but that is unverified here; measure with a key before fixing timeouts.
- Whether the current response still includes `lighthouseResult.fullPageScreenshot` and the exact path and format of the screenshot: not verified against a live response. The release notes mention a screenshot-related change dated 14 March 2023 that I did not read in detail.
- Terms of use specific to PSI: none found on the PSI pages. The general Google APIs Terms of Service presumably apply; I did not read them for caching or display restrictions.
- Whether the default strategy is really desktop (reference page says so; older documentation and many guides say mobile). Pass `strategy` explicitly.
- Whether PSI accepts `category=agentic-browsing`: not tested.
- Timing of the CrUX field-data removal from PSI: no date found.

## Chrome UX Report (CrUX) API: what it adds, quota, coverage gaps

### Takeaway
CrUX adds real-user p75 Core Web Vitals (LCP, INP, CLS, FCP, TTFB) for an origin or URL, free, 150 queries/minute, but it requires an API key and returns 404 for any site below an undisclosed popularity threshold, which will be most small-business sites.

### Cited Findings
- Endpoint `POST https://chromeuxreport.googleapis.com/v1/records:queryRecord?key=...`; key required; free; 150 queries per minute per Google Cloud project; no daily limit stated; extra quota cannot be purchased. — [CrUX API docs](https://developer.chrome.com/docs/crux/api)
- Direct probe without a key: HTTP 403 `PERMISSION_DENIED`, "Method doesn't allow unregistered callers". — [CrUX endpoint](https://chromeuxreport.googleapis.com/v1/records:queryRecord)
- Metrics: `largest_contentful_paint`, `interaction_to_next_paint`, `cumulative_layout_shift`, `first_contentful_paint`, `experimental_time_to_first_byte`, `round_trip_time`, `navigation_types`, LCP resource type and subparts, `form_factors`; delivered as 3-bin histograms and p75. Query by `origin` or `url`, with `formFactor` PHONE, DESKTOP or TABLET. — [CrUX API docs](https://developer.chrome.com/docs/crux/api)
- Data is a 28-day rolling window, about two days behind, refreshed daily around 04:00 UTC, best effort with no SLA. The API does not follow redirects; it only applies basic URL normalisation. — [CrUX API docs](https://developer.chrome.com/docs/crux/api)
- No data returns HTTP 404 "chrome ux report data not found"; this also happens when the origin has too few samples. Common cause is querying the wrong scheme or `www` variant. — [How to use the CrUX API](https://developer.chrome.com/docs/crux/guides/crux-api)
- Eligibility: page must be publicly discoverable (200 status, no `noindex` header or meta) and "sufficiently popular"; "An exact number is not disclosed." — [CrUX methodology](https://developer.chrome.com/docs/crux/methodology)
- Only users with usage statistics enabled, history sync on and no sync passphrase are counted. Chrome on iOS, Android WebView and other Chromium browsers such as Edge are excluded. — [CrUX methodology](https://developer.chrome.com/docs/crux/methodology)
- `crux-api` npm wrapper: MIT, 4.1.0 published 2026-04-07, zero dependencies; returns null on 404 and retries on 429. Direct probe for version. — [npm registry: crux-api](https://registry.npmjs.org/crux-api); [treosh/crux-api](https://github.com/fit-vitals/crux-api)

### Inferences
- CrUX is one `fetch`, no library needed, and runs in a serverless function in well under a second because there is no lab run.
- Treat 404 as a normal outcome ("not enough real-user traffic to measure"), and query the final URL's origin after redirects. A 404 is itself a weak low-traffic signal the report can state.
- Call order: URL-level first, then fall back to origin-level; both are cheap against 150/minute.
- CrUX is optional for a weekend build; the lab score from PSI answers the performance step on its own.

### Gaps
- What share of small sites have no CrUX record: no figure found.
- CrUX History API and the rank-magnitude field (BigQuery only, as far as I know): not researched.
- Whether one API key can be enabled for both PSI and CrUX in one project: expected, not verified.

## What Lighthouse's SEO category covers and misses

### Takeaway
Lighthouse SEO is ten weighted single-page checks dominated by "is the page blocked from indexing"; it does not look at sitemaps, Open Graph, headings, structured data validity, internal link graph or anything site-wide. Those are the checks to build with a plain HTML fetch.

### Cited Findings
- SEO category audit refs in current Lighthouse main (direct probe of the file): `is-crawlable` (weight 93/23, about 4.04), `document-title` (1), `meta-description` (1), `http-status-code` (1), `link-text` (1), `crawlable-anchors` (1), `robots-txt` (1), `image-alt` (1), `hreflang` (1), `canonical` (1), and `structured-data` (weight 0, manual). — [Lighthouse default-config.js](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js)
- `meta-description` only checks that a non-empty `<meta name=description>` exists; "Lighthouse doesn't evaluate the quality of your description." Structured data is a manual audit that is not scored. — [Lighthouse meta-description audit](https://developer.chrome.com/docs/lighthouse/seo/meta-description)
- Coverage against the checklist in the brief, derived from the audit list above — [Lighthouse default-config.js](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js):

| Check | Lighthouse SEO |
|---|---|
| Indexability (noindex meta/header, robots.txt block of the page) | Yes, `is-crawlable` |
| HTTP status of the page | Yes, `http-status-code` |
| robots.txt | Syntax validity only, `robots-txt` |
| sitemap.xml | No |
| Canonical | Validity of `rel=canonical` only, `canonical` |
| hreflang | Validity of codes only, `hreflang` |
| Title, meta description | Presence only |
| Open Graph / Twitter cards | No |
| Heading structure | Not in SEO (accessibility has heading-order checks) |
| Structured data | Manual, unscored; no validation |
| Internal links | Only `crawlable-anchors` and `link-text`; no broken-link or link-graph check |
| Image alt | Yes, `image-alt` |
| Mobile viewport / tap targets | No longer in the SEO audit list |

### Inferences
- A page can score 100 on Lighthouse SEO with no sitemap, no Open Graph tags, a 5-character title, duplicate H1s and broken JSON-LD. The app's own SEO step should report those and use the Lighthouse SEO score only as one line.
- Every missed check except rendered-DOM ones is obtainable from three or four plain fetches: the page HTML, `/robots.txt`, the sitemap, and HEAD requests on a sample of internal links.
- Lighthouse evaluates the rendered DOM; a cheerio fetch sees server HTML only. Disagreement between the two (title present in Lighthouse, absent in raw HTML) is itself a finding: the site depends on client-side rendering for SEO-critical tags.

### Gaps
- Exact rules inside each audit (for example what `canonical` rejects) were not read from source.
- Whether PSI's deployed Lighthouse 13.0 has the same SEO list as main (13.6.0): assumed, not verified against a live response.

## Open-source SEO auditors and libraries usable from Node.js without a headless browser

### Takeaway
There is no maintained, browserless, all-in-one SEO auditor worth adopting; the practical stack is `cheerio` plus two or three small MIT parsers (`robots-parser`, a sitemap fetcher, optionally `open-graph-scraper`), with the check logic written by hand. Unlighthouse and Lighthouse itself need Chromium and do not fit this deployment.

### Cited Findings
Versions, dates and licences below are direct probes of the npm registry on 2026-11-11 (`https://registry.npmjs.org/<name>`).

| Package | Licence | Latest / published | What it does | Browser needed |
|---|---|---|---|---|
| [cheerio](https://registry.npmjs.org/cheerio) | MIT | 1.2.0 / 2026-01-23 | jQuery-style HTML parsing; base for title, meta, canonical, hreflang, headings, links, JSON-LD script extraction | No |
| [htmlparser2](https://registry.npmjs.org/htmlparser2) | MIT | 12.0.0 / 2026-03-20 | Fast streaming HTML/XML parser (cheerio's engine; also parses sitemap XML) | No |
| [parse5](https://registry.npmjs.org/parse5) | MIT | 8.1.1 / 2026-11-07 | Spec-compliant HTML parser | No |
| [linkedom](https://registry.npmjs.org/linkedom) | ISC | 0.18.15 / 2026-11-01 | Lightweight DOM, alternative to jsdom | No |
| [robots-parser](https://registry.npmjs.org/robots-parser) | MIT | 3.0.1 / 2023-02-21 | Parses robots.txt; allow/disallow per user agent, sitemap lines; zero deps | No |
| [sitemapper](https://registry.npmjs.org/sitemapper) | MIT | 4.1.6 / 2026-05-10 | Fetches and flattens sitemap.xml and sitemap indexes into URL lists | No |
| [sitemap](https://registry.npmjs.org/sitemap) | MIT | 10.0.0 / 2026-10-19 | Sitemap generator with a streaming parser | No |
| [open-graph-scraper](https://registry.npmjs.org/open-graph-scraper) | MIT | 6.13.0 / 2026-10-29 | Fetches a URL or takes HTML; returns Open Graph and Twitter card fields | No |
| [metascraper](https://registry.npmjs.org/metascraper) | MIT | 5.58.6 / 2026-11-08 | Rule-based unified metadata (title, description, image, author, date) | No |
| [unfurl.js](https://registry.npmjs.org/unfurl.js) | ISC | 6.4.0 / 2024-02-13 | OG, Twitter card, oEmbed metadata | No |
| [seo-analyzer](https://registry.npmjs.org/seo-analyzer) | MIT | 3.2.0 / 2024-04-18 | Six rules, see below | No (DOM library) |
| [@adobe/structured-data-validator](https://registry.npmjs.org/@adobe%2fstructured-data-validator) | Apache-2.0 | 1.7.0 / 2026-02-25 | Validates extracted structured data, see below | No |
| [schema-dts](https://registry.npmjs.org/schema-dts) | Apache-2.0 | 2.1.0 / 2026-10-02 | TypeScript types for schema.org JSON-LD (compile-time only, not a validator) | No |
| [structured-data-testing-tool](https://registry.npmjs.org/structured-data-testing-tool) | ISC | 4.5.0 / 2020-03-11 | JSON-LD/microdata/RDFa tester with presets; unmaintained since 2020 | No |
| [web-auto-extractor](https://registry.npmjs.org/web-auto-extractor) | MIT | 1.0.17 / 2017-09-21 | Extracts JSON-LD, microdata, RDFa; original is abandoned | No |
| [microdata-node](https://registry.npmjs.org/microdata-node) | MIT | 2.0.0 / 2020-05-11 | Microdata to JSON; stale | No |
| [linkinator](https://registry.npmjs.org/linkinator) | MIT | 8.1.0 / 2026-08-29 | Broken-link checker, crawls and checks status codes | No |
| [broken-link-checker](https://registry.npmjs.org/broken-link-checker) | MIT | 0.7.8 / 2018-03-13 | Broken-link checker; abandoned | No |
| [html-validate](https://registry.npmjs.org/html-validate) | MIT | 11.21.0 / 2026-11-09 | Offline HTML validator (heading order, duplicate IDs, required attributes); 11 MB unpacked | No |
| [tldts](https://registry.npmjs.org/tldts) | MIT | 7.4.19 / 2026-10-20 | Registrable-domain parsing, for internal vs external link classification | No |
| [unlighthouse](https://registry.npmjs.org/unlighthouse) | MIT | 0.19.1 / 2026-10-03 | Site-wide Lighthouse crawler and UI | Yes, runs Chrome locally |
| [lighthouse](https://registry.npmjs.org/lighthouse) | Apache-2.0 | 13.6.0 / 2026-10-27 | The auditor itself | Yes |
| [@sparticuz/chromium](https://registry.npmjs.org/@sparticuz%2fchromium) | MIT | 153.0.0 / 2026-09-11 | Chromium build for serverless; 70 MB unpacked | Is the browser |
| [sitespeed.io](https://registry.npmjs.org/sitespeed.io) | MIT | 42.10.0 / 2026-10-23 | Performance test suite | Yes |
| [yellowlabtools](https://registry.npmjs.org/yellowlabtools) | GPL-2.0 | 3.0.1 / 2023-11-07 | Front-end quality audit | Yes |
| [pa11y](https://registry.npmjs.org/pa11y) | LGPL-3.0-only | 10.0.0 / 2026-08-28 | Accessibility test runner | Yes |

- `seo-analyzer` ships six rules: title length, img alt, anchor rel, required base meta tags, required social meta tags, canonical link. Inputs: URLs, HTML files, folders, SPA build folder, raw HTML string. 9 open issues and 7 open PRs; releases section empty. — [maddevsio/seo-analyzer](https://github.com/maddevsio/seo-analyzer)
- `@adobe/structured-data-validator` validates "according to Schema.org specifications and Google Rich Results requirements"; input is the output format of `@marbec/web-auto-extractor` (JSON-LD, microdata, RDFa); usage examples fetch the current schema.org JSON-LD definition file and pass it to the constructor; returns issues with `severity` ERROR or WARNING, `path`, `fieldNames`. 18 stars, 92 commits, 13 open PRs; the README does not list which rich-result types are covered. — [adobe/structured-data-validator](https://github.com/adobe/structured-data-validator)
- Unlighthouse's own guide contrasts its CLI, which runs Lighthouse on your machine, with the PSI API, which runs on Google's servers. — [Unlighthouse PSI API guide](https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api)
- Vercel's guidance for headless Chrome is `puppeteer-core` with `@sparticuz/chromium-min`; functions fail to deploy above 250 MB uncompressed. — [Vercel: deploying Puppeteer with Next.js](https://vercel.com/kb/guide/deploying-puppeteer-with-nextjs-on-vercel); [Vercel: troubleshooting the 250 MB limit](https://vercel.com/kb/guide/troubleshooting-function-250mb-limit)

### Inferences
- `seo-analyzer`'s six rules are each a few lines of cheerio; adopting the package buys little and adds a stale dependency. Borrow the rule list, not the library.
- Minimum browserless SEO step: fetch HTML once, then with cheerio read title and length, meta description and length, `meta robots`, `link rel=canonical`, `hreflang` alternates, `og:*` and `twitter:*`, H1 count and heading order, `html lang`, image alt coverage, internal and external link counts, and raw JSON-LD blocks (`JSON.parse` success or failure plus `@type` list). Add `robots-parser` on `/robots.txt` and one sitemap fetch. All of it is plain `fetch` and pure JS, so it runs in a Vercel function.
- `open-graph-scraper` is optional: reading `meta[property^="og:"]` in cheerio is one selector. It earns its place only if its charset and edge-case handling is wanted.
- For structured data, a cheap and honest check is "JSON-LD parses, has `@context` schema.org, has these `@type`s, and the handful of required fields for the common types are present". The Adobe validator is the only maintained library that goes further, but it is young and its coverage is undocumented; treat it as optional.
- `sitemapper` can fetch thousands of URLs on a large site; cap it (first sitemap, first N URLs, hard timeout) since any anonymous visitor can point the app at a huge site.
- Running Lighthouse plus Chromium inside a Vercel Hobby function is technically within the 250 MB and 2 GB limits but adds cold-start and version-pinning risk for a weekend build and duplicates what PSI returns for free.
- Link checking should be a bounded sample (for example 20 internal links, HEAD with timeout, small concurrency) rather than `linkinator`'s crawl, to stay passive and inside the time budget.

### Gaps
- Bundle impact of each package inside a Next.js serverless function was not measured.
- `@marbec/web-auto-extractor` (the maintained fork the Adobe validator expects) was not checked on npm.
- Last commit dates on GitHub were not read; npm publish dates are used as the maintenance proxy.
- I did not find or evaluate a maintained JS port of Python's `extruct`, nor Python options (out of scope for Node).
- `seo-analyzer`'s DOM dependency (jsdom suspected) is unconfirmed.

## Free APIs for structured-data / rich-results validation; Rich Results Test and URL Inspection APIs

### Takeaway
There is no public Google API for the Rich Results Test, and the URL Inspection API only works for Search Console properties the caller has access to, so neither is usable on an arbitrary visitor-supplied URL. Structured-data checking has to be done locally.

### Cited Findings
- URL Inspection API: `POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect`, requires OAuth scope `webmasters` or `webmasters.readonly`, takes a `siteUrl` that is "The URL of the property as defined in Search Console", and `inspectionUrl` "Must be under the property specified in 'siteUrl'." "Presently only the status of the version in the Google index is available." — [URL Inspection API reference](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect)
- URL Inspection quota: 2,000 queries per day and 600 per minute, enforced per Search Console property. — [Google Search Central: URL Inspection API launch](https://developers.google.com/search/blog/2022/01/url-inspection-api)
- The Mobile-Friendly Test tool and its API (the former URL Testing Tools API method) were retired in December 2023. — [Google Search Central blog](https://developers.google.com/search/blog/2017/01/introducing-mobile-friendly-test-api); [Search Engine Land](https://searchengineland.com/google-officially-drops-mobile-usability-report-mobile-friendly-test-tool-and-mobile-friendly-test-api-435377)
- A vendor selling a competing product states that Google's Rich Results Test and schema.org's validator have no API and need a browser; it offers a REST validator with 100 free validations per month. Vendor claim, self-interested. — [SchemaCheck: why no API](https://schemacheck.vercel.app/blog/why-no-api-for-schema-validation); [SchemaCheck comparison](https://schemacheck.vercel.app/comparisons/google-rich-results-test-alternative)
- Lighthouse's `structured-data` audit is manual and weight 0, so PSI returns no structured-data verdict. — [Lighthouse default-config.js](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js)

### Inferences
- The absence of any Rich Results Test API in Google's Search Console API reference, plus the retirement of the one URL-testing method that existed, is consistent with "no public API"; I found no Google page that says so in as many words.
- Do structured-data checks in-process (JSON-LD parse plus required-field rules, optionally the Adobe validator) and link out to Google's Rich Results Test for the visitor to run manually: `https://search.google.com/test/rich-results?url=<encoded>` is a deep link pattern worth confirming before use.
- 100 calls/month from a third-party validator is too small for an unattended public app.

### Gaps
- No official Google statement located that the Rich Results Test has no API.
- validator.schema.org has an internal endpoint used by its UI; I did not verify it, and its terms for automated use are unknown. Do not depend on it.
- SchemaCheck's accuracy, uptime and terms were not evaluated.

## Free or cheap search-visibility signals without the owner's credentials

### Takeaway
Without owner credentials the honest free signals are popularity proxies, not rankings: Tranco rank (keyless, worked in my probe), CrUX presence, and Open PageRank (free key, now IP-bound). Rankings, impressions, backlink lists and keyword data all sit behind Search Console ownership or paid SEO APIs.

### Cited Findings
- Tranco: `GET https://tranco-list.eu/api/ranks/domain/{domain}` returns daily ranks for at least the past 30 days; limit 1 query per second, 429 beyond; API is labelled alpha; only list creation is documented as needing authentication. The list combines CrUX, Majestic, Cloudflare Radar, Umbrella and others. — [Tranco API documentation](https://tranco-list.eu/api_documentation)
- Direct probe, no key: HTTP 200 with a `ranks` array for `example.com` (rank about 165 in October 2026). — [Tranco ranks endpoint](https://tranco-list.eu/api/ranks/domain/example.com)
- Open PageRank (now hosted by Keywords Everywhere): `POST https://openpagerank.keywordseverywhere.com/v1/domains/bulk`, bearer key required, up to 100 domains per request; sample free-tier usage shows 30,000 domains per month and 60 requests per minute; returns a 0 to 10 score, global rank, authority-weighted referring-domain count and monthly history tied to Common Crawl releases. Free keys are bound to one IPv4 address: from 1 November 2026 "a call from any other address is refused with a `403`." — [Open PageRank docs](https://keywordseverywhere.com/openpagerank/docs)
- Cloudflare Radar's ranking API needs a free Cloudflare API token (third-party sources). — [Tranco site](https://tranco-list.eu/); [Apify trending-domains actor notes](https://apify.com/scrapersdelight/trending-domains-scraper.md)
- CrUX presence: a 200 versus 404 from the CrUX API distinguishes sites with enough Chrome traffic to be measured. — [How to use the CrUX API](https://developer.chrome.com/docs/crux/guides/crux-api)
- Search Console data (index status, and by extension queries and impressions) requires OAuth access to the property. — [URL Inspection API reference](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect)

### Inferences
- Open PageRank's one-IPv4 binding is incompatible with Vercel Hobby, where function egress IPs are not fixed; expect 403s. Rule it out unless verified otherwise.
- Tranco is the only keyless option that worked, but it only ranks roughly the top million domains, so most small sites will return an empty result; like CrUX 404, "not ranked" is a reportable finding rather than an error. Its 1 query/second cap and alpha status mean it must be optional and cached in the response path.
- The strongest "can search engines find this" evidence the app can produce unaided is on-page: indexability directives, robots.txt, sitemap presence and whether the page is listed in it, canonical self-consistency. Present that as searchability readiness, and say plainly that actual rankings are not measured.
- Popular paid sources for real visibility data (Ahrefs, Semrush, Moz, Majestic, DataForSEO, SerpApi, Similarweb) all require paid keys as far as I know; none was verified in this session.

### Gaps
- Pricing and free tiers of the paid SEO APIs named above were not researched; treat the "paid" statement as unverified background knowledge.
- Common Crawl index API (free, keyless, can show whether a URL was crawled) and Bing Webmaster / IndexNow options were not researched.
- Scraping `site:` queries from a search engine violates most engines' terms and was deliberately not investigated.
- Tranco's licence and terms for programmatic use are not stated on its API page.
- Whether Vercel Hobby offers any stable egress IP: not checked.

## Fit with Vercel Hobby serverless (per-option summary)

### Takeaway
Everything recommended here is an outbound HTTPS fetch plus pure-JS parsing, which fits Vercel Hobby comfortably; the constraints that bite are the 4.5 MB response body, the shared PSI quota under anonymous traffic, and the absence of state for rate limiting.

### Cited Findings
- Vercel Functions on Hobby: max duration 300 s (default and maximum, with fluid compute), 2 GB / 1 vCPU, 250 MB uncompressed bundle, 1,024 file descriptors shared across concurrent executions. — [Vercel Functions limits](https://vercel.com/docs/functions/limitations)
- "The maximum payload size for the request body or the response body of a Vercel Function is 4.5 MB. The response body limit doesn't apply to streamed responses." Exceeding it returns 413 `FUNCTION_PAYLOAD_TOO_LARGE`. Timeouts return 504 `FUNCTION_INVOCATION_TIMEOUT`. — [Vercel Functions limits](https://vercel.com/docs/functions/limitations)
- Active CPU billing does not count time waiting on I/O such as external API calls. — [Vercel Functions limits](https://vercel.com/docs/functions/limitations)

| Option | Licence / cost | Key | Limits | Works in Vercel function | Reliability |
|---|---|---|---|---|---|
| PSI API v5 | Free Google API | Required in practice | Per-project daily and per-minute quota (unpublished; 25k/day reported) | Yes, one fetch; strip response before returning | Intermittent 500s, whole-response failure on Lighthouse error, blocked by bot-protected sites |
| CrUX API | Free | Required | 150/min | Yes | 404 for low-traffic sites; no SLA |
| cheerio + robots-parser + sitemap fetch | MIT | None | Target site's own tolerance | Yes | Depends on target; server HTML only |
| open-graph-scraper / metascraper | MIT | None | None | Yes | Maintained |
| @adobe/structured-data-validator | Apache-2.0 | None | Fetches schema.org definitions | Yes (not tested) | Young, coverage undocumented |
| Tranco API | Free, alpha | None for rank lookup | 1 query/s | Yes | Alpha; top sites only |
| Open PageRank | Free tier | Required, one IPv4 | 30k domains/month, 60/min | Probably not (IP binding) | Unverified |
| Lighthouse + Chromium in-function | Apache-2.0 / MIT | None | 250 MB bundle, cold start | Possible, not advised | Fragile |
| Rich Results Test | n/a | n/a | No API | No | n/a |
| URL Inspection API | Free | Owner OAuth | 2,000/day per property | Not for arbitrary URLs | n/a |

Sources for the table rows are the citations in the sections above.

### Inferences
- Run PSI, CrUX, the HTML fetch, robots.txt and the sitemap in parallel inside one function or as separate route handlers the client calls independently; PSI is the long pole, and separate routes let the fast SEO checks render first and survive a PSI failure.
- Set an explicit timeout on the PSI fetch (for example 60 to 90 s) well below the 300 s ceiling so the function returns a degraded result instead of a 504.
- With no persistent state, per-IP throttling to protect the PSI daily quota needs either an external store or a stateless guard (edge firewall rule, signed short-lived token, or a challenge). This is the main unattended-operation risk for the performance step.
- Fetching arbitrary visitor-supplied URLs server-side is an SSRF surface: resolve and reject private, loopback and link-local addresses, allow only http and https, cap redirects, response size and time. This applies to the HTML, robots.txt, sitemap and link-sample fetches.

### Gaps
- Whether Vercel Hobby's fair-use terms restrict a public tool that makes outbound requests on behalf of anonymous users: not checked.
- No end-to-end timing of the full step on Vercel was measured.
