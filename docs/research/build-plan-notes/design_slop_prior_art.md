# Frontend design slop detector: prior art and checklist

Scope: a new, separate Web Rescue Room agent that flags a site that looks generic, template-made or AI-site-builder default, and says what to customise. Inputs available: fetched HTML + headers, a capped fetch of linked CSS, PageSpeed Insights (PSI) result incl. screenshot. No headless browser. Gateway may lack image input. Researched 2026-11-16.

## What visual and front-end tells are widely described as AI slop or template default?

### Takeaway
There is now a fairly stable, named catalogue of tells, and the best single source is the open-source Impeccable detector (Apache-2.0, 62 deterministic rules, 23+ tagged "slop"). Every serious source stresses that each tell alone is fine; the fingerprint is the cluster (Inter + indigo/purple gradient + three icon cards + eyebrow chip hero), so the agent should score co-occurrence, never single hits.

### Cited Findings
- Local skill guidance: AI design "clusters around three looks": warm cream background near #F4F1EA with high-contrast serif display and terracotta accent; near-black with a single acid-green or vermilion accent; broadsheet layout with hairline rules, zero border-radius, dense columns. Also flags the hero "big number with a small label, supporting stats, and a gradient accent", decorative 01/02/03 numbered markers, and excess animation as AI tells. — [a local copy of the frontend-design skill](file://a local copy of the frontend-design skill)
- Impeccable rule catalogue (from the repo's golden `--list-rules` output), slop-category rules: side-tab (thick coloured border on one side of a card, "the most recognizable tell"), border-accent-on-rounded, overused-font ("Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, and Space Grotesk"), flat-type-hierarchy (heading/body ratio < 1.25 at every step), gradient-text, ai-color-palette ("Purple/violet gradients and cyan-on-dark"), cream-palette, nested-cards, monotonous-spacing, bounce-easing, pulsing-dot, blinking-cursor, shape-assembled-illustration (hero-sized inline SVG built from primitives), dark-glow (zero-offset chromatic box/text-shadow), radial-halo, radial-spotlight-glow, marquee, icon-tile-stack ("small rounded-square icon container above a heading is the universal AI feature-card template"), italic-serif-display (Fraunces, Recoleta, Playfair, Newsreader italic hero), hero-eyebrow-chip, kicker-above-heading, numbered-section-labels, em-dash-overuse, marketing-buzzword, aphoristic-cadence, oversized-h1, extreme-negative-tracking, gpt-thin-border-wide-shadow, repeating-stripes-gradient, codex-grid-background, theater-slop-phrase. Quality rules include broken-image (empty/placeholder src), low-contrast, line-length, tight-leading, skipped-heading. — [impeccable list-rules golden file](https://raw.githubusercontent.com/pbakaus/impeccable/main/tests/oracle/golden/detect-list-rules-json.json); [repo](https://github.com/pbakaus/impeccable)
- Impeccable's purple detector uses hue 260–310° on h1–h3 or large saturated text, plus Tailwind `from-purple/violet` + `to-purple/violet` class pairs; it is suppressed when the site's own design system declares a purple. — [rules.rs](https://raw.githubusercontent.com/pbakaus/impeccable/main/crates/core/src/checks/rules.rs)
- Impeccable itself labels hard-offset-shadow "a review prompt, not evidence of AI authorship", and em-dash-overuse fires only at ≥8 em-dashes near one per 500 characters. — [list-rules golden file](https://raw.githubusercontent.com/pbakaus/impeccable/main/tests/oracle/golden/detect-list-rules-json.json)
- 925 Studios: the fingerprint is Inter, an indigo-to-purple gradient behind a dark hero, a gradient "Get Started" button, three evenly spaced rounded cards with soft shadows, thin-line generic icons on each card. "None of these choices are bad on their own… All of them together is the AI fingerprint." "Inter is a genuinely excellent typeface, which is exactly why it became the default." "An unchosen gradient in the exact hue every model defaults to is the problem." — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Commentary attributes convergence to the shared stack: Tailwind defaults, shadcn/ui on Radix, Lucide icons; "the same bg-indigo-500 purple accent"; indigo/violet is Tailwind's default so it "reads as untouched"; advice "don't just rename indigo to primary". — [codemyspec](https://codemyspec.com/blog/vibe-coded-websites-look-the-same); [DEV: every Next.js site looks the same](https://dev.to/dellboyan/every-nextjs-website-is-starting-to-look-the-same-12a6); [Matthew Blode](https://matthewblode.com/blog/you-dont-have-to-make-ai-slop) (search-snippet level, not fully read)
- YouWare engineering blog names "Purple Gradient Fatigue" and links the hue to model defaults (vendor marketing, anecdotal). — [YouWare](https://www.youware.com/blog/how-we-escaped-the-purple-prison-of-ai-frontends)
- Pushback: "so does any site using the same component libraries"; many professional designers like the shadcn aesthetic on its merits. — [search summary of codemyspec / DEV threads](https://codemyspec.com/blog/vibe-coded-websites-look-the-same)

### Inferences
- The tells fall into four detectable families: type (font family, scale ratio, tracking), colour (purple/indigo/cyan-on-dark, cream, gradient text, glows), layout/component (icon-tile cards in threes, eyebrow chip, nested cards, side-tab, bento/three-tier pricing/FAQ accordion), imagery (placeholder, stock, primitive-shape SVG, generic 3D blobs).
- Bento grids, stock 3D blobs and generic AI illustrations appear in the task brief but I found no rule or primary source defining them precisely; treat them as screenshot-only, model-judged, low-severity.

### Gaps
- No measured base rate for any tell (how often Inter or indigo-500 appears on hand-built vs AI-built sites). Impeccable's thresholds are expert-set, not benchmarked.
- Did not read Impeccable's site page impeccable.style/slop; rule count differs across secondary write-ups (24, 27, 37, 59, 62). The repo README says 62 rules at current version.

## Which tells can code detect from fetched HTML + linked CSS, no browser?

### Takeaway
Builder identity is detectable reliably from a short list of markers; style tells (fonts, colours, Tailwind defaults, shadcn tokens, icon libraries, placeholder images) are detectable as raw declarations but not as rendered results (no computed styles, no layout). The MIT-licensed sloptotal project is the best evidence base for AI-builder markers and explicitly refuses to infer AI authorship from style signals.

### Cited Findings
Builder and generator markers (all observable in HTML or response headers):
- Lovable: `cdn.gpteng.co/gptengineer.js`; `/lovable-uploads/` asset path; `lovable-badge` element; `/~flock.js` (weak); default OG image `lovable.dev/opengraph-image` and `@lovable_dev` twitter card. `lovable-tagger` is dev-only, not deployed. — [sloptotal SITE_FINGERPRINTS.md](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md). Wappalyzer-fork adds `<meta name="author" content="lovable">`, script src `.lovable.app/`, JS global `LOV_SELECTOR_SCRIPT_VERSION`, cookie `lovable-preview-mode`. — [enthec/webappanalyzer l.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/l.json). GitHub code search: ~34k files contain `cdn.gpteng.co/gptengineer.js`, ~59k contain `lovable.dev/opengraph-image` (my `gh api search/code` run, 2026-11-16).
- v0: `<meta name="generator" content="v0.app">` (older `v0.dev`); ~25k `app/layout.tsx` files with `generator: "v0.app"`. — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md)
- Bolt: `X-Powered-By: Bolt.new` header on every sampled `*.bolt.host` site; `bolt.new/badge.js`, `bolt.new/deployed-preview-script.js`. — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md)
- Base44: `data-platform-url="https://app.base44.com"`, `base44_access_token`, `base44.com/images/public/` (sloptotal); `<meta name="apple-mobile-web-app-title" content="base44">` (webappanalyzer). — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md); [webappanalyzer b.json](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/b.json)
- Replit: `replit.com/public/js/replit-dev-banner.js`, `replit-badge`; Same: `same-assets.com`; Anything: `*.created.app`; Emergent: `*.emergent.host`, `__emg_vid`/`__emg_sid` cookies, `assets.emergent.sh/scripts/emergent-main.js`. — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md)
- Hostinger Horizons (AI builder): `<meta name="generator" content="Hostinger Horizons">` or `X-Powered-By: Hostinger Horizons`. Dorik AI: `cdn.dorik.com` link or `section[class*='dorik-section']`. Durable: script `cdn.durable.co`. B12: JS `b12.banner`. Gamma: cookie `gamma_visitor_id`. — [webappanalyzer](https://github.com/enthec/webappanalyzer/tree/main/src/technologies)
- No-code builders (webappanalyzer): Framer `framerusercontent.com` script src, JS `__framer_importFromPackage`; Webflow `<meta name="generator" content="Webflow">`, `html[data-wf-site]`; Wix `<meta name="generator" content="Wix.com Website Builder">`, `static.parastorage.com`, headers `X-Wix-Request-Id`; Squarespace header `server: Squarespace`, JS `Static.SQUARESPACE_CONTEXT`; Carrd canonical `*.carrd.co`; Webstudio `html[data-ws-last-published]`; Webnode/GoDaddy/Mobirise/Readymag generator metas; Mobirise and Strikingly HTML comments; Tilda `tildacdn`; Weebly `editmysite.com`; Jimdo headers `X-Jimdo-Wid`; Duda `dd-cdn.multiscreensite.com`; Hostinger Website Builder `userapp.zyrosite.com`; Super `super-static-assets.`; Softr `softr-files.com`; Plasmic `div.plasmic_default__all`; Builder.io `[data-builder-content-id]`, `cdn.builder.io`; Notion `html.notion-html`; Google Sites `[data-abuse-proto*='https://sites.google.com/']`; Elementor generator meta and `/wp-content/plugins/elementor/`. — [webappanalyzer technologies](https://github.com/enthec/webappanalyzer/tree/main/src/technologies)
- Component library / framework markers (webappanalyzer): shadcn/ui = CSS custom property `--destructive-foreground`; Tailwind = `/*! tailwindcss v… | MIT License */` banner or `--tw-` custom properties or the Play CDN script; Lucide = `svg.lucide`; Font Awesome = `fa-` classes or `fontawesome` script/link. — [webappanalyzer s.json / t.json / l.json / f.json](https://github.com/enthec/webappanalyzer/tree/main/src/technologies)
- Cursor and Windsurf are fingerprinted only via DNS TXT (`cursor-domain-verification`, `windsurf-verification=`), which says the owner uses the tool, not that the site was built with it. — [webappanalyzer c.json / w.json](https://github.com/enthec/webappanalyzer/tree/main/src/technologies)
- Licence: enthec/webappanalyzer is GPL-3.0 (LICENSE fetched 2026-11-16); sloptotal is MIT; Impeccable is Apache-2.0 (GitHub API). — [webappanalyzer LICENSE](https://github.com/enthec/webappanalyzer/blob/main/LICENSE); [sloptotal](https://github.com/pablocaeg/sloptotal); [impeccable](https://github.com/pbakaus/impeccable)
- sloptotal's stated limits: exported or Cursor/Claude Code-written code carries no marker ("No fingerprints is not evidence of hand-written code"); owners can remove markers; "Style signals used by other checkers (Tailwind class density, missing security headers, gradient heroes) are deliberately not used: hand-built sites share them, and no one has published a measurement showing they separate AI-built sites from others." Confirmation rule: one strong marker or any two markers = confirmed; one weak = possible. — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md)
- Impeccable can scan static HTML/CSS/JSX files deterministically, but URL scans need an installed Chrome/Chromium/Edge; the npm package is a launcher for a per-platform Rust binary (`@impeccable/cli-<os>-<arch>`) that otherwise downloads at runtime. — [impeccable README on npm](https://cdn.jsdelivr.net/npm/impeccable@latest/README.md)

Exemplar probe (my curl run, 2026-11-16, desktop Chrome UA) showing what HTML + one linked CSS reveals on distinctive brands:
- Airbnb: inline `font-family:'Airbnb Cereal VF','Circular',…`; custom-property namespace `--dls-*` (design language system), `--typography-titles-semibold`. — [airbnb.com](https://www.airbnb.com)
- Apple: global-header CSS `font-family:SF Pro Text,SF Pro Icons,Helvetica Neue…`. — [apple.com global header CSS](https://www.apple.com/api-www/global-elements/global-header/v1/assets/globalheader.css)
- Stripe: `font-family:sohne-var`, tokens `--hds-font-family`; it uses gradients (`linear-gradient(270deg,#ffd601 -380%,#ee30fb -60%,#635bff 110%)`), so a gradient alone is not slop. — [stripe.com CSS](https://b.stripecdn.com/mkt-ssr-statics/assets/_next/static/css/70d739dff01e0964.css)
- Mailchimp: `Means Web`, `Graphik Web`, `Tally` custom faces. — [mailchimp.com CSS](https://mailchimp.com/release/plums/cxp/css/common.e1c5f104.1.css)
- Microsoft: plain curl to /en-us got HTTP 403 from AkamaiNetStorage; with Accept/Accept-Language headers the HTML referenced `segoe-ui/west-european/...` font files. — [microsoft.com](https://www.microsoft.com/en-us)
- Linear: the first linked CSS was 1.5 KB and showed no font-family; HTML used `var(--font-monospace)` tokens. Its actual display face was not confirmed in this run.

### Inferences
- Builder detection: hand-write ~20 markers with citations to sloptotal (MIT) rather than vendoring the GPL-3.0 webappanalyzer JSON into the app; copying GPL data into the app bundle is a licence question I did not resolve.
- A shadcn/ui token set left at defaults is detectable from CSS text: presence of `--destructive-foreground`, `--muted-foreground`, `--card-foreground` plus their default HSL values. I did not fetch the shadcn default token values in this run, so the exact defaults must be pulled from the shadcn repo before coding.
- Tailwind default-palette usage is detectable by counting class tokens like `bg-indigo-500`, `from-purple-600`, `to-blue-500`, `text-gray-500` in HTML. Tailwind v4 compiles colours as `--color-indigo-500` custom properties, so CSS text also reveals which default palette entries shipped (not verified in this run).
- Brand distinctiveness has a positive signal too: a custom-named, self-hosted font (`@font-face` with a non-Google, non-system family) and a namespaced token system (`--dls-`, `--hds-`) are what the exemplars share. Scoring "has its own type and token identity" is fairer than scoring "uses Inter".
- Without computed styles, rules that need rendered size, contrast against the actual background, line length or element adjacency (icon-tile-stack, hero-eyebrow-chip, flat-type-hierarchy) can only be approximated from HTML structure plus class names. Mark them "possible", not "confirmed".
- Large sites block bare fetchers (Microsoft 403). The fetch must send a browser-like Accept header and the agent must report "could not fetch" rather than "no tells found".

### Gaps
- Framer, Webflow and Wix markers come from webappanalyzer only; I did not confirm them on live sites.
- No primary source for the exact shadcn/ui default token values or Tailwind v4 output format in this session.
- Not verified whether Impeccable's linux-x64 binary runs inside a Vercel function or fits its size limit.

## Which tells need the PSI screenshot and an image-capable model, and what is the code-only fallback?

### Takeaway
Layout-level tells (three-card row, bento grid, centred hero, stock 3D blob, generic AI illustration, cream/dark-plus-acid palettes as rendered) need the screenshot. If the gateway has no image input, decode the PSI JPEG in pure JS and quantise it to a 5–8 colour palette, then apply hue rules in code; that recovers palette tells only, not layout.

### Cited Findings
- Lighthouse `final-screenshot` audit returns `details.type: 'screenshot'` with `data: finalScreenshot.datauri` (a data URI). — [lighthouse final-screenshot.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/final-screenshot.js)
- Lighthouse's full-page screenshot is encoded as WebP (PNG only in tests), capped at 16383 px height. — [lighthouse full-page-screenshot.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/gather/gatherers/full-page-screenshot.js)
- Keyless PSI call from this machine failed: "Quota exceeded for quota metric 'Queries' and limit 'Queries per day'" (my run, 2026-11-16). — [PSI API](https://developers.google.com/speed/docs/insights/v5/get-started)
- Pure-JS candidates (npm registry, 2026-11-16): `jpeg-js` 0.4.4 BSD-3-Clause, no deps; `pngjs` 7.0.0 MIT, no deps; `quantize` 1.0.2 MIT, no deps (MMCQ); `image-q` 4.0.0 MIT, only @types/node; `culori` 4.0.2 MIT, no deps (colour spaces, hue, deltaE); `node-vibrant` 4.0.4 MIT, Node path pulls `@vibrant/image-node` → `@jimp/*` (pure JS but heavier); `colorthief` 3.5.0 MIT with peer dependency `sharp >=0.33.0` (native binary). — [npm registry](https://registry.npmjs.org/)
- node-vibrant uses MMCQ and returns named swatches (Vibrant, Muted, DarkVibrant…). — [node-vibrant via search summary](https://socket.dev/npm/package/node-vibrant)

### Inferences
- Best fallback stack: `jpeg-js` decode → downsample → `quantize` or `image-q` → `culori` for hue/lightness/chroma. All MIT/BSD, no native code, fit serverless.
- Avoid `colorthief` (sharp is native) and avoid needing WebP: use `final-screenshot` (data URI, above-the-fold) rather than `fullPageScreenshot` (WebP, would need a WASM decoder).
- Code-only palette rules from the quantised image: dominant background near #F4F1EA (cream look); near-black background with one high-chroma accent (dark-plus-acid look); a dominant accent in hue 260–310° (purple look, Impeccable's band); share of saturated pixels. These are colour facts the LLM can interpret without seeing the image.

### Gaps
- Did not confirm the image format of PSI's `final-screenshot` data URI (expected JPEG, unverified because of the quota error), nor the current PSI Lighthouse version's full-page format.
- No tested accuracy for "three-card row" or "bento grid" detection from a screenshot by any model.

## Existing tools, papers or posts that score genericness or detect AI-site-builder output

### Takeaway
One peer-reviewed study measures web-design homogenisation from screenshots; two open-source tools are directly reusable as donors (sloptotal for builder markers, Impeccable for style rules); several commercial "vibe-coded detector" sites exist but publish no method.

### Cited Findings
- Goree, Doosti, Crandall, Su, "Investigating the Homogenization of Web Design: A Mixed-Methods Approach", CHI '21: Internet Archive screenshots of Russell 1000, Alexa top 500 and Webby nominees; differences in colour, layout and learned features peaked 2008–2010 then fell to 2016, layout most (over 30% per press coverage); sites using Bootstrap, Font Awesome and jQuery UI looked more similar; the paper notes familiar patterns can aid usability. — [paper PDF](https://vision.soic.indiana.edu/papers/websimilarity2021chi.pdf); [TechRadar coverage](https://techradar.com/news/websites-becoming-more-and-more-similar-research-finds)
- sloptotal (MIT, 120 stars, updated 2026-11-03): builder detection from deployed markers, verified via crt.sh subdomains, live fetches and GitHub code search. — [sloptotal](https://github.com/pablocaeg/sloptotal)
- Impeccable (Apache-2.0, ~111k stars, pushed 2026-11-16): deterministic design linter, `--json`, exit code 2 on findings. — [impeccable](https://github.com/pbakaus/impeccable); [README](https://cdn.jsdelivr.net/npm/impeccable@latest/README.md)
- Commercial detectors: aiwebsitedetector.com (Lovable check, confidence tiers; rates `.lovable.app` domain definitive, `lovable-uploads` very high, generator meta medium) and seojuice.com "vibe coded" tool. Methods are vendor claims. — [aiwebsitedetector Lovable guide](https://aiwebsitedetector.com/blog/how-to-detect-lovable-app); [seojuice vibe-coded](https://seojuice.com/tools/vibe-coded/)

### Inferences
- The Goree finding gives an evidence-based reason to treat "untouched component library" as a similarity driver, which is the honest framing: the site looks like many others, not "AI made this".

### Gaps
- No open dataset or benchmark separates AI-built from hand-built sites by visual style.
- Did not read the CHI paper in full; the 30% figure is from press coverage.

## Framing, weak signals and recommendations

### Takeaway
Report "looks like a default" and "built on X", never "AI made this". Weight builder markers as facts, style tells as weak, and only escalate when several tells co-occur and no brand identity signal offsets them.

### Cited Findings
- "Any one of these is fine alone. All of them together is the AI fingerprint." — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Impeccable suppresses the purple rule when the site's own design system declares purple, and labels some rules review prompts, not authorship evidence. — [impeccable rules.rs](https://raw.githubusercontent.com/pbakaus/impeccable/main/crates/core/src/checks/rules.rs)
- sloptotal refuses style signals for authorship because hand-built sites share them. — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/main/docs/SITE_FINGERPRINTS.md)
- Stripe ships a purple-to-yellow gradient (`#635bff`, `#ee30fb`, `#ffd601`) as brand signature (my CSS probe). — [Stripe CSS](https://b.stripecdn.com/mkt-ssr-statics/assets/_next/static/css/70d739dff01e0964.css)

### Inferences
- Weak or false-positive-prone: Inter/Geist/Roboto alone; any gradient; Tailwind presence; Lucide or Heroicons; shadcn tokens with customised values; three cards (a real three-tier pricing table is legitimate); FAQ accordion; dark mode; em-dashes; serif italic display on an editorial site.
- Stronger: builder markers left in production (badge, default OG image, default favicon, default title such as the builder's project name); placeholder images (`placehold.co`, `via.placeholder.com`, `picsum.photos`, `images.unsplash.com` used unmodified, filenames like `hero-image.jpg`, `placeholder.svg`); shadcn tokens at default values plus Tailwind default indigo/violet plus Inter plus icon-tile cards together.
- Recommendation shapes for non-technical execs: remove builder badge and default share image (trust); pick one brand typeface for headings; replace default accent with a brand colour from logo; replace stock/placeholder imagery with real product, team or customer photos; break the three-identical-cards row with one proof element (a quote, number, or photo specific to the business).

### Gaps
- No user study on whether non-technical visitors notice or distrust these tells; trust impact is an inference.
