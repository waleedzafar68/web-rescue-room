# Text "AI slop detector": prior art, licences and primary-source checks

Scope: step 8 of the Web Rescue Room build plan (docs/PLAN.md, checks A to G). Researched 2026-11-16. GitHub and npm facts were read with `gh api` and `npm view` in this session; web pages were read with WebFetch unless marked otherwise.

## 1. Wikipedia "Signs of AI writing": categories, licence, code-detectable signs

### Takeaway
The guide is a large, actively maintained advice page (not policy) whose most useful parts for a website auditor are "Communication intended for the user", "Phrasal templates and placeholder text", "Markup irregularities", the "AI vocabulary" and "undue emphasis on significance" content signs, and the citation sign "utm_source="; it now files em-dash overuse and promotional language under "Historical indicators", which argues for dropping em-dashes from check C. Its own caveats say detectors and human intuition are unreliable, which supports the plan's no-authorship rule.

### Cited Findings
- Status: the page calls itself "an advice page" of WikiProject AI Cleanup, "not an encyclopedia article or a Wikipedia policy", not community-reviewed, and says the signs alone are not sufficient for G15 speedy deletion. It references "As of October 2026" and permanent revision 1385890265. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Top-level sections: Caveats; Content; Language and grammar; Style; Communication intended for the user; Markup irregularities; Citations; Comment-specific indicators; Edit summaries; Miscellaneous; Signs of human writing; Ineffective indicators; Historical indicators. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Content signs: "Undue emphasis on significance, legacy, and broader trends" ("stands/serves as", "key turning point"); "Superficial analyses" (trailing -ing phrases such as "highlighting", "valuable insights"); "Vague expression of connection or association"; "Vague attributions and overgeneralization of opinions" (marked outdated); "Outline-like conclusions about challenges and future prospects" ("Despite these challenges"); an "Awards and recognition" section. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Language signs: "High density of 'AI vocabulary' words" ("delve", "showcasing", "tapestry"); "Avoidance of basic copulatives" ("serves as", "features" instead of "is"); "Negative parallelisms" (not just X but also Y; not X but Y; Y rather than X); "Rule of three". — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- "Communication intended for the user": collaborative communication addressed to the requester, hedging disclaimers about sources (grouped by period, including "Mid-2026-present"), and "Phrasal templates and placeholder text" with date and URL placeholders. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Citations section includes "utm_source=" (tracking parameters in URLs) and "Links to searches". — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- "Historical indicators" lists "Promotional and advertisement-like language (2023–2025)", "Statements about knowledge cutoffs (2022–2023)", "Prompt refusal", "Overuse of em dashes (2022–September 2026)", "Abrupt cut offs" and "Lexical diversity/elegant variation". — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Caveats: detectors do better than chance but have "non-trivial error rates", can be fooled, and are not a basis for deletion; a cited 2025 study found people do no better than chance, and expert annotators misidentified 3.3% of human text as AI; human writing is increasingly influenced by LLMs. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Downstream reuse exists: `blader/humanizer`, an MIT-licensed agent skill that "removes signs of AI-generated writing", has about 69.5k GitHub stars and was pushed 2026-11-10; smaller MIT repos explicitly built on the Wikipedia page include `crimeacs/ai-tells-validator` ("Grounded in the live Wikipedia 'Signs of AI writing'") and `Byk3y/no-slop` ("A prose linter ... Based on Wikipedia's Signs of AI Writing"). — [GitHub blader/humanizer](https://github.com/blader/humanizer); [GitHub search results, read via gh](https://github.com/search?q=signs+of+AI+writing&type=repositories)
- A design-side twin exists: `febbhav/signs-of-ai-design`, "A field guide to the visual tells of AI-generated design. Like Wikipedia's Signs of AI writing", licence "other", 37 stars. Relevant to the separate frontend-design slop check the user asked for. — [GitHub febbhav/signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)

### Inferences
- Code-detectable from page text, in order of precision: leaked chatbot address and refusals; placeholder text; literal Markdown in rendered text (`**`, `## `, `[text](url)`) from "Markup irregularities"; `utm_source=` values naming a chatbot on outbound links; AI-vocabulary density; negative-parallelism regexes; rule-of-three counts. Content signs such as "superficial analyses" and "vague connection" need the LLM.
- The page's own move of em-dashes and promotional language to "Historical" means: drop em-dash use from check C, and do not treat promotional tone as a slop sign on marketing pages, where it is the genre.
- The Wikipedia guide is written for encyclopedia articles, so sections on edit summaries, AfC drafts, talk-page comments and DOI/ISBN validity do not transfer to business websites.
- Licence: Wikipedia project-page text is CC BY-SA 4.0 under Wikipedia's standard terms ([Wikipedia:Copyrights](https://en.wikipedia.org/wiki/Wikipedia:Copyrights), not re-fetched this session). Category names and short phrases are safe to reimplement; copying example sentences or the page's prose into the app would bring share-alike obligations. The MIT licence on `blader/humanizer` covers that repo's own text; whether it copies Wikipedia prose was not checked.

### Gaps
- The bodies of "Style", "Markup irregularities", "Ineffective indicators" and several subsections were truncated in the fetch (only the first 100k of about 250k characters were read). The "Ineffective indicators" list, which would say which signs to avoid, was not read.
- The exact `utm_source` values the page cites (for example a chatbot domain) were not read; the heading alone was seen.
- Licence page not re-fetched.

## 2. Open-source slop phrase lists and detectors

### Takeaway
Sam Paech's lists (slop-score, slop-forensics, antislop-sampler) are MIT or Apache-2.0 and well engineered, but they were mined from LLM fiction and essays, so their word and trigram lists are dominated by fantasy names and narrative clichés and suit website copy poorly; the reusable part is slop-score's MIT "not X, but Y" regex set. The Kobak et al. excess-vocabulary list is built from biomedical abstracts. No maintained list built from marketing or website copy was found, so check B needs a small hand-curated list, seeded from Wikipedia's categories.

### Cited Findings
- `sam-paech/slop-score`: in-browser analyser behind EQ-Bench's slop score. Score = 60% slop-word frequency, 25% "not-x-but-y" pattern frequency, 15% slop-trigram frequency; lists are words and trigrams "overused in AI text compared to human baselines", from 150 creative-writing and 150 essay outputs per model. — [GitHub sam-paech/slop-score README](https://github.com/sam-paech/slop-score)
- slop-score licence: MIT for the score code, human writing profile, slop lists in `data/` and `js/` (except `js/wordfreq.js`, Apache-2.0); the wordfreq data file `data/large_en.msgpack.gz` is CC BY-SA 4.0. 43 stars, last push 2025-11-22. — [slop-score LICENSE](https://github.com/sam-paech/slop-score/blob/main/LICENSE); gh api metadata
- slop-score not-x-but-y detector: stage 1 is 10 surface regexes on normalised text; stage 2 runs 35 regexes over a POS-tagged stream using `wink-pos-tagger`. Stage 1 is plain JavaScript `RegExp` exports in `js/regexes-stage1.js` (read this session). — [slop-score README](https://github.com/sam-paech/slop-score); [regexes-stage1.js](https://github.com/sam-paech/slop-score/blob/main/js/regexes-stage1.js)
- Inspected sizes and content of slop-score data (downloaded this session): `slop_list.json` 1,648 words beginning "absently, abuzz, ached, acrid, adira, aedan, aelara ..."; `slop_list_bigrams.json` 200 entries ("said voice", "deep breath", "heart pounding"); `slop_list_trigrams.json` 430 entries ("voice barely whisper", "took deep breath", "casting long shadows"); `human_writing_profile.json` is about 77 MB. — [slop-score data/](https://github.com/sam-paech/slop-score/tree/main/data)
- `sam-paech/slop-forensics` (MIT, 373 stars, last push 2025-11-01): toolkit to generate LLM outputs, find over-represented words, bigrams and trigrams against a human baseline, and merge per-model results into `slop_list.json` and n-gram lists; "By default we are producing creative writing outputs. If you want to profile slop for a different use case, you can change the dataset and prompts". It also holds per-model essay-domain profiles. — [GitHub sam-paech/slop-forensics](https://github.com/sam-paech/slop-forensics)
- `sam-paech/antislop-sampler` (Apache-2.0, 359 stars, last push 2026-03-05): an inference-time sampler that backtracks when a banned phrase appears. Its default list "is mostly auto-generated by computing over-represented words in a large LLM-generated story dataset. As such, it's not well optimised or curated", supplemented by over-used phrases that are "pet peeves of LLM enthusiasts"; the README recommends "roll your own slop list". Files include `slop_phrase_prob_adjustments.json` (19 KB) and `slop_phrases_2025-04-07.json` (97 KB). — [GitHub sam-paech/antislop-sampler](https://github.com/sam-paech/antislop-sampler)
- The Antislop framework paper (arXiv 2510.15061) is listed at ICLR 2026; `auto-antislop` has no SPDX licence on GitHub (210 stars). — [arXiv 2510.15061](https://arxiv.org/abs/2510.15061); [ML Anthology ICLR 2026 entry](https://mlanthology.org/iclr/2026/paech2026iclr-antislop/); gh api metadata
- `EQ-bench/EQ-Bench` (MIT) is the emotional-intelligence benchmark repo, last push 2024-07-26; the slop score itself lives in slop-score and is served at eqbench.com/slop-score.html. — gh api metadata; [slop-score README](https://github.com/sam-paech/slop-score)
- Kobak et al., "Delving into LLM-assisted writing in biomedical publications through excess vocabulary", Science Advances, July 2025, vol. 11 no. 27, DOI 10.1126/sciadv.adt3813: over 15 million PubMed abstracts 2010 to 2024, "excess word" method modelled on excess mortality; at least 13.5% of 2024 abstracts processed with LLMs; code and list at `berenslab/llm-excess-vocab`, whose README says it lists all 900 excess words identified 2013 to 2024. A later preprint version notes "delve" frequency dropped. — [arXiv 2406.07016](https://arxiv.org/abs/2406.07016v5); [GitHub berenslab/llm-excess-vocab](https://github.com/berenslab/llm-excess-vocab) (both via search snippets, not fetched)

### Inferences
- Do not import the slop-score or antislop word lists into check B: a hit on "aelara" or "voice barely whisper" never occurs on a dental practice page, and fiction-derived words like "ached" or "agonizing" would create noise on medical sites. The method (frequency ratio against a human baseline) is sound but would need a marketing corpus nobody has published.
- Port slop-score's stage-1 regexes (MIT, no dependencies) for check C's "not X, but Y" count, with the MIT notice in a NOTICES file. Skip stage 2: it adds `wink-pos-tagger` for a check that is advisory and unscored.
- "delve" is fading (Kobak), so any fixed list decays. Keep list entries dated and small, and present them as "stock phrases", not as AI markers.

### Gaps
- Kobak list licence not checked; repo not opened.
- No maintained phrase list derived from marketing, landing-page or small-business website copy was found.
- `blader/humanizer` phrase content was not opened, so its list size and overlap with Wikipedia are unverified.

## 3. Primary-source checks on the plan's cited claims

### Takeaway
All four claims hold, with corrections to add: Liang et al. is Patterns 4(7):100779 (July 2023) with a 61.3% average false-positive rate on TOEFL essays across seven detectors; Google's scaled-content wording is "no matter whether content is produced through automation, human efforts, or some combination"; the OpenAI withdrawal date and reason come from secondary reporting because openai.com returned 403.

### Cited Findings
- OpenAI classifier: as of July 20, 2023 the AI classifier was no longer available, announced by a note added to the January 2023 launch post that cited its low rate of accuracy. — [Search Engine Land](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912); [Decrypt](https://decrypt.co/149826/openai-quietly-shutters-its-ai-text-classifier-due-to-low-accuracy); primary [OpenAI post](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/) returned HTTP 403
- At launch the classifier identified 26% of AI-written text as "likely AI-written" and wrongly labelled human text as AI-written 9% of the time. — [Inquirer Technology](https://technology.inquirer.net/126335/openai-shuts-down-ai-detector) (secondary)
- Liang, Yuksekgonul, Mao, Wu, Zou, "GPT detectors are biased against non-native English writers", Patterns 4(7):100779, published July 10, 2023 (arXiv 2304.02819). Seven detectors; 91 TOEFL essays; average false-positive rate 61.3%; 19.8% of TOEFL essays unanimously flagged as AI by all seven; 97.8% flagged by at least one; 88 US eighth-grade essays were classified near-perfectly. Simple prompting both reduced the bias and bypassed the detectors. — [PMC10382961](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/); [arXiv 2304.02819](https://arxiv.org/abs/2304.02819)
- A secondary account gives 5.19% false positives on the US eighth-grade essays; the PMC text read this session did not state that number. — [Wikipedia: AI content detection](https://en.wikipedia.org/wiki/Artificial_intelligence_content_detection) (via search snippet)
- Google, February 8, 2023: "Appropriate use of AI or automation is not against our guidelines"; the focus is on "the quality of content, rather than how content is produced"; using automation, including AI, with the primary purpose of manipulating ranking is a spam-policy violation; consider accurate bylines "when readers would reasonably expect it"; AI disclosures are useful where readers would reasonably expect them; "Giving AI an author byline is probably not the best way". — [Google Search Central blog](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content)
- Google, March 5, 2024: the new scaled content abuse policy covers "many pages are generated for the primary purpose of manipulating Search rankings", "no matter whether content is produced through automation, human efforts, or some combination". — [Google Search Central blog, March 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)
- Current spam-policy page: "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users"; examples include generative AI used "to generate many pages without adding value for users", scraping, stitching content "without adding value", multiple sites hiding scale, and pages that make "little or no sense to a reader but contains search keywords". — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)

### Inferences
- The plan paragraph at line 130 can drop "unverified here" for Liang and both Google items, and change the OpenAI item to "reported by Search Engine Land; OpenAI's page blocked automated fetch".
- Google's "human efforts, or some combination" wording is the strongest support for check G's framing: mass production is the problem, whoever made it.

### Gaps
- OpenAI's exact note wording not read from the primary page (403; web.archive.org blocked for this fetcher).
- The 40% low-quality-reduction figure sometimes attached to the March 2024 update was not in the blog post that was read.

## 4. Image provenance: IPTC, C2PA and Node libraries

### Takeaway
IPTC defines `trainedAlgorithmicMedia` ("Created using Generative AI"), `compositeWithTrainedAlgorithmicMedia` ("Edited using Generative AI") and `compositeSynthetic` as the AI values; `exifr` (MIT, pure JS, zero dependencies, 1.3 MB unpacked) parses XMP and IPTC from a Buffer, so a ranged first-64 KB fetch fed to it suits Vercel. For C2PA, the official `@contentauth/c2pa-node` is 52.8 MB unpacked with Rust bindings, so detect C2PA presence with a byte scan or the pure-TypeScript `@trustnxt/c2pa-ts` (Apache-2.0, 1.5 MB) instead.

### Cited Findings
- IPTC DigitalSourceType URI prefix `http://cv.iptc.org/newscodes/digitalsourcetype/`. AI-related values: `trainedAlgorithmicMedia` ("Created using Generative AI"), `compositeWithTrainedAlgorithmicMedia` ("Edited using Generative AI", e.g. inpainting, outpainting), `compositeSynthetic` (composite with at least one generative AI element). `algorithmicMedia` is pure algorithmic media with no training data; `composite` and `virtualRecording` may include generative elements; `computationalCapture` may use non-generative AI. — [IPTC NewsCodes DigitalSourceType](https://cv.iptc.org/newscodes/digitalsourcetype/)
- `exifr` 7.1.3: MIT, no dependencies, 1,291,466 bytes unpacked, last npm modification 2022-05-01; repo `MikeKovarik/exifr` 1,253 stars, last push 2024-03-29. — npm view; gh api metadata
- `exifr` accepts "any binary format (Buffer, Uint8Array, Blob and more)", path or URL; is isomorphic Browser and Node.js; parses TIFF/EXIF, XMP, IPTC, ICC, JFIF, IHDR; the full build has chunked readers including UrlFetcher in Node.js; XMP is supported in JPEG, HEIC/TIFF and PNG, IPTC in JPEG and TIFF, and in PNG only within IHDR. — [exifr README](https://github.com/MikeKovarik/exifr)
- `@contentauth/c2pa-node` 0.12.0: MIT, 52,769,114 bytes unpacked, modified 2026-11-14, depends on `cargo-cp-artifact` (Rust build artefacts). The older `contentauth/c2pa-node` and `c2pa-node-v2` repos are archived. — npm view; gh api metadata
- `@contentauth/c2pa-web` 0.17.0: MIT, 21.5 MB unpacked, depends on `@contentauth/c2pa-wasm`. The legacy `c2pa` npm package (0.30.17, MIT, 10 MB) was last modified 2025-11-07. — npm view
- `@trustnxt/c2pa-ts` 0.14.1: Apache-2.0, 1,546,345 bytes unpacked, modified 2026-10-08, pure JavaScript dependencies (`cbor-x`, `pkijs`, `@peculiar/x509`, `@noble/hashes`), no native binaries listed. — npm view

### Inferences
- Use `exifr` on the first 64 KB of each of the five largest images: XMP (where `Iptc4xmpExt:DigitalSourceType` and `xmp:CreatorTool` live) sits in the JPEG APP1 segment near the start, so a ranged fetch normally contains it. Extended XMP or very late segments would be missed; report "no markers found", never "not AI".
- For C2PA, presence is enough for an informational finding. A byte scan for the JUMBF `c2pa` label in the ranged bytes avoids 50 MB of native code; full manifest validation would need the whole file and the official SDK, and adds nothing a visitor needs.
- `exifr` has not been released since 2022; it is stable, but pin the version.

### Gaps
- Not tested: whether `exifr` parses a truncated JPEG buffer without throwing, and whether `@trustnxt/c2pa-ts` reads a manifest from a partial buffer.
- Whether `@contentauth/c2pa-node` ships a prebuilt Linux x64 binary that would fit Vercel's 250 MB function limit was not checked.
- How often real CMS pipelines and CDNs strip XMP and C2PA (which makes F mostly "no markers found") was not measured.

## 5. Published evaluations of phrase-list or stylometric heuristics on web or marketing copy

### Takeaway
No published evaluation of phrase-list or stylometric slop heuristics on web or marketing copy, with false-positive rates on human writing, was found. The nearest evidence is population-level: Liang et al. 2025 estimate up to 24% of corporate press-release text is LLM-attributable, which measures prevalence across a corpus, not per-page accuracy, and the detector literature shows high false-positive rates on formulaic human writing.

### Cited Findings
- Liang, Zhang et al., "The Widespread Adoption of Large Language Model-Assisted Writing Across Society" (arXiv 2502.09747, later in Patterns): 687,241 consumer complaints, 537,413 corporate press releases, 304.3 million job postings and 15,919 UN press releases, January 2022 to September 2024; up to 24% of corporate press-release text attributable to LLMs; just under 10% of job-posting text at small firms. — [arXiv 2502.09747](https://arxiv.org/abs/2502.09747) (via search snippet, not fetched)
- Wikipedia's guide reports expert annotators misidentify 3.3% of human-written text as AI and that people do no better than chance in a 2025 study. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Marketing-specific claims found were vendor blogs saying formulaic structure, benefit lists and call-to-action phrasing make skilled human copy read as machine-made; these are not evaluations. — [GrowthX](https://growthx.ai/learn/why-ai-detectors-flag-writing); [uncovai](https://uncovai.com/ai-detection-in-marketing-workflow/)

### Inferences
- Because there is no measured false-positive rate, check B must stay Low severity and be phrased as "stock phrases a visitor has seen on other sites", with each hit shown, and C stays unscored.
- The project should measure its own false-positive rate before launch: run A, A2, B and C over 20 to 30 pre-2022 small-business pages (Wikipedia lists "Age of text relative to ChatGPT launch" as a sign of human writing) and record hits per 1,000 words as the human baseline. This is a local check, not a published one.

### Gaps
- No study of slop heuristics on business websites, landing pages or marketing copy, and no false-positive rate on human marketing text, was found in this search. A search of ACL Anthology and arXiv for that specific evaluation was not run.
