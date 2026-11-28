# Fact-check of steps 8 and 9 (text and design slop detectors) of the Web Rescue Room build plan, as of 16 November 2026

Scope: every factual claim in "Step 8" and "Step 9" of docs/PLAN.md, plus the step 8 and 9 rows of the borrow/build table. Verdicts: CONFIRMED, CORRECTED (with the correct version and source), UNVERIFIABLE (not checked in this pass, or no primary source reachable). Primary sources were fetched on 2026-11-16 (Wikipedia raw wikitext and revision API, GitHub repos and raw files, npm registry JSON, Lighthouse source, Google Search Central, PMC, arXiv).

## 1. Are the factual claims in steps 8 and 9 supported by primary sources?

### Takeaway
Most claims hold. Twelve need correcting. The ones that matter most:
- The sloptotal link is broken (the branch is master, not main).
- Three V1 builder markers are not in sloptotal at all.
- Impeccable has 31 rules tagged "slop", not "23 or more".
- Impeccable does have a WASM detect path.
- febbhav/signs-of-ai-design is CC BY-SA 4.0, not a "non-standard" licence.
- exifr was last released in August 2021, not 2022.
- Wikipedia's chatbot-link sign includes Grok's `referrer=grok.com`, not only `utm_source`.
- The Goree et al. paper link now redirects to a lab homepage.
- The plan's own donors (Impeccable, slop-score) contain em-dash checks, which conflicts with "em-dash counts removed".

### Cited Findings

**Step 8: detector-accuracy evidence**
- CONFIRMED. Liang et al.: seven detectors, 91 TOEFL essays, 88 US eighth-grade essays, average false-positive rate 61.3%, 19.8% flagged by all seven, 97.8% flagged by at least one. The PMC text reads: "All detectors unanimously identified 19.8% of the human-written TOEFL essays as AI authored, and at least one detector flagged 97.8%" — [PMC10382961](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)
- UNVERIFIABLE (not re-checked): the 5.19% eighth-grade figure, the OpenAI classifier shutdown wording and its 26% and 9% launch figures, and arXiv 2502.09747's 24% press-release estimate. The plan already labels these secondary or unverified.
- CONFIRMED. Google: "Appropriate use of AI or automation is not against our guidelines", and "Our focus on the quality of content, rather than how content is produced" — [Search Central, Feb 2023](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content)
- CONFIRMED, with a wording note. "no matter whether content is produced through automation, human efforts, or some combination of human and automated processes" appears in the [March 2024 blog](https://developers.google.com/search/blog/2024/03/core-update-spam-policies). The [spam policies page](https://developers.google.com/search/docs/essentials/spam-policies) words it differently: "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users… no matter how it's created." Quote the blog for the plan's phrase.
- CONFIRMED. Wikipedia says detectors "perform better than random chance, [but] these tools have non-trivial error rates". It also says "a 2025 study has shown that human ability to distinguish LLM text from human is no better than random chance" (Cheng et al., Advances in Simulation 10:66, 2025). The same section adds two figures the plan omits:
  - a German-theses study with "recognition rate of 57 % for AI texts and 64 % for human-generated texts";
  - a 2025 preprint where "expert" annotators caught 90% of AI text, with 3.3% false positives.

  Source: [Wikipedia: Signs of AI writing, §Caveats](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

**Step 8: Wikipedia as donor**
- CONFIRMED. The page carries `{{WikiProject advice|wikiproject=WikiProject AI Cleanup}}` and says the list is "descriptive, not prescriptive; it consists of observations, not rules" — [raw wikitext](https://en.wikipedia.org/w/index.php?title=Wikipedia:Signs_of_AI_writing&action=raw)
- UNVERIFIABLE in this pass: the CC BY-SA 4.0 status. Wikipedia's copyright page was not fetched. This is the standard Wikipedia text licence.
- CORRECTED (size). The plan says "about 250k characters". The current raw wikitext is 182,552 bytes (revision 1385960173, 2026-11-16). It was 224,999 bytes at the 7 October 2026 revision. It was read in full for this check, so the plan's "unread sections" caveat no longer applies (see the next bullets).
- CONFIRMED. All headings the plan names exist: "Communication intended for the user", "Phrasal templates and placeholder text" (with "Date placeholders" and "URL placeholders"), "Markup irregularities", "utm_source=", "High density of 'AI vocabulary' words", "Undue emphasis on significance, legacy, and broader trends", "Superficial analyses", "Avoidance of basic copulatives", "Negative parallelisms", "Rule of three", "Vague expression of connection or association", "'Awards and recognition' section", "Undue emphasis on notability, attribution, and media coverage" — [raw wikitext](https://en.wikipedia.org/w/index.php?title=Wikipedia:Signs_of_AI_writing&action=raw)
- CORRECTED (precision ordering). "Roughly in order of precision" is the plan's own ordering, not Wikipedia's. Wikipedia's own ranking reads: "As of October 2026, the most common signs of newly AI-generated text on Wikipedia… are Markdown, AI edit summaries, hedging disclaimers about source availability and usage, vague expression of connection or association, and undue emphasis on identification by primary sources." It calls two markup signs unambiguous:
  - triple-backtick code blocks: "most unambiguous of all";
  - `contentReference[oaicite:1]`-style leaked citation markup: "an unambiguous indicator".

  Plan check A4 omits oaicite and rates Markdown "Medium" — [Wikipedia, lead and §Markup irregularities](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED. The Markup section lists asterisks for bold, number signs for headings, `---` or `----` dividers, Markdown-style links and triple backticks. These match A4's list — [Wikipedia §Markup irregularities](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CORRECTED (A3 values). Wikipedia: "ChatGPT may add the UTM parameters `utm_source=openai` or `utm_source=chatgpt.com`… Microsoft Copilot may add `utm_source=copilot.com`… Grok uses `referrer=grok.com`. Other LLMs, such as Gemini or Claude, use UTM parameters less often." A check limited to `utm_source` misses Grok. Wikipedia also says this "near-definitively proves ChatGPT's involvement" but "doesn't prove… that ChatGPT also generated the writing". It notes rare exceptions where Google indexed URLs carrying the parameter. The plan's example finding, "so they were copied from a chatbot answer", is slightly stronger than the source — [Wikipedia §utm_source=](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED. Knowledge-cutoff statements are filed as "Statements about knowledge cutoffs (2022–2023)" under Historical indicators. "Prompt refusal" is also historical: "Outright refusals have become increasingly rare" — [Wikipedia §Historical indicators](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED. "Promotional and advertisement-like language (2023–2025)" is under Historical indicators. It was moved there on 2026-11-03 by user Gnomingstuff, with the edit summary "WP:BOLDly moving promotional tone sign to historical… (and tellingly all examples were old)" — [revision 1383597744](https://en.wikipedia.org/w/index.php?diff=1383597744)
- CONFIRMED. The "Style" section, previously unread, lists title case in headings, overuse of boldface, inline-header vertical lists, wrong heading levels, emoji at the start of section titles or list entries, and curly quotes. Its emoji subsection was "tagged as possibly historical" on 2026-10-21 (revision 1381281034) — [Wikipedia §Style](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED. The "Ineffective indicators" section, previously unread, lists perfect grammar, mixed registers, "bland" or "robotic" prose, "fancy" or formal prose, transition words in isolation, unsourced content, bizarre wikitext and correct wikitext. Em dashes are not listed as ineffective — [Wikipedia §Ineffective indicators](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED. "ChatGPT was launched to the public on November 30, 2022… if an edit was made before November 30, 2022, AI use can be safely ruled out" (§Signs of human writing). This supports the plan's pre-launch baseline — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED, via a different source. On "delve" fading, Wikipedia states delve "was famously overused by ChatGPT in 2023 and early 2024, but became less frequent later in 2024, then dropped off sharply in 2025", citing the Washington Post (Merrill et al., 13 Nov 2025). The Kobak-specific claim itself remains unverified — [Wikipedia §AI vocabulary](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- CONFIRMED, with a note. Seed phrases: "nestled" and "in the heart of" sit in the words-to-watch box of the now-historical promotional section. "Testament" is in the 2023 to mid-2024 vocabulary list. These seeds are period-specific — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

**Step 8: slop-score, antislop and humanizer**
- CORRECTED (licence nuance). slop-score is dual-licensed, and GitHub reports `NOASSERTION`:
  - MIT covers "JavaScript code in js/ (excluding wordfreq.js)" and "slop lists in data/";
  - `js/wordfreq.js` is Apache-2.0;
  - `data/large_en.msgpack.gz` is CC BY-SA 4.0.

  So `js/regexes-stage1.js` is MIT, as the plan says, but "slop-score, MIT" without qualification is incomplete — [slop-score LICENSE](https://github.com/sam-paech/slop-score/blob/main/LICENSE)
- CONFIRMED. The file exports exactly 10 stage-1 regexes and imports nothing: RE_NOT_BUT, RE_NOT_DASH, RE_PRON_BE_NOT_SEP_BE, RE_NP_BE_NOT_SEP_THEY_BE, RE_NO_LONGER, RE_NOT_JUST_SEP, RE_NOT_PERIOD_SAMEVERB, RE_SIMPLE_BE_NOT_IT_BE, RE_EMBEDDED_NOT_JUST_SEP, RE_DIALOGUE_NOT_JUST — [regexes-stage1.js](https://github.com/sam-paech/slop-score/blob/main/js/regexes-stage1.js)
- CORRECTED (conflict inside the plan). `RE_NOT_DASH` matches "not (just/only/merely) X" followed by a hyphen, en dash or em dash (`[—–]`). Porting all 10 regexes into check C brings back an em-dash-dependent pattern, while the same row says "Em-dash counts removed" — [regexes-stage1.js lines 20-23](https://github.com/sam-paech/slop-score/blob/main/js/regexes-stage1.js)
- CONFIRMED. Word lists: `slop_list.json` has 1,648 entries, starting "absently, abuzz, ached, acrid, adira, aedan, aelara". `slop_list_trigrams.json` has 430 entries, the first being "voice barely whisper". There is also a 200-entry bigram list the plan does not mention — [slop-score data/](https://github.com/sam-paech/slop-score/tree/main/data)
- CONFIRMED. Fiction and essay provenance: the README says the evaluated model "generates 150 creative writing outputs and 150 essay outputs" matched against "a precomputed list of words and trigrams which are overused in AI text compared to human baselines" — [slop-score README](https://github.com/sam-paech/slop-score)
- CONFIRMED: antislop-sampler is Apache-2.0 — [GitHub API](https://github.com/sam-paech/antislop-sampler)
- CONFIRMED: blader/humanizer is MIT (about 69.5k stars, pushed 2026-11-10). Its phrase content was not opened in this pass either — [repo](https://github.com/blader/humanizer)
- UNVERIFIABLE: the Kobak et al. list licence was not checked.

**Step 8: check F (image metadata) packages**
- CORRECTED (release date). exifr's latest release is 7.1.3, published **2021-08-05**, not 2022. The repo was last pushed 2024-03-29. The other claims are CONFIRMED: MIT, zero dependencies, 1,291,466 bytes unpacked (about 1.3 MB) — [npm registry](https://registry.npmjs.org/exifr); [repo](https://github.com/MikeKovarik/exifr)
- CONFIRMED, with an addition. @trustnxt/c2pa-ts 0.14.1 (2026-10-08) is Apache-2.0, 1,546,345 bytes unpacked, and describes itself as a "Pure TypeScript implementation". It has 8 runtime dependencies, which the plan does not mention (uuid, pkijs, cbor-x, crc-32, schema-dts, typed-binary, @noble/hashes, @peculiar/x509) — [npm registry](https://registry.npmjs.org/@trustnxt/c2pa-ts); [repo](https://github.com/trustnxt/c2pa-ts)
- CONFIRMED: @contentauth/c2pa-node 0.12.0 (2026-11-14) is 52,769,114 bytes unpacked, MIT, described as "Node.js bindings for C2PA". That the bindings are Rust was not opened in this pass — [npm registry](https://registry.npmjs.org/@contentauth/c2pa-node)
- UNVERIFIABLE in this pass: the IPTC DigitalSourceType vocabulary page was not re-fetched. The exifr behaviour on a truncated 64 KB buffer remains untested, as the plan says.

**Step 9: lead paragraph, donors and evidence**
- CORRECTED (URL). The sloptotal link `.../blob/main/docs/SITE_FINGERPRINTS.md` returns HTTP 404 because the default branch is `master`. The working link is https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md. The licence is MIT (CONFIRMED). Note that sloptotal's main purpose is an "AI text detector… 23 engines"; builder fingerprinting is one module (`app/site_fingerprints.py`) — [GitHub API](https://github.com/pablocaeg/sloptotal)
- CONFIRMED, with a nuance. On "checked each marker on live deployments and through GitHub code search": the method combines both, but each marker's evidence is one or the other. Replit, Same and Anything are code-search only; Bolt, Base44 and Emergent are live only. The doc says it was "Checked September 2026; Emergent checked October 2026" — [SITE_FINGERPRINTS.md](https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md)
- CONFIRMED, exact text: "Style signals used by other checkers (Tailwind class density, missing security headers, gradient heroes) are deliberately not used: hand-built sites share them, and no one has published a measurement showing they separate AI-built sites from others." Also: '"No fingerprints" is not evidence of hand-written code.' — [SITE_FINGERPRINTS.md](https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md)
- CONFIRMED: Impeccable is Apache-2.0 and has "62 deterministic rules", per its README ("No LLM, no API key") — [Impeccable README](https://github.com/pbakaus/impeccable)
- CORRECTED (count). "23 or more tagged slop" is wrong. In the shipped rule list (`crates/live/assets/antipatterns.json`), **31 of 62 rules have category "slop"** and 31 have "quality". The slop rules are: side-tab, border-accent-on-rounded, overused-font, flat-type-hierarchy, gradient-text, ai-color-palette, cream-palette, nested-cards, monotonous-spacing, bounce-easing, pulsing-dot, blinking-cursor, shape-assembled-illustration, dark-glow, radial-halo, radial-spotlight-glow, marquee, icon-tile-stack, italic-serif-display, hero-eyebrow-chip, kicker-above-heading, numbered-section-labels, **em-dash-overuse**, **marketing-buzzword**, **aphoristic-cadence**, oversized-h1, extreme-negative-tracking, gpt-thin-border-wide-shadow, repeating-stripes-gradient, codex-grid-background, **theater-slop-phrase** — [antipatterns.json](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json)
- CONFIRMED, with a caveat. 925 Studios: both quoted sentences exist ("None of these choices are bad on their own." and "All of them together is the AI fingerprint."), but in separate passages that the plan's ellipsis joins. The sentence actually next to the second one is "Any one of these is fine alone." The source is a design agency's marketing blog (it says "AI Design Agency" and "Book a Call"), so it is practitioner opinion, not measurement — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- CORRECTED (link). The Goree et al. CHI '21 link (`vision.soic.indiana.edu/papers/websimilarity2021chi.pdf`) now returns 301 to the lab homepage `https://vision.luddy.iu.edu/`. The DOI is 10.1145/3411764.3445156, per search-result metadata. The Bootstrap, Font Awesome and jQuery UI finding is still only in secondary write-ups, so it stays UNVERIFIED — [researchr](https://researchr.org/publication/GoreeDCS21); [project page](https://vision.soic.indiana.edu/web-project)
- CONFIRMED (arithmetic, HSL hue): Stripe `#ee30fb` sits at about 296°, and Hostelworld `#7f32cd` at about 270°. Impeccable's `get_hue` hue space (HSL or OKLCH) was not checked, so whether they fall in its band may differ.
- UNVERIFIABLE in this pass: the five-exemplar probe facts (Airbnb Cereal and `--dls-*`, SF Pro, `sohne-var` and `--hds-*`, Mailchimp fonts, Microsoft's 403 to curl, waitbutwhy, KAYAK's 51 stylesheets, Linear, GiveDirectly, IDEO). These are the project's own probe data.

**Step 9: V1 marker table against sloptotal**
- CONFIRMED, from sloptotal:
  - Lovable: `cdn.gpteng.co/gptengineer.js`, `/lovable-uploads/`, `lovable-badge`, `lovable.dev/opengraph-image`, and `/~flock.js` (weak).
  - v0: `meta generator` v0.app (older v0.dev).
  - Bolt: `X-Powered-By: Bolt.new`, `bolt.new/badge.js`.
  - Base44: `data-platform-url="https://app.base44.com"`.
  - Replit: `replit-dev-banner.js`, `replit-badge`.
  - Same: `same-assets.com`.
  - Emergent: `__emg_vid` and `__emg_sid` cookies (55 of 82 live sites), `assets.emergent.sh/scripts/emergent-main.js` (38 of 82).
  - "confirmed on one strong marker or any two markers, and… possible on a single weak one".

  Source: [SITE_FINGERPRINTS.md](https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md)
- CORRECTED. Three V1 markers do not appear in sloptotal's doc or in `app/site_fingerprints.py`, so they have no donor citation:
  - Lovable `meta author=lovable` (sloptotal lists a `@lovable_dev` Twitter card instead);
  - Base44 `apple-mobile-web-app-title` (sloptotal lists `base44_access_token` and `base44.com/images/public/` instead);
  - Hostinger Horizons (absent entirely).

  Source: [SITE_FINGERPRINTS.md](https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md); [site_fingerprints.py](https://github.com/pablocaeg/sloptotal/blob/master/app/site_fingerprints.py)
- CORRECTED (attribution). `create.xyz` is sloptotal's weak marker for the builder "Anything" (with `*.created.app`), not for Lovable. The plan lists it next to `/~flock.js` without naming the builder — [SITE_FINGERPRINTS.md](https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md)
- CONFIRMED: enthec/webappanalyzer is GPL-3.0 — [GitHub API](https://github.com/enthec/webappanalyzer)

**Step 9: Impeccable rule mapping (V4 to V19)**
- CONFIRMED. V4: the `overused-font` description names exactly "Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, and Space Grotesk" — [antipatterns.json](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json)
- CONFIRMED. V6 and V8: `ai-color-palette` matches Tailwind `text-`, `from-` and `to-(purple|violet|indigo…)` classes and is suppressed when the design system declares a purple. The source comment reads: "the hue band the rule reads as purple (260-310deg) widened by 10deg a side" (that is, 250 to 320° for declared colours). `gradient-text` exists — [rules.rs](https://github.com/pbakaus/impeccable/blob/main/crates/core/src/checks/rules.rs)
- CONFIRMED by rule ID:
  - V9: `dark-glow`, `radial-halo`, `radial-spotlight-glow`, `codex-grid-background`.
  - V11: `hero-eyebrow-chip`, `kicker-above-heading`.
  - V12: `side-tab` ("the most recognizable tell of AI-generated UIs"), `border-accent-on-rounded`, `gpt-thin-border-wide-shadow`, `nested-cards`.
  - V16: `shape-assembled-illustration`.
  - V17 (cream look): `cream-palette`.
  - V19: `bounce-easing`, `marquee`, `pulsing-dot`, `blinking-cursor`.
  - The plan's "flat-type-hierarchy" exists.

  Source: [antipatterns.json](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json)
- CORRECTED (over-attribution). The plan says "Impeccable… for V4 and V6 to V19". Impeccable has no rule for V7 (shadcn tokens at defaults), V10's three cards, three pricing tiers and FAQ order (only `icon-tile-stack` touches it), V13 (emoji or one icon library), V15 (placeholder images) or V18 (bento, 3D blobs). These ideas appear in febbhav/signs-of-ai-design ("The three-card feature row", "Bento grid", "The cookie-cutter page order", "The untouched shadcn card", "Gradient orbs and blobs") and 925 Studios. Impeccable slop rules the plan does not map: `italic-serif-display`, `numbered-section-labels`, `oversized-h1`, `extreme-negative-tracking`, `monotonous-spacing`, `repeating-stripes-gradient` — [antipatterns.json](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json); [febbhav README](https://github.com/febbhav/signs-of-ai-design)
- CORRECTED (engine). The engine is a Rust binary ("a self-contained engine binary") and its URL mode "uses your installed Chrome or Edge" (CONFIRMED, plus Edge). But it is not only a per-platform binary. `crates/wasm` has `detect_html_source_json` and `detect_text_json` exports, described as "for hosts that cannot exec the binary (Cloudflare Workers and other wasm sandboxes)". They sit behind a non-default `detect` Cargo feature and are left out of the shipped in-page bundle, so using them means building the WASM yourself. Whether that build fits a Vercel function is untested — [README](https://github.com/pbakaus/impeccable); [crates/wasm/Cargo.toml](https://github.com/pbakaus/impeccable/blob/main/crates/wasm/Cargo.toml); [exports_detect.rs](https://github.com/pbakaus/impeccable/blob/main/crates/wasm/src/exports_detect.rs)

**Step 9: screenshots and image libraries**
- CONFIRMED. Lighthouse `final-screenshot` returns `data: finalScreenshot.datauri` — [final-screenshot.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/final-screenshot.js)
- CORRECTED (now confirmed from source). The format is JPEG: Lighthouse builds the URI as `data:image/jpeg;base64,${evt.args.snapshot}` from trace screenshots. A live PSI response was still not inspected — [computed/screenshots.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/computed/screenshots.js)
- CONFIRMED. The full-page screenshot is WebP: `FULL_PAGE_SCREENSHOT_FORMAT = ... 'webp'`, quality 30 — [full-page-screenshot.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/gather/gatherers/full-page-screenshot.js)
- CONFIRMED (npm registry):
  - jpeg-js 0.4.4: BSD-3-Clause, no dependencies.
  - quantize 1.0.2: MIT, 2016.
  - image-q 4.0.0: MIT, one dependency, `@types/node`.
  - culori 4.0.2: MIT, no dependencies.
  - colorthief 3.5.0: peer dependency `sharp`.
  - node-vibrant 4.0.4: depends on `@vibrant/image-node`, which depends on `@jimp/custom`, `@jimp/plugin-resize` and `@jimp/types` 0.22.12.

  Source: [registry.npmjs.org](https://registry.npmjs.org/)
- CORRECTED (licence). febbhav/signs-of-ai-design is not "non-standard". Its LICENSE file says "Content of this repository is licensed under… CC BY-SA 4.0". GitHub's API shows `NOASSERTION` only because the file is not a recognised template. The README says: "copy it, translate it, build tools on it." It carries the same share-alike obligations as Wikipedia, so reusing category names is fine and copying prose brings share-alike — [LICENSE](https://github.com/febbhav/signs-of-ai-design/blob/main/LICENSE); [README](https://github.com/febbhav/signs-of-ai-design)
- CONFIRMED, with a note. The local frontend-design skill does say "three looks" (`~/.claude/skills/frontend-design/SKILL.md` line 32). The current upstream Anthropic skill lists five traits:
  1. cream with terracotta;
  2. near-black with an acid-green or vermilion accent;
  3. broadsheet;
  4. the SaaS-card kit;
  5. template chrome, including "labels built as 'WORD — fragment' with a spaced em dash".

  Source: [anthropics/skills frontend-design SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

### Inferences
- The plan's guardrails (never claim authorship, style tells advisory, builder markers as facts) are well supported by its donors. The errors are attribution and detail errors, not design errors.
- The plan's provenance comments would be wrong for the three non-sloptotal markers and for the V-checks attributed to Impeccable that Impeccable does not contain. Those need a different citation (febbhav, now known to be CC BY-SA 4.0) or a "hand-written, unverified" provenance line.

### Gaps
- Not re-checked: OpenAI classifier pages, arXiv 2502.09747, the IPTC vocabulary page, Wikipedia's copyright page, the Kobak list licence, the exemplar probe facts, and shadcn and Tailwind v4 default token values. The plan already flags the last of these.
- Not verified: Impeccable's `get_hue` colour space, and whether the WASM detect build runs in a Vercel function.

## 2. Em dashes: what Wikipedia says now, and the evidence for and against

### Takeaway
The plan quotes Wikipedia accurately: em-dash overuse is filed under "Historical indicators" with dates "(2022–September 2026)". But that placement comes from a single bold edit on 7 October 2026 by a temporary account, and the section's own text still says em dashes are "still produced today" and cites a July 2026 Economist finding that Claude uses them more than professional writers. On current evidence the owner's view that em dashes are associated with AI writing holds at population level and for some models. The plan's view that they are a poor per-page signal also holds. "Only historical" overstates it.

### Cited Findings
- Where it sits: the heading is `===Overuse of em dashes (2022–September 2026)===` (shortcut WP:AIDASH), under "== Historical indicators ==". That section opens: "The following indicators were common in text generated by older AI models, but are much less frequent in newer models. They may still be useful for finding older undetected AI-generated edits. Dates are approximate." Em dashes are not in the main list or in "Ineffective indicators" — [Wikipedia raw wikitext](https://en.wikipedia.org/w/index.php?title=Wikipedia:Signs_of_AI_writing&action=raw)
- Exact text, paragraph 1: "While human editors and writers often use em dashes (—), LLM output is much more disposed to use them than nonprofessional human-written text of the same genre, and uses them in places where humans are more likely to use commas, parentheses, colons, or (misused) hyphens (-) and en dashes (–). LLMs especially tend to use em dashes in a formulaic, pat way, often mimicking 'punched up' sales-like writing by over-emphasizing clauses or parallelisms. AI-generated em dashes are usually surrounded by spaces, contrary to common typographic guidelines" — [Wikipedia §Overuse of em dashes](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Exact text, paragraph 2: "This sign is most useful when taken in combination with other indicators, not by itself. It is much more common on discussion pages than in article text. Also, because LLMs' use of em-dashes has become somewhat notorious, some AI companies have attempted to make their newer chatbots suppress their use, most notably OpenAI's GPT-5.1. A July 2026 study found that of contemporary models only Claude used em dashes more than professional writers, and ChatGPT used them less." (citing Ars Technica, 14 Nov 2025, and The Economist, 30 Jul 2026) — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Exact text, paragraph 3: "While still produced today as many AI users don't use the latest AI models, those same latest AI models of late (September 2026 and onward) have more and more often been found to be hard coded to not use em dashes at all. This, however, has the unintended side effect of making LLMs not once dare to use any sort of alternate puctuation… commas and periods are more likely now than even human text,{{cn|date=October 2026}} and now that has become its own sign of AI writing." The "hard coded" and comma/period claims carry no source; the latter is tagged citation needed — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Other mentions: the AI-vocabulary list for "Mid-2026 and on (GPT-6)" notes "much more period and comma usage and shorter sentences around a strict 8–20 word limit", citing a review blog (intellectualead.com) — [Wikipedia §AI vocabulary](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Revision history: the move to Historical was revision 1379098040, 2026-10-07T23:25:06Z, by temporary account "Okkirae.temp". The summary reads: "moved emdash to historical as newer models (GPT-6 Astra, 6.1 Sol, 6.2 Luna, Claude 5.1, &c.) do not use any emdashi at all. reformatting appreciated". The "(…September 2026)" end date dates from edits of 2026-09-02 ("it's september"). No "dash" discussion appears on the current talk page; archives were not searched — [Wikipedia revision API](https://en.wikipedia.org/w/api.php?action=query&prop=revisions&revids=1379098040&rvprop=timestamp|user|comment)
- Against (as primary as reachable): Ars Technica reports Sam Altman saying "If you tell ChatGPT not to use em-dashes in your custom instructions, it finally does", two days after GPT-5.1. This shows instruction-following, not default suppression, so Wikipedia's "suppress their use… GPT-5.1" slightly overreads its own citation — [Ars Technica, 14 Nov 2025](https://arstechnica.com/ai/2025/11/forget-agi-sam-altman-celebrates-chatgpt-finally-following-em-dash-formatting-rules/)
- Against (per Wikipedia's citation; paywalled, not read): The Economist found ChatGPT now uses em dashes less than professional writers, and only Claude more. Search summaries also say it named verbosity and light punctuation as clearer signs — [The Economist, 30 Jul 2026](https://www.economist.com/culture/2026/07/30/how-to-spot-ai-writing) (fetch blocked)
- For, population level: a preregistered study of 146,239 US congressional press releases (2021-2025) found unspaced em-dash density "stayed within 0.10-0.12 per 1,000 characters through 2021-2024, then rose to 0.217 in 2025", with the share of releases containing one rising "from ~13% to 24.8%". The authors conclude: "The em-dash remains a population-level marker, not a per-release authorship detector". They disclose a formal validation-gate breach, so the interpretation is "exploratory". This study counts the unspaced form, while Wikipedia says AI em dashes are usually spaced — [arXiv 2608.05889](https://arxiv.org/abs/2608.05889)
- For, a donor the plan already uses: Impeccable ships `em-dash-overuse` (category slop, severity advisory): "Em-dash saturation in body copy is an AI cadence tell. Advisory only: humans use em-dashes legitimately, so this fires only on saturation — at least 8 em-dashes (— or --) at a density near one per 500 characters of body text" — [antipatterns.json](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json)
- For, model maker's own calibration: Anthropic's frontend-design skill lists "labels built as 'WORD — fragment' with a spaced em dash" among AI template-chrome traits — [anthropics/skills](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- For, model-dependent (secondary, unverified): search summaries report a Graphite (SEO agency) study of human articles at 3.13 em dashes per 1,000 words, Claude Opus 5 at 2.93 and Gemini 3.1 Pro at 0.014. They also report a "Freeburg (2026)" figure of GPT-4.1 at 10.62 per 1,000 against a 3.23 human baseline, and medRxiv Discussion sections with em dashes rising from about 4% to 11.6% or 20% (figures conflict between blogs). None were read at source — [Dataconomy](https://dataconomy.com/2026/08/04/how-to-spot-ai-writing/) (403); [Medium/Illumination](https://medium.com/illumination/are-em-dashes-a-sign-of-ai-writing-what-the-2026-evidence-says-6bc3fae77c11)
- Contamination: Wikipedia says "human speech and writing is being influenced by LLMs, and thus they are becoming more similar" — [Wikipedia §Your detection ability](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

### Inferences
- The plan's sentence "It now files em-dash overuse (2022 to September 2026)… under 'Historical indicators'" is literally CONFIRMED. Its implied reasoning, that em dashes no longer signal AI, is CORRECTED. Wikipedia's own section says they are still produced by users of older models, that Claude reportedly still overuses them, and that the sign is weak alone. The "historical" placement rests on one bold, unsourced edit about the newest models.
- For small-business web copy, where the model used is unknown and often not the newest, em-dash density is a weak, model-dependent, human-shared cue. That supports keeping it unscored, but not "removed as historical".
- Correction the plan requires (not a new check): the plan already ports donors that count em dashes, namely slop-score's `RE_NOT_DASH` and Impeccable's advisory `em-dash-overuse`. Either state that C keeps an advisory, unscored em-dash saturation signal at Impeccable's threshold, or drop `RE_NOT_DASH` from the port. The current text is internally inconsistent.

### Gaps
- The Economist article was not readable (paywall and fetch block), so its method, corpus and exact figures are known only through Wikipedia's one-sentence summary and search snippets.
- The Graphite, Freeburg and medRxiv figures are secondary only.
- Wikipedia talk-page archives were not searched for a discussion of the 7 October move.

## 3. Design tells in step 9: is the AI association sourced, and is the severity reasonable?

### Takeaway
Every source found treats each tell as associated with AI-generated sites, and every source also says no single tell proves anything. That includes the model maker's own skill, Impeccable, febbhav, 925 Studios and sloptotal. No source publishes a measured base rate: sloptotal states none exists, and no quantitative study was found. The plan's severities fit that evidence: style tells advisory, only the kit cluster (V14) at Medium, builder defaults and placeholders High.

### Cited Findings
- No measurement exists: "no one has published a measurement showing they separate AI-built sites from others" — [sloptotal](https://github.com/pablocaeg/sloptotal/blob/master/docs/SITE_FINGERPRINTS.md)
- Academic framing only: Shin et al. (arXiv, 13 Mar 2026) present "a sociotechnical risk analysis" of design homogenisation in web vibe coding and a "productive friction" mitigation framework. It does not measure the prevalence of individual tells — [arXiv 2603.13036](https://arxiv.org/abs/2603.13036)
- Model maker's own statement: "AI-generated design right now clusters around some traits", listing cream with terracotta near #F4F1EA and #D97757, near-black with an acid-green or vermilion accent, broadsheet, the SaaS-card kit ("identical rounded cards… the same soft grey shadow (rgba(0,0,0,.1))… gradient washes"), and template chrome ("a tracked-out ALL-CAPS eyebrow label above every heading"). It adds that "fade-and-slide-up entrances on each section… read as AI-generated", and that "All traits are legitimate for some briefs" — [anthropics/skills frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Fonts (V4): Impeccable's `overused-font` ("Each new wave of AI-generated UIs converges on the same handful of faces"); febbhav "Inter everywhere" ("The tell is not the font; it is the font unchosen"; "countless hand-built products use Inter deliberately, including Linear"), and "Geist has been called the new Inter: it is v0's default because it is Vercel's typeface"; 925 Studios ("Inter unchosen signals…") — [Impeccable](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json); [febbhav](https://github.com/febbhav/signs-of-ai-design); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Purple gradients and gradient text (V6, V8): Impeccable says "Purple/violet gradients and cyan-on-dark are the most recognizable tells of AI-generated UIs" and "Gradient text is… a common AI tell". febbhav calls it "The most cited tell in the category", built from Tailwind `indigo-500` (#6366F1), `violet-500` or `purple-500`, and adds "purple is a legitimate brand color". 925 Studios says "The blue-to-purple gradient is the single loudest AI tell in 2026" — [Impeccable](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json); [febbhav](https://github.com/febbhav/signs-of-ai-design); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Tell decay: febbhav says "Purple gradients were the canonical UI tell of 2024 and are already migrating toward cream palettes and italic serif heroes". Its claim that "One 2026 crawl put blue-purple gradient prevalence at roughly 78 percent of indexed marketing sites" has no inline citation and should not be relied on — [febbhav README](https://github.com/febbhav/signs-of-ai-design)
- Glow (V9): Impeccable `dark-glow` ("the default 'cool' look of AI-generated UIs"), `radial-halo`, `radial-spotlight-glow`; febbhav "Neon-on-dark with glow" — [Impeccable](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json); [febbhav](https://github.com/febbhav/signs-of-ai-design)
- Template layout (V10): 925 Studios ("three rounded cards in a row, and a hero section that could belong to any product"); febbhav ("The three-card feature row", "Bento grid", "The cookie-cutter page order"); Impeccable `icon-tile-stack` ("the universal AI feature-card template"); Anthropic's "SaaS-card kit" — sources as above
- Pill eyebrows (V11): Impeccable `hero-eyebrow-chip` ("now the default AI SaaS hero") and `kicker-above-heading`; febbhav "Eyebrow chip above the headline"; Anthropic "tracked-out ALL-CAPS eyebrow label" — sources as above
- shadcn and Tailwind defaults (V6, V7, V14): febbhav says the generators "share a narrow toolchain: Tailwind CSS, shadcn/ui, Luc[ide]…" and lists "The untouched shadcn card" and "rounded-2xl everything". Impeccable matches Tailwind purple and indigo classes inside `ai-color-palette` but has no shadcn rule — [febbhav](https://github.com/febbhav/signs-of-ai-design); [rules.rs](https://github.com/pbakaus/impeccable/blob/main/crates/core/src/checks/rules.rs)
- Emoji and icon sets (V13): Wikipedia's Style section lists "Affixing emoji at the beginning of section titles or list entries", a text sign tagged "possibly historical" on 2026-10-21. febbhav has an "Icons and imagery" section (body not read). No source found treats a single icon library such as Lucide or Heroicons as a tell by itself — [Wikipedia §Style](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [febbhav](https://github.com/febbhav/signs-of-ai-design)
- Severity in the donor itself: Impeccable gives explicit "advisory" severity to only some rules (e.g. `em-dash-overuse`, `blinking-cursor`, `theater-slop-phrase`). It describes `side-tab` as "the most recognizable tell", yet presents its 62 rules as lint findings, not authorship evidence — [antipatterns.json](https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json)
- Cluster logic: febbhav says "One match is noise. Ten matches is a signature", and 925 Studios says "Any one of these is fine alone" — [febbhav](https://github.com/febbhav/signs-of-ai-design); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)

### Inferences
- The owner's view that these frontend styles are associated with AI is supported by convergent practitioner and model-maker testimony, including Anthropic's own skill. The support is expert consensus, not measurement.
- The plan's severities (advisory per tell, Medium for the V14 cluster, info for builder identity, High for visible builder defaults and placeholders) match the sources. Raising any single style tell above advisory would go beyond the evidence.
- The tells drift quickly: purple in 2024, then cream and italic serif heroes. That supports the plan's "small and dated lists" principle. It also means the plan's V-list lacks `italic-serif-display`, which its chosen donor names as a current tell. This is noted as a mapping gap, not a proposed new check.

### Gaps
- No quantitative prevalence data on AI-built and hand-built sites for any design tell was found.
- The claim that Tailwind's creator apologised for indigo-500 appears only on dev.to and was not verified.
- febbhav's "Icons and imagery" and shadcn sections were not read in full.

## 4. Do the named donor repositories exist, with the licences and contents the plan states?

### Takeaway
All six exist and are active. Three licence statements need correcting: slop-score is dual-licensed, febbhav is CC BY-SA 4.0, and exifr's last release is 2021. Two content statements need correcting: Impeccable has 31 slop rules and a WASM path, and the sloptotal link should point at its master branch.

### Cited Findings
| Repo / package | Exists | Licence (verified) | Plan's claim | Verdict |
|---|---|---|---|---|
| pablocaeg/sloptotal | Yes, pushed 2026-11-03, v1.3.0 | MIT | MIT; AI-builder markers in docs/SITE_FINGERPRINTS.md | CONFIRMED, but the link must use `master` (the `main` link is 404), and 3 V1 markers are not in it — [repo](https://github.com/pablocaeg/sloptotal) |
| pbakaus/impeccable | Yes, pushed 2026-11-16 | Apache-2.0 | 62 rules, "23 or more" slop; Rust binary; Chrome URL mode | 62 CONFIRMED; slop count CORRECTED to 31; engine CORRECTED (WASM detect exports exist behind a non-default feature; URL mode accepts Chrome or Edge) — [repo](https://github.com/pbakaus/impeccable) |
| febbhav/signs-of-ai-design | Yes, pushed 2026-07-31 | CC BY-SA 4.0 (GitHub shows NOASSERTION) | "non-standard licence… do not lift" | CORRECTED: standard CC BY-SA 4.0; names and short phrases reusable as with Wikipedia — [LICENSE](https://github.com/febbhav/signs-of-ai-design/blob/main/LICENSE) |
| sam-paech/slop-score | Yes, pushed 2025-11-22 | Dual: MIT (js/ except wordfreq.js; data/ slop lists), Apache-2.0 (wordfreq.js), CC BY-SA 4.0 (wordfreq data) | MIT; 10 stage-1 regexes; 1,648 words; 430 trigrams | CONFIRMED with licence nuance; one regex (`RE_NOT_DASH`) depends on dashes — [LICENSE](https://github.com/sam-paech/slop-score/blob/main/LICENSE) |
| exifr (npm) | Yes, 7.1.3 | MIT | 7.1.3, MIT, no deps, 1.3 MB, "last released 2022" | Release date CORRECTED to 2021-08-05; rest CONFIRMED — [npm](https://registry.npmjs.org/exifr) |
| @trustnxt/c2pa-ts (npm) | Yes, 0.14.1, 2026-10-08 | Apache-2.0 | Apache-2.0, 1.5 MB, pure TS | CONFIRMED; has 8 runtime dependencies, unmentioned — [npm](https://registry.npmjs.org/@trustnxt/c2pa-ts) |
| Also checked: antislop-sampler | Yes | Apache-2.0 | Apache-2.0 | CONFIRMED |
| Also checked: blader/humanizer | Yes | MIT | MIT | CONFIRMED |
| Also checked: enthec/webappanalyzer | Yes | GPL-3.0 | GPL-3.0 | CONFIRMED |
| Also checked: @contentauth/c2pa-node | Yes, 0.12.0 | MIT | 52.8 MB | CONFIRMED (52,769,114 bytes) |

### Inferences
- The plan's licence handling stays sound once corrected. Keep slop-score's MIT notice for `js/` and avoid its wordfreq files. febbhav can be treated exactly like Wikipedia, with category names and short phrases but no prose.
- Impeccable's WASM exports weaken the plan's reason for reimplementing it ("per-platform Rust binary"), though building and fitting the WASM into Vercel is unverified. Reimplementation remains the lower-risk choice.

### Gaps
- Not checked: whether Impeccable's open-source rule pack differs from the rules shown on impeccable.style. The repo has `crates/account/src/pro`, which suggests a paid tier.
- Not checked: the size of the Impeccable WASM build with the `detect` feature.
