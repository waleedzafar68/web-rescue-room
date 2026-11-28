# Passive "cyber score" prior art: free APIs, open-source tools and scoring methods (as of November 2026)

Research date: 2026-11-11. Target: Next.js on Vercel Hobby, serverless, stateless, anonymous URL submission.
Convention: "Cited Findings" were fetched or searched this session. Anything recalled from prior knowledge and not re-verified is confined to "Inferences" or "Gaps" and labelled as such.

## 1. Mozilla HTTP Observatory (MDN-hosted): API, limits, scoring, reusability

### Takeaway
The best single thing to borrow. There is a free, keyless public API (`POST https://observatory-api.mdn.mozilla.net/api/v2/scan?host=...`), the scanner is MPL-2.0 on GitHub and published on npm, and the complete scoring table (baseline 100, per-test modifiers, grade bands) is in one source file that can be reimplemented directly. The public API returns a summary (grade, score, test counts), so per-test detail for a report needs either the npm package or your own implementation of the table.

### Cited Findings
- Licence: "This project is licensed under the Mozilla Public License 2.0". — [mdn/mdn-http-observatory README](https://github.com/mdn/mdn-http-observatory)
- Public API: `POST /api/v2/scan` with a required `host` query parameter (example `POST /api/v2/scan?host=mdn.dev`); public deployment at `https://observatory-api.mdn.mozilla.net/`. Unscannable hosts return `422`; `500` means a service-side problem. — [mdn/mdn-http-observatory README](https://github.com/mdn/mdn-http-observatory)
- The old v1 API "has been deprecated and shut down on October 31, 2024." — [mdn/mdn-http-observatory README](https://github.com/mdn/mdn-http-observatory)
- Rate limit: "The request rate is limited to one scan per host per `api.cooldown` (default: One minute) seconds." Requests inside the cooldown get the cached result. No API key and no per-client quota are documented in the README. — [mdn/mdn-http-observatory README](https://github.com/mdn/mdn-http-observatory)
- Usable as a library/CLI: `npx @mdn/mdn-http-observatory mdn.dev`, or `npm install --global @mdn/mdn-http-observatory` then `mdn-http-observatory-scan`. Running the full API server locally needs PostgreSQL, a config file and migrations. — [mdn/mdn-http-observatory README](https://github.com/mdn/mdn-http-observatory)
- The example response carries `algorithmVersion` (4 in the example), a numeric score, a letter grade and 10 tests. — [mdn/mdn-http-observatory README](https://github.com/mdn/mdn-http-observatory)
- Scoring method: every site starts at a baseline of 100; penalties are deducted first; bonuses are added only if the post-penalty score is 90 or more; minimum 0, current maximum 145. — [MDN Observatory: Tests and scoring](https://developer.mozilla.org/en-US/observatory/docs/tests_and_scoring)
- Grade bands: A+ 100+, A 90-99, A- 85-89, B+ 80-84, B 70-79, B- 65-69, C+ 60-64, C 50-59, C- 45-49, D+ 40-44, D 30-39, D- 25-29, F 0-24. MDN describes the ranges and modifiers as "essentially arbitrary", based on industry feedback. — [MDN Observatory: Tests and scoring](https://developer.mozilla.org/en-US/observatory/docs/tests_and_scoring)
- Exact per-test modifiers, read from the source file (key outcomes; full list in the file):
  - CSP: not implemented / invalid / report-only -25; `unsafe-inline` -20; insecure scheme -20; `unsafe-eval` -10; insecure scheme in passive content only -10; `unsafe-inline` in style-src only 0; no unsafe +5; no unsafe with `default-src 'none'` +10.
  - Cookies: session cookie without Secure -40; session cookie without HttpOnly -30; any cookie without Secure -20; invalid SameSite -20; anti-CSRF cookie without SameSite -20; missing Secure but protected by HSTS -5 (session cookie -10); none found 0; Secure + HttpOnly sessions 0; plus SameSite +5.
  - CORS: universal access (`*` with credentials-style exposure) -50; otherwise 0.
  - Redirection: missing -20; not to HTTPS -20; invalid cert -20; not HTTPS on first hop -10; off-host from HTTP -5; correct 0.
  - HSTS: not implemented / invalid / no HTTPS / invalid cert -20; max-age under six months -10; six months or more 0; preloaded +5.
  - SRI: external scripts not loaded securely and no SRI -50; SRI present but external scripts insecure -20; no SRI on securely loaded external scripts -5; implemented +5.
  - X-Content-Type-Options: missing or invalid -5; `nosniff` 0.
  - X-Frame-Options: missing or invalid -20; `ALLOW-FROM` 0; SAMEORIGIN/DENY +5; via CSP `frame-ancestors` +5.
  - Referrer-Policy: unsafe or invalid -5; missing 0; private +5.
  - CORP: invalid -5; missing or `cross-origin` 0; `same-origin`/`same-site` +10.
  - Also present in source: COEP (invalid -5, `require-corp`/`credentialless` +10), COOP (invalid -5, `same-origin` variants +10), and `HtmlNotParseable` -20.
  — [src/grader/charts.js in mdn/mdn-http-observatory](https://raw.githubusercontent.com/mdn/mdn-http-observatory/main/src/grader/charts.js)
- MDN's "Practical security implementation guides" are "directly related to the HTTP Observatory tool" and the tool "links to the relevant guide for each issue". Guides cover TLS config, resource loading, HTTP redirection, HSTS, clickjacking, CSRF, cookies, CORP, MIME types, CSP, CORS, Referrer-Policy, robots.txt and SRI. These are ready-made remediation links per finding. — [MDN Practical security implementation guides](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides)

### Inferences
- Three integration choices, cheapest first: (a) call the public API and show Mozilla's grade with a link to the MDN report; (b) `import` the npm package inside the function to get per-test results; (c) reimplement the charts.js table over headers you already fetched. Option (c) costs no extra outbound request to the target, since the app fetches the page anyway, and removes a third-party dependency for an unattended deployment.
- MPL-2.0 is file-level copyleft: modified MPL files must stay MPL and be made available, but they can sit inside a differently licensed app. Re-typing the numeric table into your own code is reuse of a method rather than of the files. This is a licence reading, not legal advice.
- Observatory deliberately excludes TLS quality, DNS and mail checks, so it is a header/cookie/SRI grade only. A composite score needs the extra signals in sections 3 and 4.
- The one-scan-per-host-per-minute cooldown is harmless for this app, because repeat submissions of the same host just return the cached result.

### Gaps
- No documented per-IP or per-client quota for the public API was found, and no published terms covering third-party products that proxy it. All Vercel functions share egress IP ranges, so a hidden per-IP limit would hit unpredictably. Not verified.
- The README's COEP and COOP entries exist in charts.js, but whether they are scored in the current public algorithm version was not confirmed (the README example shows 10 tests).
- Whether `@mdn/mdn-http-observatory` runs cleanly as a library inside a Vercel serverless function (bundle size, any Postgres import at module load) was not tested.

## 2. securityheaders.com (Probely / Snyk): API status, cost, terms

### Takeaway
Do not plan on it. The API is reported shut down as of April 2026 after Snyk's acquisition of Probely; only the free web UI is reported to remain. Linking users out to the web report is the only use left.

### Cited Findings
- A January 2026 post reports "Snyk is shutting down the securityheaders.com API". — [joetiedeman.uk via scour.ing](https://scour.ing/p/https:/joetiedeman.uk/2026/01/22/snyk-is-shutting-down-the-securityheaders-com-api/)
- Vendor write-ups state the API shutdown date was April 2026, that Snyk acquired Probely in June 2025, that no new or renewed subscriptions are issued, and that the free web UI remains live while the programmatic endpoint is gone. — [Guardr migration post](https://guardr-astro.pages.dev/blog/securityheaders-api-migration); [dev.to alternatives post](https://dev.to/g4h0st98/securityheaderscom-shut-down-its-api-here-are-the-best-alternatives-2026-2boo)
- securityheaders.com's own about page is the place to confirm current operating status. — [securityheaders.com/about](https://securityheaders.com/about/)

### Inferences
- Its A+ to F header grade is simple enough (presence of HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) that the Observatory table in section 1 covers the same ground with published numbers.

### Gaps
- No primary Snyk or Probely shutdown notice was retrieved. Every shutdown source found is a blog or a competing scanner vendor with a stake in migration, and they disagree on the announcement date (April 2025 versus January 2026). Treat "API is gone" as highly likely but confirm against the live site.
- Historical API pricing and terms were not retrieved and are moot if the API is closed.

## 3. Qualys SSL Labs API and lighter TLS/certificate alternatives

### Takeaway
SSL Labs is a poor fit: v4 needs registration with an organisation email, scans take a minute or more, the terms say commercial use is generally not allowed, and the stated purpose is testing your own infrastructure. A direct TLS handshake from the Node.js function yields the certificate and protocol facts needed for a quick score.

### Cited Findings
- v4 registration requires first name, last name, organisation name and organisation email: "We do not allow the use of email services such as Gmail, Yahoo, or Hotmail." — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- No fixed numeric rate is published. Limits are per-client and exposed through the `info` call (`maxAssessments`, `currentAssessments`, `newAssessmentCoolOff`) and the `X-Max-Assessments` / `X-Current-Assessments` headers. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- Error behaviour: 429 means "client request rate too high or too many new assessments too fast"; 529 means "the service is overloaded" (wait 15 to 30 minutes; the document is internally inconsistent); 503 means wait about 15 minutes. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- Duration: assessments "usually take at least 60 seconds"; poll every 5 seconds until IN_PROGRESS, then every 10 seconds. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- Caching: `fromCache` returns a cached report if one exists and cannot be combined with `startNew`; `maxAge` caps the report age in hours. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- Terms: the APIs are free subject to the terms at ssllabs.com/about/terms.html, offered "so that system operators can test their own infrastructure." "Commercial use is generally not allowed, except with an explicit permission from Qualys." CAs, CDNs, hosting companies and registrars must contact Qualys first. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- v3: the v4 document does not declare v3 deprecated; it says earlier versions stay usable "for as long as it is supported", and its root-certificate examples still use `/api/v3/`. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- Observatory's redirection and HSTS tests already penalise an invalid certificate (`RedirectionInvalidCert` -20, `HstsInvalidCert` -20), so a basic certificate-validity signal comes for free with section 1. — [charts.js](https://raw.githubusercontent.com/mdn/mdn-http-observatory/main/src/grader/charts.js)

### Inferences
- A full SSL Labs assessment is itself an active scan (it makes many handshakes with varied cipher and protocol offers), which sits awkwardly with a "passive checks only" promise and with letting anonymous visitors trigger it against third parties.
- Lighter alternative (prior knowledge, not re-verified this session): Node's built-in `tls.connect({ host, servername, port: 443 })` then `socket.getPeerCertificate(true)`, `socket.getProtocol()`, `socket.getCipher()` and `socket.authorized` / `authorizationError` give issuer, validity dates, days to expiry, SAN match, chain trust, negotiated TLS version and cipher from one ordinary handshake. This is the Node.js runtime, not the Edge runtime, which has no raw sockets. Reference to check: [Node.js TLS docs](https://nodejs.org/api/tls.html).
- A single handshake reports only what was negotiated. Proving that TLS 1.0/1.1 or weak ciphers are still enabled needs extra handshakes with restricted offers, which is protocol enumeration and should be skipped or limited to at most one extra connection.
- If an SSL Labs grade is wanted anyway, the only stateless-friendly pattern is `fromCache=on` with `maxAge`, showing a grade only when a cached report exists, plus a link out to the public SSL Labs page. The registration email rule and commercial-use clause still apply.

### Gaps
- The actual ssllabs.com terms page was not fetched; the clauses above are as quoted in the API document.
- Whether a competition demo counts as "commercial use" under Qualys terms is a judgement call that was not resolved.
- Per-client default values of `maxAssessments` are only visible after registering.

## 4. Other passive signals and their free sources

### Takeaway
Most remaining signals need no third-party scanner: DNS facts come from the keyless Google and Cloudflare DNS-over-HTTPS JSON endpoints, HSTS preload status from hstspreload.org's JSON API, and cookie flags, version-leaking headers, mixed content and SRI from the single page fetch. Three items carry caveats: Safe Browsing is non-commercial only and needs attribution, crt.sh is too unreliable to depend on, and Lighthouse no longer audits vulnerable JavaScript libraries.

### Cited Findings
- Google DoH JSON: HTTP GET, parameters `name` (required), `type` (number or name, default 1), `do` (include DNSSEC records), `cd` (disable validation). Response includes `Status` (DNS rcode; 0 NOERROR, 2 SERVFAIL), `AD` (true when all response data was DNSSEC-validated), `Answer[]` with `name`, `type`, `TTL`, `data`, and a `Comment` field with diagnostics. No rate limit or usage terms are stated on the page. — [Google Public DNS JSON API](https://developers.google.com/speed/public-dns/docs/doh/json)
- Cloudflare DoH JSON: `GET https://cloudflare-dns.com/dns-query?name=example.com&type=AAAA` with header `accept: application/dns-json`; parameters `name`, `type`, `do`, `cd`; `AD` true "means that every record in the answer was verified with DNSSEC." No rate limit stated. The page warns the JSON format "does not have a formal RFC". — [Cloudflare DNS JSON docs](https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/make-api-requests/dns-json/)
- HSTS preload status: `GET https://hstspreload.org/api/v2/status?domain=github.com` returned `{"name":"github.com","status":"preloaded","bulk":true,"preloadedDomain":"github.com"}` during this research, with no key. — [hstspreload.org status API (live call)](https://hstspreload.org/api/v2/status?domain=github.com)
- Observatory scores HSTS preload (+5), cookie Secure/HttpOnly/SameSite flags, SRI on external scripts and insecure-scheme (mixed) content in CSP, so those four signals are covered by the section 1 table. — [charts.js](https://raw.githubusercontent.com/mdn/mdn-http-observatory/main/src/grader/charts.js)
- Google Safe Browsing API v4: "There is no cost for use of this API." "The Safe Browsing API is for non-commercial use only (meaning 'not for sale or revenue generating purposes')." A default quota is allocated when the API is enabled and is visible in the Google Developer Console. Warnings shown to users must carry the line "Advisory provided by Google" with a link to the Safe Browsing Advisory. "If you need a solution for commercial purposes, please refer to Web Risk." — [Safe Browsing usage limits](https://developers.google.com/safe-browsing/v4/usage-limits)
- crt.sh: Sectigo staff posted that the port 443 limit was cut to 5 requests per minute per IP; users have reported recurring 502/503/504 errors and slowness for years. — [crt.sh Google Group: rate limits](https://groups.google.com/g/crtsh/c/QXQFoy331pE); [crt.sh Google Group: 502 errors](https://groups.google.com/g/crtsh/c/_xdEUGq_xwA)
- crt.sh has no official API; `?output=json` is described as unsupported and undocumented with a schema that can change. This comes from a vendor selling a competing product, so treat as secondary. — [cert.imfht.com on the crt.sh API](https://cert.imfht.com/crt-sh-api)
- Lighthouse vulnerable-library audit: the `no-vulnerable-libraries` audit was removed in Lighthouse v10.0.0 (February 2023); a maintainer confirmed the removal when a user noticed it missing in 10.0.1. It previously used Library Detector for Chrome plus Snyk's vulnerability database. — [Chrome for Developers: no-vulnerable-libraries](https://developer.chrome.com/docs/lighthouse/best-practices/no-vulnerable-libraries); [Lighthouse discussion #14961](https://github.com/GoogleChrome/lighthouse/discussions/14961)

### Inferences
- DNS record recipe over DoH (prior knowledge of the record conventions, not re-verified this session): SPF is a TXT record at the apex starting `v=spf1` (flag `+all`, missing record, or two SPF records); DMARC is TXT at `_dmarc.<domain>` (`p=none` versus `quarantine`/`reject`); CAA is type 257 at the apex; DNSSEC is the `AD` flag on an A query, optionally with a DS lookup. Query the registrable domain, not just the submitted hostname.
- DKIM cannot be checked passively in general because the selector is unknown. The only option is guessing common selectors (`selector1`, `selector2`, `google`, `default`, `k1`), which is a small form of name guessing. Report DKIM as "not determinable" or probe at most a handful of well-known selectors and say so.
- Because five requests per minute per IP is shared across all of Vercel's egress addresses, crt.sh will fail often in production. Certificate Transparency adds little to a quick score anyway; the leaf certificate from the TLS handshake already gives issuer and expiry. Skip crt.sh or make it a best-effort, short-timeout extra.
- Safe Browsing's non-commercial clause is acceptable for a free competition demo but blocks any paid version, where Web Risk is the named replacement. It also requires an API key stored as a Vercel environment variable and the attribution line in the UI.
- security.txt is one extra GET to `/.well-known/security.txt` (RFC 9116). It is a single, standardised, well-known path, so it is consistent with passive checking; it is a maturity signal worth a small bonus, not a penalty. RFC reference from prior knowledge: [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116).
- Exposed `Server` / `X-Powered-By` / `X-AspNet-Version` headers, mixed-content `http://` subresources in the HTML, and missing `integrity` on cross-origin scripts all come from the response already fetched and need no extra requests.
- With the Lighthouse audit gone, a vulnerable-library signal must be built: match script URLs and filenames in the fetched HTML against the Retire.js signature repository (prior knowledge: [RetireJS/retire.js](https://github.com/RetireJS/retire.js), Apache-2.0, ships a JSON signature file). This detects only libraries whose version is visible in a URL or filename unless script bodies are also downloaded.

### Gaps
- No published rate limits were found for Google or Cloudflare DoH JSON or for the hstspreload.org API. All three answered without a key; sustained-volume behaviour from shared Vercel IPs is unverified.
- The current Safe Browsing default quota number, and whether Google's newer v5 API changes the terms, were not checked.
- Cert Spotter's hosted API free tier was not found in search results.
- The Retire.js licence and repository format are recalled, not re-fetched.
- The PSI/Lighthouse API was not examined for any replacement security audits beyond confirming the vulnerable-library audit is gone.

## 5. Open-source projects that compute a composite passive security grade

### Takeaway
Only MDN HTTP Observatory offers a directly reusable, published numeric grading scheme in JavaScript. Internet.nl is open source (Apache-2.0) and covers the DNS, TLS and mail side, but it is a heavyweight standards-compliance platform rather than a library, and was not confirmed to expose a public single-site API.

### Cited Findings
- MDN HTTP Observatory: MPL-2.0, Node.js, npm package and CLI, scoring table in one file (see section 1). — [mdn/mdn-http-observatory](https://github.com/mdn/mdn-http-observatory)
- Internet.nl source code is published under the Apache License 2.0; the name and logo are excluded and attribution is requested for code and test results. — [internet.nl/copyright](https://internet.nl/copyright)
- Internet.nl's batch API and dashboard are documented in a separate repository under the `internetstandards` GitHub organisation. — [internetstandards on ecosyste.ms](https://repos.ecosyste.ms/hosts/GitHub/owners/internetstandards)
- Internet.nl positions itself as an internet-standards compliance test, not a security test. — [internet.nl/copyright](https://internet.nl/copyright)
- OWASP's Node.js SSRF page and the Observatory guides are guidance documents, not graders. — [OWASP SSRF Prevention in Node.js](https://community.owasp.org/pages/controls/SSRF_Prevention_in_Nodejs)

### Inferences
- Practical composite: use the Observatory table for the web-header half, then add a small, self-defined weighting for TLS validity/expiry, DNSSEC, CAA, SPF/DMARC, HSTS preload, security.txt and blocklist status. No open-source project found supplies ready-made weights for that second half, so those weights will be the app's own and should be labelled as such, in the same spirit as MDN calling its own numbers "essentially arbitrary".
- Internet.nl is useful as a checklist of which DNS and mail tests matter and as a link-out for a deeper report, not as code to embed in a serverless function.
- OWASP Secure Headers Project (prior knowledge, not fetched this session) publishes recommended header values and a test-suite/JSON reference but no letter-grade scheme; useful as the citation for "what good looks like". Check: [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/).

### Gaps
- The Internet.nl GitHub repository page returned 404 at two guessed URLs, so its test list, score formula, stack and batch-API access conditions were not read first-hand. Prior knowledge says batch access is granted on request to selected organisations; unverified.
- Hardenize is a commercial product with no open scoring code that I could find; not researched in depth.
- npm packages offering a ready composite grade were not systematically surveyed. Search results surfaced several small, recent, vendor-promoted scanners (Guardr, Cybaa) whose quality and longevity are unknown.

## 6. Legal and ethical boundary: what counts as passive

### Takeaway
No authoritative source was found that draws the line for header checks specifically. The defensible position is to do only what an ordinary browser visit or public lookup does: a small, fixed number of normal GET requests to standard ports and well-known paths, plus third-party lookups, and never port scans, path guessing or payload injection.

### Cited Findings
- Secondary sources state US federal law does not specifically ban port scanning, state-level rules are unclear, and anti-hacking statutes (US CFAA, UK Computer Misuse Act 1990 s.1) turn on "unauthorised" access, with whether a scan counts as access being contested. — [StationX: Is port scanning legal](https://www.stationx.net/is-port-scanning-legal/); [Calyptix: port scanning legal answers](https://calyptix.com/top-threats/port-scanning-legal-answers-companies/)
- The same practitioner sources recommend written, signed authorisation covering scope before active scanning. — [Calyptix](https://calyptix.com/top-threats/port-scanning-legal-answers-companies/)
- Passive reconnaissance is described as using public records, DNS and search engines, as opposed to active probes that send targeted traffic to the system. — [Zondex glossary: port scanning](https://zondex.io/glossary/port-scanning/)
- SSL Labs, a long-running public scanner, frames its own API purpose as "so that system operators can test their own infrastructure" and warns that setting `maxAge` causes the client IP to be forwarded to the tested server, showing even established scanners treat third-party scanning with caution. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- MDN lets anyone scan any public host by name with only a per-host cooldown, which is working precedent that header-level checks on third-party sites are treated as acceptable by a major vendor. — [mdn/mdn-http-observatory](https://github.com/mdn/mdn-http-observatory)

### Inferences
- Acceptable (equivalent to a browser visit or public lookup): one GET of the submitted URL and its HTTP-to-HTTPS redirect chain; one TLS handshake on 443; GET of `/.well-known/security.txt` and `/robots.txt`; DNS queries through public resolvers; lookups in hstspreload.org, Safe Browsing and CT logs, which never touch the target.
- Avoid: port scanning beyond 80/443; requesting guessed paths such as `/.env`, `/.git/config`, `/wp-admin`, `/backup.zip` (this is path brute-forcing even when it is "only GET"); sending crafted payloads or unusual methods; cipher and protocol enumeration with many handshakes; subdomain brute-forcing; login attempts; any crawl beyond the submitted page.
- Unattended-operation hygiene that reduces abuse and complaint risk: identify the tool in the `User-Agent` with a contact URL, cap requests per target per scan to a small fixed number, cache or cooldown per host (Observatory uses one minute), rate-limit per visitor IP, and state on the page that checks are non-intrusive and do not confirm exploitable vulnerabilities.
- Wording matters: present findings as configuration observations ("header missing"), not as claims that a named third-party site is "vulnerable" or "hacked".

### Gaps
- No primary legal guidance (regulator, national cyber agency or statute commentary) addressing header or TLS checks on third-party sites was found; the sources located are vendor blogs about port scanning. This is not legal advice and jurisdiction matters.
- The US Department of Justice's 2022 CFAA charging policy on good-faith security research is relevant by recollection but was not retrieved or verified this session.
- Vercel's acceptable-use policy on outbound scanning from functions was not checked.

## 7. SSRF risk from fetching user-supplied URLs server-side

### Takeaway
The documented pattern is: allow only http/https, resolve the hostname yourself, reject any non-public address, connect only to the address you validated (so the HTTP client cannot re-resolve), disable automatic redirects and re-validate every hop, with short timeouts. Recent 2026 advisories show that "check DNS, then call fetch(url)" is exactly how real Node.js apps got bypassed.

### Cited Findings
- OWASP, for apps that must reach arbitrary external hosts: allow-lists are impossible, so use a block-list approach that is "not an impenetrable wall" but "the best solution in this scenario"; verify the IP is public (not private, loopback or link-local); resolve A and AAAA records and apply the same check; accept only HTTP/HTTPS; "don't forget to disable the support for redirection in the web client used." — [OWASP SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
- OWASP on rebinding: "checking DNS answers separately does not prevent DNS rebinding"; "Validate the resolved destination IP addresses against the application's permitted networks, then ensure the HTTP client connects only to validated addresses." Normalise addresses first, for example unmapping IPv4-mapped IPv6. — [OWASP SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
- OWASP names `ip-address` and `is-valid-domain` as JavaScript validation libraries. — [OWASP SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
- OWASP Node.js guidance: normalise the URL; allow only HTTP/HTTPS; parse with the WHATWG URL API; resolve and block private, loopback, link-local, metadata and multicast ranges; "Reject the entire request if any redirect leads to an internal or unsafe IP."; use short timeouts and disable automatic redirects and retries. It warns "Many SSRF defenses fail because they rely on blacklists, regex checks, or string matching." — [OWASP SSRF Prevention in Node.js](https://community.owasp.org/pages/controls/SSRF_Prevention_in_Nodejs)
- `request-filtering-agent` (MIT): an `http.Agent`/`https.Agent` that blocks requests to non-unicast (private, link-local, reserved) addresses, "detects the IP address that is dns lookup-ed" and states "It will prevent DNS rebinding." Options include `allowPrivateIPAddress`, `allowMetaIPAddress`, `allowIPAddressList`, `denyIPAddressList`. Limitation: "Node.js's built-in `fetch` does not support `http.Agent`", with undici support an open issue. — [azu/request-filtering-agent](https://github.com/azu/request-filtering-agent)
- Real bypass, 2026: Budibase's guard resolved a hostname to a public IP, then the undici client resolved it again and connected to an internal address; the fix was to make the dispatcher use only the validated IP. — [SecureLayer7: Budibase SSRF via DNS rebinding](https://securelayer7.net/lab/budibase-rest-datasource-ssrf-dns-rebinding-undici-dispatcher)
- Real bypass, 2026: `link-preview-js` validated the host then called `fetch(url)` with the original hostname, letting Node re-resolve independently (CVE-2026-61704); fixed in 4.0.4 using `node:net` BlockList checks. — [SecureLayer7: CVE-2026-61704](https://securelayer7.net/lab/cve-2026-61704-link-preview-js-dns-rebinding-ssrf-bypass)
- Real bypass, 2026: the `dssrf` SSRF-defence library treated an empty DNS answer as "safe" (CVE-2026-54729), showing that young SSRF libraries can themselves be flawed. — [SecureLayer7: CVE-2026-54729](https://securelayer7.net/lab/cve-2026-54729-dssrf-ssrf-dns-nxdomain-bypass)
- `ssrf-guard` describes the pinning pattern: resolve once, validate, pin addresses to the socket through an undici Agent, follow redirects while re-validating each hop; requires Node.js 24 or later. — [pkgstats: ssrf-guard](https://www.pkgstats.com/pkg:ssrf-guard)

### Inferences
- Simplest robust design for this app: do the page fetch with `node:https` / `node:http` (not global `fetch`) and pass `request-filtering-agent`, or pass a custom `lookup` function that resolves, checks every address with built-in `net.BlockList` and returns only a vetted address. Checking at lookup/connect time is what defeats rebinding, because validation and connection use the same resolution.
- Set redirects to manual, cap at about five hops, and run the full validation on each `Location`. Also reject URLs with credentials, non-default ports (allow only 80 and 443), IP-literal hosts and single-label hosts such as `localhost`; fail closed on empty or failed DNS answers.
- The same guard must wrap the raw `tls.connect` call in section 3, since that also connects to a user-chosen host.
- Ranges to block (standard set, prior knowledge): 0.0.0.0/8, 10/8, 100.64/10, 127/8, 169.254/16 (includes the 169.254.169.254 metadata address), 172.16/12, 192.168/16, 198.18/15, 224/4, 240/4, ::, ::1, fc00::/7, fe80::/10, ff00::/8 and IPv4-mapped IPv6 forms.
- Complementary abuse controls for an unattended public endpoint: response body size cap, total and per-phase timeouts, per-visitor rate limit, and refusing to scan the app's own hostname. On Vercel there is no internal network of yours to pivot into, which lowers impact, but the function's environment and platform-internal addresses still warrant the block-list.
- Prefer long-established, small dependencies or built-ins over the several 2026 "SSRF shield" packages that appeared in search results, given the `dssrf` precedent.

### Gaps
- `request-filtering-agent`'s latest release date and maintenance activity were not shown on the page fetched; its README lists Node 20 and 22 support for v3. Verify against the Node version Vercel currently runs.
- Its redirect behaviour is undocumented; assume redirects must be handled manually.
- `ssrf-req-filter` and `ipaddr.js` were not retrieved this session.
- Whether Vercel applies any platform-level egress filtering to private or link-local addresses was not verified.

## 8. Per-option summary: licence, cost, limits, Vercel fit, reliability

### Takeaway
A fully self-contained scan (own fetch plus TLS handshake plus DoH plus the Observatory scoring table) is feasible in a few seconds inside a single Vercel Node.js function with zero paid services and zero API keys; optional keyed or flaky extras should be best-effort with short timeouts.

### Cited Findings
- MDN HTTP Observatory API: MPL-2.0 code, free, no key, one scan per host per minute then cached result, plain HTTPS POST. — [mdn/mdn-http-observatory](https://github.com/mdn/mdn-http-observatory)
- Observatory scoring table: published, fixed numbers, reimplementable. — [charts.js](https://raw.githubusercontent.com/mdn/mdn-http-observatory/main/src/grader/charts.js)
- securityheaders.com API: reported discontinued April 2026. — [Guardr migration post](https://guardr-astro.pages.dev/blog/securityheaders-api-migration)
- SSL Labs API v4: free, registration with organisation email, client-specific limits, 60 seconds or more per scan, commercial use generally not allowed. — [SSL Labs API v4 docs](https://github.com/ssllabs/ssllabs-scan/blob/master/ssllabs-api-docs-v4.md)
- Google DoH JSON and Cloudflare DoH JSON: free, no key, no stated limits, plain HTTPS GET. — [Google](https://developers.google.com/speed/public-dns/docs/doh/json); [Cloudflare](https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/make-api-requests/dns-json/)
- hstspreload.org status API: free, no key, responded live. — [hstspreload.org](https://hstspreload.org/api/v2/status?domain=github.com)
- Google Safe Browsing v4: free, API key, default quota, non-commercial only, attribution required. — [Safe Browsing usage limits](https://developers.google.com/safe-browsing/v4/usage-limits)
- crt.sh: free, no official API, 5 requests per minute per IP, frequent 5xx. — [crt.sh Google Group](https://groups.google.com/g/crtsh/c/QXQFoy331pE)
- Lighthouse vulnerable-library audit: removed in v10 (2023). — [Chrome for Developers](https://developer.chrome.com/docs/lighthouse/best-practices/no-vulnerable-libraries)
- Internet.nl: Apache-2.0, standards-compliance focus, batch API documented separately. — [internet.nl/copyright](https://internet.nl/copyright)
- request-filtering-agent: MIT, works with `http.Agent`-based clients, not with built-in `fetch`. — [azu/request-filtering-agent](https://github.com/azu/request-filtering-agent)

### Inferences
- Vercel fit by option: everything that is a plain HTTPS call works in both Node.js and Edge runtimes; the direct TLS handshake and `http.Agent`-based SSRF guard need the Node.js runtime. SSL Labs' 60-second-plus polling fits under a 5-minute limit but makes a "quick" step slow and holds a function open, so it is the worst fit.
- Suggested borrow-versus-build split: borrow the Observatory scoring numbers and MDN remediation links, the DoH endpoints, the hstspreload API and `request-filtering-agent` (or built-in `net.BlockList`); build the fetch-and-parse step, the TLS facts, the DNS/mail interpretation and the composite weighting; skip SSL Labs, securityheaders.com and crt.sh; treat Safe Browsing as optional.
- Reliability ranking for unattended weeks: own fetch and TLS (depends only on target) > DoH from two providers with fallback > hstspreload.org > MDN public API (single third party, undocumented client limits) > Safe Browsing (key and quota) > crt.sh.
- Statelessness means no shared cache or rate-limit counter across invocations; per-host cooldown and per-visitor limits need either CDN caching of the result route (cache keyed by host) or accepting best-effort limits.

### Gaps
- Nothing here was load-tested from Vercel; all "works in a serverless function" statements are reasoned from the request type, not measured.
- Current Vercel Hobby limits (duration, bandwidth, firewall or rate-limit features available on the free tier) were taken from the assignment brief and not re-verified.
