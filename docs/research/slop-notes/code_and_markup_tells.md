# Code and markup tells of AI-generated websites, and detectors of AI-written code (as of 2026-11-16)

Method note: besides web sources, I ran passive GET requests (HTML, one CSS file, JS bundles; no authenticated or API calls) on 6 live builder-hosted sites found via search on 2026-11-16, and parsed the current Wappalyzer-fork fingerprint set (enthec/webappanalyzer, `src/technologies/*.json`). "Observed" below means I saw it in those fetched bytes. Sample is tiny (3 Lovable, 2 Base44, 1 Bolt); treat observed markers as existence proofs, not prevalence figures.

Observed sample sites (all fetched 2026-11-16):
- Lovable: https://fast-offer-map.lovable.app/ , https://maryevelyndesigns.lovable.app/ , https://ai-native-startup-playbook.lovable.app/
- Base44: https://dannyplanzportfolios.base44.app/ , https://startup-financial-planning-suite.base44.app/
- Bolt: https://web-poster-hub-agenc-7f3p.bolt.host/

## Builder fingerprints visible in deployed output

### Takeaway
Builder fingerprints are the only high-confidence, HTML-only signal: Lovable, Base44, Bolt, Hostinger Horizons, Emergent, Durable, Webflow, Wix, Framer and Squarespace all leave documented or directly observed markers (meta tags, script paths, badge scripts, response headers, asset CDNs). Several survive even when the owner customises title and OG tags (for example Lovable's `/__l5e/` script path). v0, Same and Replit-deployed apps leave weak or unverified HTML-level markers.

### Cited Findings

Lovable (most-documented, most-observed)
- Wappalyzer-fork fingerprint for Lovable: cookie `lovable-preview-mode`; DOM `link[href*='/lovable-uploads/']`; JS global `LOV_SELECTOR_SCRIPT_VERSION`; `<meta name="author" content="lovable">`; script src matching `\.lovable\.app/` — [enthec/webappanalyzer l.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/l.json)
- Observed: `<meta name="author" content="Lovable"/>` on 2 of 3 Lovable sites; the third (customised) had the owner's name — [fast-offer-map](https://fast-offer-map.lovable.app/), [ai-native-startup-playbook](https://ai-native-startup-playbook.lovable.app/), [maryevelyndesigns](https://maryevelyndesigns.lovable.app/)
- Observed default social tags left in place: `twitter:site` = `@Lovable` or `@lovable_dev`; `twitter:title` = "Lovable App" (leftover default, while `og:title` was customised); default `og:image` = `https://lovable.dev/opengraph-image-p98pqg.png` — [fast-offer-map](https://fast-offer-map.lovable.app/), [ai-native-startup-playbook](https://ai-native-startup-playbook.lovable.app/)
- Observed auto-generated OG screenshots hosted at `pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/...` with filenames containing `id-preview-...lovable.app-<timestamp>.png` or prefix `lovp_` — [fast-offer-map](https://fast-offer-map.lovable.app/), [maryevelyndesigns](https://maryevelyndesigns.lovable.app/)
- Observed on all 3 Lovable sites, including the heavily customised one: `<script defer src="/__l5e/events.<hash>.js" data-artifact-kind="..." data-artifact-id="..." data-commit-sha="...">`; also image assets under `/__l5e/assets-v1/<uuid>/` — same three URLs above. This is the most robust Lovable marker I found.
- Observed HTML comment `<!-- IMPORTANT: DO NOT REMOVE THIS SCRIPT TAG OR THIS VERY COMMENT! -->` followed by `<aside id="lovable-badge" ... aria-label="Edit with Lovable"><a id="lovable-badge-cta" href="https://lovable.de...">` (the "Edit with Lovable" badge) — [ai-native-startup-playbook](https://ai-native-startup-playbook.lovable.app/)
- Observed response header `x-deployment-id` on Lovable hosting behind Cloudflare — [fast-offer-map](https://fast-offer-map.lovable.app/)
- Observed string `lovable-uploads` 16 times in a Lovable JS bundle (`/assets/index-*.js`) — [ai-native-startup-playbook](https://ai-native-startup-playbook.lovable.app/)
- Observed two app shapes: older/simple Vite SPA (`<div id="root"></div>`, single `/assets/index-<hash>.js` + `.css`) and newer server-rendered pages with React Suspense comment markers (`<!--$-->`, `<!--/$-->`), `/assets/styles-<hash>.css` and many `modulepreload` chunks (including a chunk named `sparkles-<hash>.js`, i.e. the lucide Sparkles icon) — [fast-offer-map](https://fast-offer-map.lovable.app/), [maryevelyndesigns](https://maryevelyndesigns.lovable.app/)
- Escape.tech says it derived "three independent fingerprinting methods" for Lovable apps but did not publish them — [Escape methodology](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/)

Base44 (Wix-owned)
- Wappalyzer-fork fingerprint: only `<meta name="apple-mobile-web-app-title" content="base44">` — [enthec/webappanalyzer b.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/b.json). Observed sites had customised this value, so that rule alone would miss them.
- Observed on both Base44 sites: `<meta name="base44-analytics" content="on">` and `<meta name="base44-visitor-tracking" content="on" data-source="default">`; favicon and OG images served from `media.base44.com/images/public/<24-hex app id>/...`; response header `via: 1.1 Caddy` behind Cloudflare — [dannyplanzportfolios](https://dannyplanzportfolios.base44.app/), [startup-financial-planning-suite](https://startup-financial-planning-suite.base44.app/)
- Observed badge script `<script async src="/static/js/badge.js" data-app-id="<24-hex>" data-platform-url="https://app.base44.com">` — [dannyplanzportfolios](https://dannyplanzportfolios.base44.app/)
- Observed hidden SEO block `<div id="seo-snapshot" data-seo-source="builder" style="position:absolute;width:1px;height:1px;...clip:rect(0,0,0,0)...">` inside `#root` — [startup-financial-planning-suite](https://startup-financial-planning-suite.base44.app/)
- Observed in the JS bundle: `base44_access_token`, `base44SharedInstances`, `base44_analytics_session_id`, `base44.app` strings — [startup-financial-planning-suite](https://startup-financial-planning-suite.base44.app/)
- Observed sloppiness: `<link rel="icon" type="image/svg+xml" href=".../logo.png">` (PNG declared as SVG) on both Base44 sites — same URLs.

Bolt.new (StackBlitz)
- Observed response header `x-powered-by: Bolt.new`, plus `x-nf-request-id` (Netlify-backed hosting) on `*.bolt.host` — [web-poster-hub](https://web-poster-hub-agenc-7f3p.bolt.host/)
- Observed badge script `<script async src="https://bolt.new/badge.js?s=<uuid>">` — same URL
- Observed favicon filename `/ChatGPT_Image_Jun_5,_2026,_02_12_21_PM.png` (an unrenamed ChatGPT image export) — same URL. Filenames like this are a direct, user-side AI tell.
- Wappalyzer's "Bolt" entries are Bolt CMS and Bolt Payments, not Bolt.new, a false-match risk for naive name matching — [enthec/webappanalyzer b.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/b.json)

Other builders (from the Wappalyzer-fork fingerprint set, not observed by me)
- Hostinger Horizons (AI builder): header `X-Powered-By: Hostinger Horizons` and `<meta name="generator" content="Hostinger Horizons">`. Hostinger's classic Website Builder: `<meta name="generator" content="Hostinger Website Builder">`, scripts from `userapp.zyrosite.com` — [enthec/webappanalyzer h.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/h.json)
- Emergent: script src `assets.emergent.sh` — [enthec/webappanalyzer e.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/e.json)
- Durable: scripts from `cdn.durable.co` — [enthec/webappanalyzer d.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/d.json)
- Dorik AI: `link[href*='cdn.dorik.com']`, `section[class*='dorik-section']` — [d.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/d.json)
- B12: scripts `cdn.b12.io`, JS `b12.banner` — [b.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/b.json)
- Replit: headers `replit-cluster`, or `expect-ct` containing `.repl.it/` (header-only, no HTML marker) — [r.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/r.json)
- Framer Sites: script src `framerusercontent.com`; JS `Framer`, `__framer_importFromPackage` — [f.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/f.json)
- Webflow: `html[data-wf-site]`, `<meta name="generator" content="Webflow">`, JS `Webflow` — [w.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/w.json)
- Wix: `<meta name="generator" content="Wix.com Website Builder">`, headers `X-Wix-Request-Id` / `X-Wix-Renderer-Server`, scripts `static.parastorage.com`, images `static.wixstatic.com` — [w.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/w.json)
- Squarespace: header `server: Squarespace`, JS `Static.SQUARESPACE_CONTEXT` — [s.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/s.json)
- Bubble (no-code, not AI-first): headers `x-bubble-perf`, `x-bubble-capacity-*`, JS `bubble_version` — [b.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/b.json)
- Hosts often under AI builders: Vercel (`x-vercel-id`, `server: Vercel`), Netlify (`server: Netlify`, `X-NF-Request-ID`, `*.netlify.app`) — [v.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/v.json), [n.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/n.json)
- Base44, Create.xyz, Bolt.new, Vibe Studio and Lovable apps were discovered at scale by Escape via platform subdomains, showcase pages (launched.lovable.dev), subdomain enumeration, Shodan, and subreddit posts — [Escape methodology](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/)

### Inferences
- Rank signals for the audit app: (1) explicit builder markers (badge scripts, `x-powered-by`, generator/author meta, builder asset hosts, `/__l5e/`) = near-certain builder attribution; (2) leftover defaults (`twitter:title` "Lovable App", default Lovable og:image, `ChatGPT_Image_*` filenames, generic titles like "Home Landing Page") = strong "unpolished AI output" signal; (3) hostname on a builder subdomain (`*.lovable.app`, `*.base44.app`, `*.bolt.host`) = certain.
- Webflow, Wix, Squarespace and Framer fingerprints prove the builder, not AI generation. All four now ship AI site generators, but the output carries the same markers as hand-built sites. Report them as "site builder", not "AI-generated".
- Response headers matter. Bolt's clearest marker is a header, and Replit's only marker is a header, so the fetcher should record headers, not just HTML.
- An SPA with an empty `<div id="root"></div>` and no server-rendered text (seen on Bolt and older Lovable/Base44) is a weak quality tell (poor SEO and no-JS content) but common to all Vite React apps.

### Gaps
- v0 (Vercel): I found no documented or observed v0-specific marker in deployed output. A search for a `generator: v0` meta tag turned up only Next.js metadata docs. v0 output looks like a generic Next.js site on Vercel (`/_next/static/`, `x-vercel-id`). Unverified: whether v0-scaffolded `layout.tsx` sets a generator field, and whether `v0-<name>.vercel.app` hostnames are the default.
- Same (same.new), Readdy, Create.xyz/Anything, Firebase Studio, Google AI Studio, Tempo, Softgen, Rork: no fingerprints found in the Wappalyzer fork and none observed. same.new itself returned a Vercel security checkpoint.
- Emergent: only the `assets.emergent.sh` rule. The "Made with Emergent" badge and its default hosting domain were not verified.
- Lovable markers can change. `lovable.dev` and `launched.lovable.dev` returned Cloudflare challenges to curl, so I could not check docs or the showcase. Older markers I know from training (`cdn.gpteng.co/gptengineer.js`, `data-lov-id` from the `lovable-tagger` dev plugin) were not present in the bundles I fetched, so their current status is unverified.
- Whether these markers persist on custom domains (as opposed to builder subdomains) was not tested.
- Default favicons per builder were not catalogued (observed favicons were user-supplied).

## Code-style tells in shipped markup and source

### Takeaway
Tailwind + shadcn/ui + Radix + lucide is the default stack of Lovable, Bolt and v0, so it raises the prior. It is also the most popular hand-written React stack, so on its own it is a stack fingerprint, not evidence of AI. The more indicative style tells are leftovers (unchanged defaults, unrenamed AI image filenames, generic copy), not class density. I found no study that measures Tailwind density, div soup or comment density as AI indicators in deployed sites.

### Cited Findings
- Wappalyzer detects shadcn/ui from the CSS custom property `--destructive-foreground` (implies Radix UI and Tailwind CSS) — [enthec/webappanalyzer s.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/s.json)
- Wappalyzer detects Radix UI from CSS vars such as `--radix-accordion-content-height`, `--radix-popover-trigger-width`, `--radix-select-trigger-width`, `--radix-tooltip-content-transform-origin`, `--radix-toast-swipe-move-x`, and the DOM attribute `[data-radix-collection-item]` — [enthec/webappanalyzer r.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/r.json)
- Observed in a Lovable site's compiled CSS (89,864 bytes): the full shadcn token set (`--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted-foreground`, `--destructive-foreground`, `--card`, `--popover`, `--accent`, `--ring`, `--radius`, `--chart-1..5`) plus shadcn sidebar tokens (`--sidebar`, `--sidebar-accent`, `--sidebar-border`, `--sidebar-ring`, `--sidebar-width`, `--sidebar-width-icon`) on a one-page landing site with no sidebar. Colours were in `oklch(...)`, consistent with the Tailwind v4 default palette — [fast-offer-map CSS](https://fast-offer-map.lovable.app/assets/styles-DZ-sf3s_.css)
- Observed shadcn semantic utility classes in SSR markup: `min-h-screen bg-background text-foreground`, `sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md`, `mx-auto flex max-w-6xl items-center justify-between px-6 py-4` — [fast-offer-map](https://fast-offer-map.lovable.app/)
- Observed lucide icon library in a Bolt bundle (27 occurrences of `lucide`) and a lucide `sparkles` chunk in a Lovable build — [web-poster-hub bundle](https://web-poster-hub-agenc-7f3p.bolt.host/assets/index-BhdhQ_39.js), [fast-offer-map](https://fast-offer-map.lovable.app/)
- Observed no `sourceMappingURL` in the Lovable bundle checked, so exposed source maps are not the default there. `console.error(` occurred 9 times, which is normal for React production builds, not a leftover-debug signal — [ai-native-startup-playbook bundle](https://ai-native-startup-playbook.lovable.app/)
- Observed generic default copy: page title and H1 "Home Landing Page" on a Base44 site — [startup-financial-planning-suite](https://startup-financial-planning-suite.base44.app/)
- Machine- and human-written code differ measurably in lexical diversity, conciseness and naturalness (the "Between Lines of Code" / DetectCodeGPT paper), but that analysis was on source functions, not deployed web bundles — [arXiv 2401.06461](https://arxiv.org/pdf/2401.06461)

### Inferences
- Treat as stack fingerprints (low weight, high base rate among human devs): Tailwind classes, shadcn CSS vars, `data-radix-*`, `data-state="open|closed"`, lucide inline SVGs (`class="lucide lucide-<name>"`), oklch palette.
- Treat as moderate AI or template-leftover tells: unused shadcn token families (sidebar or chart vars on a site with no sidebar or charts), untouched default palette values, the lucide `Sparkles` icon in hero or CTA areas, generic titles and headings, placeholder text, `example.com` or `#` links, unrenamed `ChatGPT_Image_*` or `image-<uuid>` assets.
- Over-commenting, AI-style comments ("// Add more items as needed") and leftover `console.log` only survive in unminified code or exposed source maps. Production Vite/Next builds strip comments, so with HTML+CSS-only fetching these will rarely be observable. Inline `<script>` blocks and unbundled static sites are the exception.
- ARIA misuse and div soup are generic quality findings. Report them as accessibility issues, not AI attribution.

### Gaps
- No source found that quantifies Tailwind class density, inline-SVG counts, or comment density as discriminators between AI-built and human-built deployed sites.
- No 2025-2026 study found on AI-typical comments in exposed production source maps.
- I did not verify current shadcn/ui CSS variable defaults against ui.shadcn.com (only Wappalyzer's rule and observed CSS).

## Detectors of AI-generated code

### Takeaway
Academic detectors report 90-99% accuracy in-distribution, but accuracy drops sharply with unseen generators, short inputs, paraphrasing, adversarial edits and hybrid human-AI code. AICD Bench (2026) calls current performance "far below practical usability". Commercial code-detector accuracy claims are vendor-reported and not independently validated. No detector I found is evaluated on minified production JS bundles, so none can be relied on for a deployed-site audit.

### Cited Findings
- GPTSniffer (CodeBERT-based, Nguyen et al., JSS / ESEM 2024 journal-first): classified 99 of 100 snippets correctly vs GPTZero 64 of 100, in a paired-training setting — [arXiv 2307.09381](https://arxiv.org/pdf/2307.09381); [ESEM 2024 listing](https://conf.researchr.org/details/esem-2024/esem-2024-journal-first/2/GPTSniffer-A-CodeBERT-based-classifier-to-detect-source-code-written-by-ChatGPT); [code](https://www.github.com/MDEGroup/GPTSniffer)
- DetectCodeGPT (zero-shot, "Between Lines of Code"): average AUROC 0.8308, vs 0.6507 for GPTSniffer and 0.7724 for Log Rank on their benchmark. That is, the supervised GPTSniffer generalises poorly — [arXiv 2401.06461](https://arxiv.org/pdf/2401.06461)
- Contrastive-learning study: GPTSniffer errs on highly similar human/ChatGPT function pairs that CodeGPTSensor handles — [arXiv 2411.04704](https://arxiv.org/pdf/2411.04704)
- Empirical study "How Far Are We?": zero-shot LLM detectors often below 0.6 accuracy. Static-feature models reach ~89.9% on ChatGPT code but 73.4% on Gemini Pro code — [arXiv 2411.04299 via ResearchGate](https://www.researchgate.net/publication/391583470_An_Empirical_Study_on_Automatically_Detecting_AI-Generated_Source_Code_How_Far_Are_We) (figures from search snippet; full text not read)
- Droid / DroidDetect: ~99 F1 in main setting, falling to ~91-95 when input is cut from 512 to 128 tokens — [arXiv 2507.10583](https://arxiv.org/html/2507.10583v1) (snippet-level)
- Adversarial training: CodeGPTSensor+ 0.970 accuracy (HMCorp-Java) and 0.992 (HMCorp-Python), while baseline CodeGPTSensor drops to 0.260 on adversarially modified Python — [arXiv 2507.13123](https://arxiv.org/pdf/2507.13123) (snippet-level)
- AICD Bench: ~2M examples, 77 models from 11 families, 9 languages. Tasks are binary detection under shift, model-family attribution, and human/machine/hybrid/adversarial classification. Performance "remains far below practical usability", worst under distribution shift and for hybrid or adversarial code. The abstract does not mention minified or obfuscated code — [arXiv 2602.02079](https://arxiv.org/abs/2602.02079)
- Other benchmarks: CodeMirage (10 languages, ~210k samples, includes paraphrased code) — [arXiv 2506.11059](https://arxiv.org/pdf/2506.11059); HybridCodeAuthorship (line-level authorship) — [arXiv 2606.12620](https://arxiv.org/pdf/2606.12620); Code Fingerprints (attribution to specific LLMs) — [arXiv 2603.04212](https://arxiv.org/pdf/2603.04212)
- Commercial: Copyleaks sells an AI source-code detector and claims 99%+ accuracy. GPTZero's prose benchmark claims 99.76% accuracy and 0.08% FPR. A GPTZero-run comparison puts Copyleaks (prose) at 90.7% accuracy and 5.26% FPR. All are vendor or competitor numbers on prose, not code — [GPTZero comparison](https://gptzero.me/news/gptzero-vs-copyleaks-vs-originality/); [AI Detector Accuracy Tracker](https://programs.com/resources/ai-detector-accuracy/); [fast.io 2026 roundup](https://fast.io/resources/best-ai-code-detectors-2026/) (roundup says a competitor's claimed 98% performed at chance in one team's test; secondary, unverified)

### Inferences
- Minification removes comments, whitespace, original identifiers and formatting, which are the stylistic features these detectors depend on. Bundles also mix framework and library code (React, Radix, lucide) that dwarfs the app-specific code. Running a code detector on a production bundle should be treated as unsupported, and its output should not be surfaced as a score.
- If the audit app reports anything, report builder fingerprints (deterministic) and keep "AI-written code probability" out of the product, or label it experimental with the AICD Bench caveat.

### Gaps
- No paper or tool found that evaluates AI-code detection on minified or bundled JavaScript, or on HTML/CSS markup.
- No independent, code-specific false-positive rate found for Copyleaks, GPTZero or other commercial code detectors. GPTZero's code-detection status is contradictory across sources.
- Full texts of 2411.04299, 2507.10583 and 2507.13123 were not read. Their numbers come from search snippets.

## Security and quality issues typical of vibe-coded sites

### Takeaway
The documented pattern is Supabase-backed apps whose public anon key is (by design) in the bundle, while Row-Level Security is missing or permissive (CVE-2025-48757, 170 of 1,645 Lovable apps). A worse variant is a service_role key shipped to the browser. A passive audit can safely flag keys and endpoints present in fetched JS and decode a JWT's role claim locally. Querying the Supabase or Firebase API with those keys, replaying requests without auth, or calling register/OTP endpoints is active testing and must not be done against third-party sites.

### Cited Findings
- CVE-2025-48757 (CVSS 9.3, CWE-863): insufficient RLS policies in Lovable-generated sites through 2025-04-15 let remote unauthenticated attackers read or write arbitrary tables — [SentinelOne CVE entry](https://www.sentinelone.com/vulnerability-database/cve-2025-48757/); [OpenCVE](https://app.opencve.io/cve/CVE-2025-48757)
- Researcher's statement (Matt Palmer). Flaw found 2025-03-20 on Linkable by inspecting network requests and modifying a query. Supabase `anon` keys are meant to be public; missing RLS is the root cause. Scan finished 2025-03-21: 1,645 projects analysed, 303 endpoints across 170 projects (~10.3%) with inadequate RLS. Exposed data included users, transactions, subscriptions and API tokens. Method: load each homepage, capture requests to `*.supabase.co`, rewrite them to select all rows (active). Lovable 2.0 (2025-04-24) added a "security scan" that only checks that some RLS policy exists. CVE published 2025-05-29 — [mattpalmer.io statement](https://mattpalmer.io/posts/statement-on-CVE-2025-48757/)
- Other write-ups say permissive policies like `USING (true)` were common, and one claims service_role key exposure in Lovable bundles. The latter conflicts with the RLS-focused primary account and is unverified — [habr](https://habr.com/ru/post/918180); [unpwned.io](https://unpwned.io/platforms/lovable); [Superblocks](https://www.superblocks.com/blog/lovable-rls-breach)
- Escape.tech (2025-10-29). Scanned 5,600+ public vibe-coded apps (~4,000 Lovable, ~449 Create.xyz, ~159 Base44, plus Vibe Studio and Bolt.new). Found 2,000+ vulnerabilities, 400+ exposed secrets, 175 PII exposures (medical records, IBANs, phones, emails). Secrets included anon JWTs in Lovable bundles tied to Supabase PostgREST, and Supabase service-role keys "often retrievable from frontend bundles". Most critical issues were reachable without auth. Methods mixed passive bundle analysis ("Visage Surface Scanner", read-only) with path brute-forcing, passive DAST, token tests and unauthenticated request replay, which is active — [Escape methodology](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/)
- Base44 (Wiz Research, July 2025). Two undocumented endpoints (`/api/apps/{app_id}/auth/register` and OTP verification) required no auth, letting anyone register into private apps with only the `app_id`. That id is "hardcoded in application manifest paths" and appears in URLs. It bypassed SSO. Found 2025-07-09 and patched within 24h; Wix reported no evidence of abuse — [Wiz blog](https://www.wiz.io/fr-fr/blog/critical-vulnerability-base44); [The Hacker News](https://thehackernews.com/2025/07/wiz-uncovers-critical-access-bypass.html); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/authentication-flaw-base44/)
- Observed: Base44 pages expose the 24-hex `app_id` in `data-app-id` on the badge script and in `media.base44.com/images/public/<app_id>/` URLs. This is passively visible and was the input to the Wiz bypass, but its presence is not itself a vulnerability post-patch — [dannyplanzportfolios](https://dannyplanzportfolios.base44.app/)
- Smaller 2026 scans: one found 1 of 99 apps shipping a secret key to the browser, while 37% exposed a Supabase anon key (expected by design) — [ShipSniffer](https://shipsniffer.com/blog/vibe-coded-app-security-2026). RedHunt Labs reportedly found leaked secrets on ~26,000 of ~130,000 sites (16,000+ Firebase, 3,000+ Supabase credentials), and Symbiotic reported 98% of 1,072 vibe-coded apps had flaws. These are vendor blogs and secondary reports, primary figures not verified — [Symbiotic](https://www.symbioticsec.ai/blog/we-scanned-1-072-vibe-coded-apps-98-had-security-flaws); [VentureBeat](https://venturebeat.com/security/vibe-coded-apps-shadow-ai-s3-bucket-crisis-ciso-audit-framework)
- Observed: none of the 3 checked bundles (Lovable, Base44, Bolt) contained a `*.supabase.co` URL or an `eyJhbGciOi` JWT prefix. Absence in a tiny sample says nothing about prevalence — same sample sites.

### Inferences
Passive checks (safe on third-party sites, using only the fetched HTML, linked CSS/JS and response headers):
- Regex for Supabase project URLs (`https://<20 chars>.supabase.co`) and JWTs. Base64-decode the JWT payload locally and flag `"role":"service_role"` as critical. `"role":"anon"` is informational only, with a note that RLS cannot be verified passively.
- Firebase `apiKey`/`authDomain` config is public by design (informational). Flag OpenAI `sk-`, Anthropic `sk-ant-`, Stripe `sk_live_`, Resend/SendGrid/Twilio secrets, and AWS `AKIA` keys in client JS as critical.
- `.map` file referenced via `sourceMappingURL` (fetching a referenced public file is a passive GET; optional).
- Missing security headers (CSP, HSTS, X-Frame-Options).
- Exposed builder ids (`data-app-id`) as informational only.

Active (do not run against third-party sites):
- Querying Supabase PostgREST or Firebase with harvested keys, including a harmless `select`.
- Replaying requests without auth headers.
- Calling auth, register or OTP endpoints.
- Path brute-forcing or fuzzing.
- Probing `/api/*` routes not linked from the page.
- Testing whether a found key is live.

Palmer's and Escape's verification steps fall into this category.

### Gaps
- Current Lovable/Base44 defaults for RLS (for example whether RLS is now enabled by default with owner policies) were not verified from vendor docs, because lovable.dev blocked curl with Cloudflare.
- Escape's primary report PDF and RedHunt Labs' original post were not read. Their figures come from the methodology page or from secondary sources.
- No primary incident report found specific to Bolt.new, v0, Replit or Emergent deployed apps leaking secrets (Replit's July 2025 database-deletion incident concerns agent behaviour, not deployed-site markup, and was not researched here).
