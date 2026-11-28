# Prior art for website classification, relevance checking and content-quality checking (as of November 2026)

Scope note: findings come from web searches and page fetches run on 2026-11-11. Many facts are from search-result summaries of the cited pages rather than a full read of each page; where a number came only from a third-party site it is labelled as such. Nothing here was tested by running code or calling the APIs.

## 1. Website classification (what kind of site or business is this)

### Takeaway
No free hosted categorisation API was confirmed as safely usable: Cloudflare exposes domain categories on two endpoints but free-plan quota is undocumented, and Klazify appears to offer only a 50-request trial. The realistic weekend path is deterministic signals from the fetched HTML (schema.org type, Open Graph type, technology fingerprints) plus one LLM call, with published LLM accuracy on multi-category website classification sitting around 0.65 to 0.77, well below the near-perfect scores on narrow binary tasks.

### Cited Findings

Categorisation APIs
- Cloudflare Radar's "domain ranking details" endpoint returns a `categories` array for a domain (each with `id`, `name`, `superCategoryId`), plus rank, bucket and top locations. Auth is a Bearer API token; the page states no rate limits or licence terms. — [Cloudflare API reference, Radar ranking domain get](https://developers.cloudflare.com/api/resources/radar/subresources/ranking/subresources/domain/methods/get/)
- Cloudflare also has an Intel domain endpoint, `GET /accounts/{account_id}/intel/domain` (bulk variant `/intel/domain/bulk`), whose response includes content categories and `inherited_content_categories`. It needs an account ID and Bearer token. — [Cloudflare API reference, Intel domains get](https://developers.cloudflare.com/api/resources/intel/subresources/domains/methods/get)
- Cloudflare's Intel overview says the API call limit "will vary per month based on plan type"; the free-plan allowance is not listed in what was found. — [Cloudflare Security Center Intel APIs](https://developers.cloudflare.com/security-center/intel-apis)
- Cloudflare sorts domains into content categories and security categories (risk and threat), listed in a Domain categories reference. These are filtering-oriented categories. — [Cloudflare One, Domain categories](https://developers.cloudflare.com/cloudflare-one/traffic-policies/domain-categories)
- Klazify: a third-party review reports a 7-day free trial with up to 50 API requests and no card, not an ongoing free tier. — [Prospeo review of Klazify](https://prospeo.io/s/klazify-pricing-reviews-pros-and-cons)
- Klazify paid: a third-party listing shows an Advanced plan from $399 with 10,000 successful calls per month and $0.128 per extra call. — [Techjockey Klazify listing](https://www.techjockey.com/detail/klazify)

Taxonomy
- The IAB Tech Lab publishes its taxonomies in a public GitHub repository; the repo states a Creative Commons Attribution 3.0 licence. — [InteractiveAdvertisingBureau/Taxonomies](https://github.com/InteractiveAdvertisingBureau/Taxonomies)
- Content Taxonomy 3.1 is reported by one vendor to hold 704 categories (37 tier 1, 323 tier 2, 275 tier 3, 69 tier 4), with the file at "Content Taxonomies/Content Taxonomy 3.1.tsv". The 704 count and the path are third-party claims not checked against the repo. — [Mixpeek guide](https://mixpeek.com/guides/iab-buyer-agent-contextual-classification)

Open datasets and trained classifiers
- Homepage2Vec (Lugeon et al., ICWSM 2022) reports macro-averaged F1 of 0.90 for website classification with stable performance across low- and high-resource languages, and releases more than two million category-labelled websites in 92 languages from Curlie, in 14 categories aligned across languages. — [arXiv 2201.03677](https://arxiv.org/abs/2201.03677)
- The Homepage2Vec PyPI package lists the Curlie-derived dataset licence as Creative Commons Attribution 3.0 Unported. It is a Python package. — [PyPI homepage2vec](https://pypi.org/project/homepage2vec)

Technology fingerprinting
- Wappalyzer went private in August 2023; enthec/webappanalyzer describes itself as a continuation that keeps the fingerprints maintained. It is GPL-3.0, with 994 commits, 611 stars and 160 forks at fetch time. Fingerprints live in `src/technologies/`. No npm package is listed. — [enthec/webappanalyzer](https://github.com/enthec/webappanalyzer)
- The webappanalyzer fingerprint spec covers: headers, meta, scriptSrc, html (deprecated), cookies, dom (CSS selectors), js (JavaScript properties), plus dns, text, css, probe, robots, url, xhr, scripts and certIssuer. — [enthec/webappanalyzer](https://github.com/enthec/webappanalyzer)
- HTTP Archive keeps a GPL-3.0 fork of the last open-source Wappalyzer, used for its monthly crawl. — [ecosyste.ms listing for HTTPArchive/wappalyzer](https://repos.ecosyste.ms/hosts/GitHub/repositories/HTTPArchive%2Fwappalyzer)
- lissy93/wapalyzer is a GPL-3.0 community fork of the removed project. — [ecosyste.ms listing for lissy93/wapalyzer](https://awesome.ecosyste.ms/projects/github.com%2Flissy93%2Fwapalyzer)
- projectdiscovery/wappalyzergo is MIT-licensed Go code (460 commits) that uses data from enthec/webappanalyzer and HTTPArchive/wappalyzer, ships `fingerprints_data.json` and a separate `categories_data.json`, and advertises an auto-updating fingerprint database. — [projectdiscovery/wappalyzergo](https://github.com/projectdiscovery/wappalyzergo)
- An npm package named `wapalyzer-core` exists. Its licence and maintenance status were not checked. — [npm wapalyzer-core](https://npmjs.com/package/wapalyzer-core)

LLM zero-shot classification accuracy
- "LLM-Assisted Web Measurements" (Bozzolan, Calzavara, Cazzaro; arXiv v1 9 Oct 2025, v3 30 Apr 2026): per a search summary of the paper, with live site access the best model (gpt-oss) reached 0.96 accuracy on governmental-site detection and 0.97 accuracy on country labels, but only about 0.65 Jaccard and 0.64 macro F1 on multi-label categories, and it beat Homepage2Vec on the same tasks. The abstract itself only confirms "strong performance across multiple classification scenarios", that model and configuration choice matters, and an accuracy versus compute trade-off. — [arXiv 2510.08101](https://arxiv.org/abs/2510.08101)
- A summary of an earlier version of the same study (Gemini 2.5 Flash, Llama 4, Gemma 3, one-shot prompting) reports best category accuracy of 0.77 with URLs alone, and that screenshots helped for generic TLDs. — [Moonlight review of LLM-Assisted Web Measurements](https://www.themoonlight.io/review/llm-assisted-web-measurements)
- "Content-Based Classification of URL Domains By Large Language Models" used a zero-shot approach and reported mean accuracy 71% and mean precision and recall 74% against 200 human-annotated domains, with more-visited sites classified significantly more accurately. — [IJPDS article 3796](https://ijpds.org/index.php/ijpds/article/view/3796)
- A University of Twente thesis on self-hosted LLMs for text-based website classification reports some models exceeding 70% accuracy. — [University of Twente essay 101155](https://essay.utwente.nl/essays/101155)

Free in-page signals
- Defuddle returns raw `schemaOrgData` and `metaTags` (which is where Open Graph tags live) alongside extracted content, so one parse yields the schema.org and OG signals. — [kepano/defuddle](https://github.com/kepano/defuddle)

### Inferences
- The accuracy gap is the key design fact: LLMs are near-perfect on narrow yes/no questions (is this a government site) and mediocre on open multi-category labelling. A short closed list of 8 to 12 site types, chosen for the audit rather than borrowed from IAB's roughly 700, should land nearer the high end. This is an inference; no paper found tested a small business-type taxonomy.
- Published accuracy is lower for obscure sites (the IJPDS popularity effect). A small-business audit tool mostly sees obscure sites, so the model must classify from page content, not from what it remembers about the domain.
- Deterministic pre-classification can settle many cases before any LLM call. Unverified in this session, from general knowledge: schema.org `@type` values such as `LocalBusiness`, `Product`, `Article`, `NewsArticle`, `SoftwareApplication`, `Organization`; `og:type` values `website`, `article`, `product`; and TLD rules such as `.gov` and `.edu`. Fingerprints add strong evidence: a Shopify, WooCommerce or Magento hit implies e-commerce; WordPress alone implies little.
- GPL-3.0 on the fingerprint data matters only if the app is distributed. For a hosted hackathon app, bundling the JSON and using it server-side does not distribute it, but this is a licence reading, not legal advice. wappalyzergo's MIT licence covers its Go code; the bundled fingerprint data originates from GPL-3.0 sources.
- Without a headless browser, only the `headers`, `meta`, `scriptSrc`, `html`, `cookies`, `url` and static `dom` rules can fire. The `js` rules need a live page, so detection coverage is partial.
- Cloudflare categories are built for web filtering (content and security classes), so they answer "what topic or risk class" better than "what business model". They are a weak fit for telling SaaS from a local business.
- Homepage2Vec is Python with a trained model, so it does not run in a Next.js function on Vercel. Its 14 Curlie categories are topical (the kind used by a web directory), again not business-model types.

### Gaps
- Whether the Cloudflare Radar or Intel endpoints work on a free account, and their quotas: not stated on any page found. Needs a live test with a free-account token.
- Klazify's own pricing page was not found; all numbers are third-party. WhoisXML API's categorisation product, its free credits and limits were not researched at all.
- The Curlie raw data dump and Common Crawl derived category sets: not researched beyond the Homepage2Vec release.
- Last commit dates for enthec/webappanalyzer and wappalyzergo: GitHub pages fetched did not expose them. Technology count not confirmed.
- No maintained, permissively licensed npm Wappalyzer engine was confirmed. `wapalyzer-core` exists but was not inspected.
- The quantitative results of arXiv 2510.08101 come from a search summary, not from the PDF; the abstract page has no numbers.
- No study found on LLM classification into business-model types (e-commerce, SaaS, local business, portfolio) specifically.

## 2. Extracting clean main text from raw HTML in Node.js without a browser

### Takeaway
Mozilla Readability (Apache-2.0) and Defuddle (MIT) both run in plain Node against a parsed DOM and need no browser; Defuddle additionally returns schema.org data, meta tags and word count in the same call. Neither executes JavaScript, so client-rendered sites need a fallback, and Jina Reader gives a keyless one at 20 requests per minute.

### Cited Findings
- Mozilla Readability is Apache-2.0. Node has no built-in DOM, so it needs an external one; the README uses jsdom and says to pass the page URL so relative links resolve. — [mozilla/readability](https://github.com/mozilla/readability)
- jsdom can execute page scripts and fetch remote resources; both are off by default and the README strongly recommends leaving them off. Sanitising is explicitly not a Readability goal; DOMPurify is recommended for untrusted input. — [mozilla/readability](https://github.com/mozilla/readability)
- `parse()` returns nothing unless the article reaches `charThreshold` (default 500 characters), and it mutates the DOM, so pass a clone. — [mozilla/readability](https://github.com/mozilla/readability)
- `isProbablyReaderable(document, options)` is a fast heuristic for whether `parse()` will produce something meaningful, with defaults `minContentLength` 140 and `minScore` 20; it can give false positives and false negatives. — [mozilla/readability](https://github.com/mozilla/readability)
- Critique of Readability: it removes uncertain elements too aggressively so parts of an article can vanish, and it handles math, code blocks and footnotes inconsistently. — [wikidocs write-up on Defuddle](https://wikidocs.net/blog/@jaehong/9285/)
- Defuddle is MIT. `defuddle/node` accepts a `Document` from JSDOM, linkedom or happy-dom (you install the DOM library yourself) and requires `"type": "module"`. — [kepano/defuddle](https://github.com/kepano/defuddle)
- Defuddle output fields: `author`, `content`, `description`, `domain`, `favicon`, `image`, `language`, `published`, `site`, `title`, `wordCount`, `metaTags`, `schemaOrgData`, `parseTime`. A `markdown` option converts content to Markdown. — [kepano/defuddle](https://github.com/kepano/defuddle)
- Defuddle's README warns it "is very much a work in progress". Its `parseAsync()` may call the FxTwitter API for X content unless `useAsync: false`. — [kepano/defuddle](https://github.com/kepano/defuddle)
- Defuddle was built as a more forgiving replacement for Readability, removing fewer uncertain elements and using a page's mobile styles to guess at clutter. — [stephango.com/defuddle](https://stephango.com/defuddle)
- Postlight Parser (`@postlight/parser`, formerly Mercury) returns title, author, date and excerpt, works only on static HTML, and is described as stable with few recent updates. — [Choosing a web page to markdown extractor](https://thisisjames.pages.dev/experimenting/choosing-a-web-page-to-markdown-extractor)
- Jina Reader rate limits (official pricing table): `r.jina.ai` is 20 RPM without an API key, 500 RPM with a free or paid key, 5,000 RPM premium. `s.jina.ai` search is blocked without a key, 100 RPM with a key. Limits are per IP when keyless, per key otherwise. — [Jina AI pricing and rate limits](https://jina.ai/api-dashboard/pricing/)
- A third-party snapshot dated 2026-05-03 says the reader is free without a key and that signup grants 1M starter tokens. — [xpay.sh Jina Reader](https://www.xpay.sh/saas-pricing/jina-reader)

### Inferences
- Readability's design target is articles. Homepages, product grids and landing pages are not article-shaped, so the 500-character threshold and aggressive pruning will often return null or a fragment on exactly the pages a site audit cares about. Defuddle's leniency and metadata make it the better default here; a plain "strip nav, header, footer, script, style and take body text" fallback is still needed for when either returns little.
- Both libraries are pure JavaScript, so they should run in a Vercel Node serverless function. linkedom is much lighter than jsdom, which helps cold starts and bundle size. Not tested in this session.
- Neither library runs page scripts. On a client-rendered single-page app the fetched HTML is an empty shell. A cheap detector: extracted word count near zero while the HTML has many script tags or a root div such as `#root` or `#__next`. In that case call Jina Reader, or report "content requires JavaScript to render" as a finding in its own right, since it is a real SEO problem.
- Keyless Jina is limited per IP, and Vercel functions share egress IPs with other tenants, so the 20 RPM keyless pool may be exhausted by strangers. A free key (500 RPM) avoids that. This shared-IP risk is an inference, not verified.
- Sending a URL to Jina means a third party fetches the page. For public pages this fits the "public pages only" constraint.

### Gaps
- No head-to-head accuracy benchmark of Readability, Defuddle and Postlight was found; claims are from project descriptions and blog write-ups.
- Latest release versions and dates for Readability and Defuddle were not visible on the fetched pages.
- Jina's free-key token allotment, token price and any non-commercial restriction are not stated on the official pricing page fetched; the 1M-token figure is third-party.
- Other free rendering or reader APIs (for example Firecrawl's free tier, or Cloudflare Browser Rendering) and Python-only extractors such as Trafilatura were not researched.
- jsdom or linkedom bundle size and cold-start behaviour on Vercel Hobby: not verified.

## 3. Content quality

### Takeaway
Deterministic checks cover the measurable layer for free: MIT-licensed readability formulas, an in-process Hunspell-style spell checker, word count and near-duplicate detection, with LanguageTool's free API (20 requests per minute) for grammar. Google's helpful-content self-assessment questions are a ready-made public rubric for the LLM layer, but research shows LLM judges return different scores for identical input even at temperature 0, so scores need a constrained design to be repeatable.

### Cited Findings

Readability formulas (npm)
- `flesch` is MIT (Titus Wormer), ESM only, compatible with all maintained Node versions. It is a formula package: you supply the counts. — [npm flesch](https://npmjs.com/package/flesch)
- `flesch-kincaid` implements the 1975 grade-level formula, MIT. — [ecosyste.ms listing for words/flesch-kincaid](https://awesome.ecosyste.ms/projects/github.com%2Fwords%2Fflesch-kincaid)
- `gunning-fog` 2.0.1 is MIT, last updated 2022-11-01 per a package-health site. — [depscope gunning-fog](https://depscope.dev/pkg/npm/gunning-fog)
- `text-readability` is a JavaScript rewrite of Python's textstat covering Flesch-Kincaid, Gunning Fog and others in one package; roughly 4,000 weekly downloads reported for an older version. Licence not confirmed. — [npm text-readability](https://npmjs.com/package/text-readability)
- `retext-readability` 8.0.0 is MIT, ESM only, needs Node 16+, and applies Gunning Fog, Flesch and others inside the unified/retext pipeline. — [npm retext-readability](https://www.npmjs.com/package/retext-readability)
- `automated-readability` is another formula package from the same family. — [npm automated-readability](https://npmjs.com/package/automated-readability)

Spelling and grammar
- LanguageTool free public API: 20 requests per minute, 75,000 characters per minute and 20,000 characters per request, per IP. Premium is 80 requests per minute. — [LanguageTool public HTTP API docs](https://dev.languagetool.org/public-http-api); [LanguageTool help centre](https://help.languagetool.org/hc/en-us/articles/39254488835095)
- LanguageTool can be self-hosted, which removes the public limits; a Railway template defaults to 120 requests per 60 seconds per IP, configurable. — [Railway LanguageTool template](https://railway.com/deploy/languagetool)
- `nspell` is a Hunspell-compatible spell checker in plain JavaScript, MIT, version 2.1.5. It has no tokeniser; the caller splits words. — [npm nspell](https://npmjs.com/package/nspell)
- `dictionary-en` 4.0.0 supplies the English dictionary; dictionary and affix files are MIT AND BSD, the wrapper MIT. — [dictionary-en readme](https://cdn.jsdelivr.net/npm/dictionary-en@4.0.0/readme.md)
- `retext-spell` wraps nspell as a retext plugin, MIT, ESM only, Node 16+. — [npm retext-spell](https://npmjs.com/package/retext-spell)
- Alternatives: `hunspell-spellchecker` (Apache 2) and Typo.js, both pure JavaScript using Hunspell dictionaries. — [npm hunspell-spellchecker](https://www.npmjs.com/package/hunspell-spellchecker)

Thin and duplicate content heuristics
- Screaming Frog detects near-duplicates with a minhash algorithm at a 90% similarity threshold by default, adjustable. — [Screaming Frog, how to check for duplicate content](https://www.screamingfrog.co.uk/how-to-check-for-duplicate-content/)
- Screaming Frog has a "low content pages" filter driven by an adjustable word-count setting; the factory default was not found. — [Screaming Frog content guide](https://www.screamingfrog.co.uk/guides/content)
- Practitioner cutoffs vary: one guide filters pages under 500 words, another reviews pages under 200 words. These are personal heuristics. — [quickfixseo thin content audit](https://quickfixseo.pages.dev/articles/identify-thin-content-audit); [Go Fish Digital on thin content](https://gofishdigital.com/?p=13908)
- Thin means too little useful information for the page's purpose, not a universal word count; short pages can rank if they satisfy intent. — [seojuice thin content glossary](https://seojuice.com/glossary/seo/content/thin-content/)
- Google lists as a search-engine-first warning sign: "Are you writing to a particular word count because you've heard or read that Google has a preferred word count?" — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

Google guidance as a rubric source
- Google's self-assessment questions, content and quality group, include: original information, reporting, research or analysis; substantial, complete or comprehensive description; insightful analysis beyond the obvious; avoiding simply copying or rewriting sources; a descriptive, helpful main heading or title; a title that avoids exaggeration or shock; bookmark or share worthiness; substantial value compared with other results; "Does the content have any spelling or stylistic issues?"; "Is the content produced well, or does it appear sloppy or hastily produced?"; and whether it is mass-produced. — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Expertise group: presents information in a way that makes you trust it; would a researcher conclude the site is well trusted; written or reviewed by an expert or enthusiast who demonstrably knows the topic; "Does the content have any easily-verified factual errors?" — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- People-first group: an existing or intended audience that would find the content useful; first-hand expertise and depth; "Does your site have a primary purpose or focus?"; will a reader leave having learned enough to achieve their goal; a satisfying experience. — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Search-engine-first warning signs include: content made primarily to attract search visits; lots of content on many different topics; extensive automation across many topics; mainly summarising others without adding value; leaving readers needing to search again; changing page dates without substantial change. — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- E-E-A-T: "Of these aspects, trust is most important." The others contribute to trust and need not all be present. E-E-A-T is not itself a direct ranking factor; rater ratings do not directly affect rankings; extra weight applies to YMYL topics. — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Who, How, Why: make clear who created the content (bylines linking to author background), disclose how it was made including automation or AI, and create it primarily to help people. — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Search Quality Rater Guidelines: a January 23, 2025 update grew the document from 170 to 181 pages; a later version is dated September 11, 2025. — [medresponsive on the 2025 update](https://www.medresponsive.com/?p=35929); [SQRG PDF dated 2025-09-11, hosted by SERoundtable](https://seroundtable.s3.amazonaws.com/searchqualityevaluatorguidelines-09112025.pdf.pdf)
- Rater scales as reported by secondary sources: Page Quality is Lowest, Low, Medium, High, Highest and applies to a page regardless of query; Needs Met is Fails to Meet, Slightly Meets, Moderately Meets, Highly Meets, Fully Meets. — [tmfnk summary of the 2025 guidelines](https://tmfnk.pages.dev/read/articles/general-guidelines-for-search-quality-evaluators)

LLM-as-judge methods and reliability
- G-Eval (Liu et al., EMNLP 2023): the model first generates evaluation steps from the task and criteria (chain of thought), then scores in a form-filling format, and the final score is the probability-weighted sum of the possible scores. With GPT-4 it reached Spearman 0.514 with humans on summarisation. The paper flags that LLM evaluators are biased towards LLM-generated text. — [arXiv 2303.16634](https://arxiv.org/abs/2303.16634)
- "Same Input, Different Scores" (Fiona Lau, arXiv Feb 2026) tested GPT-4o, GPT-4o-mini, Gemini-2.5-Flash, Claude-Haiku-4.5 and Claude-Sonnet-4.5 at two temperatures on real enterprise RAG answers. Scores varied substantially even at temperature 0; completeness scoring fluctuated most; models differ systematically in strictness; lower temperature improved stability for GPT-4o and Gemini but had limited or inconsistent effect on the Anthropic models. It recommends monitoring scores, robust output parsing and hybrid human plus LLM evaluation. — [arXiv 2603.04417](https://arxiv.org/abs/2603.04417)
- "Can You Trust LLM Judgments?" defines reliability as how consistently the judge applies its criteria across repeated evaluations, proposes McDonald's omega to measure it, and cautions that deterministic settings improve consistency but do not guarantee reliability. — [arXiv 2412.12509](https://arxiv.org/abs/2412.12509v2)
- A 2026 preprint notes temperature can induce score volatility and positional bias, and that near-zero settings such as 0.01 are common in judge setups without an established optimum. — [arXiv 2603.28304](https://arxiv.org/html/2603.28304)
- Position and verbosity biases in LLM judges are documented; RAND's Judge Reliability Harness is an open-source library that generates validation suites for a judge. Reported via search summary of a RAND paper. — [arXiv 2603.05399](https://arxiv.org/html/2603.05399v1)
- Practitioner advice (blogs, not papers): vague criteria produce inconsistent scores; asking for reasoning before the score is said to improve consistency. — [Kinde, LLM-as-a-judge done right](https://kinde.com/learn/ai-for-software-engineering/best-practice/llm-as-a-judge-done-right-calibrating-guarding-debiasing-your-evaluators/)

### Inferences
- Several Google questions are checkable without an LLM and can be computed first: spelling issues (nspell), title or H1 present and descriptive (length, overlap with body), author byline or `author` schema, publish or modified date, an about or contact link. Feed these to the LLM as facts instead of asking it to rediscover them; that cuts tokens and removes one source of variance.
- Readability scores are English-only formulas and misbehave on short or list-heavy text (homepages, product pages). Report them only above a minimum sentence count and present them as grade-level bands, not as a quality score.
- To make LLM scoring repeatable given the evidence above: use binary or 3-level checklist items taken from Google's questions rather than a 1 to 10 holistic score; compute the headline score in code as a weighted sum of item verdicts; pin the model and use low temperature; require a quoted evidence span per item; cache results keyed by content hash so the same page always shows the same score. Completeness-style items are the least stable, so weight them lower or phrase them as specific presence checks. This design is an inference from the cited papers, not a published recipe.
- G-Eval's probability-weighted scoring needs token log-probabilities, which an OpenAI-compatible gateway may not pass through. The checklist approach does not need them.
- With no guaranteed JSON mode, ask for a fixed line format (for example `Q3: YES | "quoted evidence"`) and parse with a regular expression, retrying once on failure. The Lau paper's "robust parsing" recommendation supports this.
- LanguageTool's 20,000 characters per request and 20 requests per minute fit one audit of a few pages, but the limit is per IP and Vercel egress IPs are shared, so treat it as best-effort with nspell as the fallback. Shared-IP exposure is an inference.
- nspell loads a full dictionary into memory on each cold start and will flag brand names, product names and jargon. Report a misspelling rate with the top few candidates rather than a list of "errors", and whitelist words that appear in the site title, domain and headings.
- Minhash near-duplicate detection is simple enough to implement in a few lines for the handful of pages one audit fetches, comparing pages within the same site. Detecting copying from other sites needs a search index and is out of reach here.
- Because Google itself says word count is not a target, "thin content" should be framed relative to page type from step 1 (a contact page is legitimately short; a blog post under 200 words is not).

### Gaps
- No published benchmark was found that measures LLM judges on web page content quality against Google-rater-style labels. The LLM-judge evidence is from summarisation, dialogue and RAG answers.
- Quantitative variance figures from arXiv 2603.04417 are not in the abstract; the PDF was not read.
- The SQRG PDF itself was not read; scale names come from secondary summaries. Its definitions of Lowest-quality main content and scaled content abuse were not retrieved. Google's canonical PDF URL was not confirmed (the copy cited is a third-party mirror).
- `text-readability` licence and last publish date not confirmed. Memory footprint of nspell with `dictionary-en` not found.
- LanguageTool daily cap for the free API and its terms on commercial or automated use were not found.
- Screaming Frog's default low-content word count was not found.
- Other open-source grammar options (for example Harper, write-good, alex, Vale) were not researched.

## 4. Relevance (does page content match the site's purpose, audience and search intent)

### Takeaway
Commercial SEO tools measure relevance two ways: keyword-level search intent labels (informational, navigational, commercial, transactional) and, more recently, embedding similarity of each page to the site's average embedding to flag off-topic pages. For LLM judging, the Bing relevance-labelling work and its open-source reproduction UMBRELA show a single well-built prompt can match human assessors at system level, which is the strongest published support for an LLM relevance step.

### Cited Findings
- Screaming Frog SEO Spider v22 averages the embeddings of all crawled pages into a centroid and scores each page by similarity to it (a "Semantic Relevance Score"), flagging low-relevance pages; its tutorial gives 0.4 as the default low-relevance threshold. — [Screaming Frog semantic similarity tutorial](https://www.screamingfrog.co.uk/seo-spider/semantic-similarity/)
- The v22.0 release notes describe a 0.95 default for "semantically similar" (near-duplicate by meaning) pages, adjustable down to 0.5. — [Screaming Frog v22.0 release notes](https://www.screamingfrog.co.uk/seo-spider-22/)
- The feature uses embeddings from OpenAI, Gemini or Ollama. On Screaming Frog's own site it flagged Olympic torch posts, maternity leave posts and login pages as off-topic against its technical SEO focus. — [ppc.land on Screaming Frog 22.0](https://ppc.land/screaming-frog-seo-spider-22-0-introduces-semantic-similarity-analysis/)
- Semrush labels each keyword as informational, navigational, commercial or transactional (I, N, C, T), and a keyword can carry more than one intent. — [Semrush blog, keyword intent](https://semrush.com/blog/keyword-intent/)
- Secondary sources describe intent heuristics: question words (what, why, how, where) indicate informational intent; "best" and "versus" indicate commercial or transactional intent. These are not Semrush's documented method. — [AIOSEO keyword intent glossary](https://aioseo.com/seo-glossary/keyword-intent/)
- Thomas, Spielman, Craswell and Mitra, "Large language models can accurately predict searcher preferences": LLM labels were as accurate as human labellers and similarly able to pick the hardest queries, best runs and best groups; they beat third-party crowd workers at a fraction of the cost. The prompt was developed against careful feedback from real users. — [arXiv 2309.10621](https://arxiv.org/abs/2309.10621)
- UMBRELA is an open-source toolkit reproducing the Bing relevance assessor; its authors say it confirmed the Thomas et al. claims. — [arXiv 2406.06519](https://alphaxiv.org/abs/2406.06519v1)
- In the TREC 2024 RAG track, UMBRELA judgments correlated highly with fully manual assessments across 77 runs from 19 teams, and the authors conclude they can replace manual judgments for run-level effectiveness. Human assessors applied stricter relevance criteria than UMBRELA. — [arXiv 2411.08275](https://www.arxiv.org/pdf/2411.08275)
- Google's Needs Met scale (Fails to Meet through Fully Meets) is the rater-side definition of query-to-result relevance. — [tmfnk summary of the 2025 guidelines](https://tmfnk.pages.dev/read/articles/general-guidelines-for-search-quality-evaluators)
- Older rater guidance, as summarised by Bruce Clay: an on-topic, helpful but low Page Quality result should get a lower Needs Met rating than an equally on-topic high-quality one. — [Bruce Clay on Needs Met](https://www.bruceclay.com/?p=89301)
- Google's people-first questions bear directly on relevance: "Does your site have a primary purpose or focus?" and whether there is an existing or intended audience that would find the content useful; a warning sign is "producing lots of content on many different topics". — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Google also asks "Does the main heading or page title provide a descriptive, helpful summary of the content?", which is title-to-body alignment stated as a quality criterion. — [Google Search Central, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

### Inferences
- This app has no query log, so "relevance" has to be defined internally. Three definitions are buildable: (a) page versus site: is each page on-topic for the site type and purpose found in step 1; (b) page self-consistency: do title, meta description, H1 and body agree; (c) intent fit: does the page format suit the intent its title implies (a "pricing" page with no prices, a "how to" title on a sales page).
- Definition (b) is fully deterministic: tokenise, drop stop words, and compute overlap between title, H1, meta description and the top body terms (term frequency is enough for one page). Low overlap is a concrete, explainable finding.
- Definition (a) is what Screaming Frog does with a centroid. With only a handful of pages per audit a centroid is noisy, and the gateway may not expose an embeddings endpoint. The cheaper equivalent is to give the LLM the step-1 site summary plus each page's title, headings and first few hundred words and ask for an on-topic verdict on a fixed scale.
- The UMBRELA finding that LLM judges are more lenient than human assessors suggests the relevance prompt should ask for the specific mismatch and default to the lower grade when evidence is absent. The graded-scale prompt structure from that line of work (a 0 to 3 scale with a described meaning per level) transfers directly, with "query" replaced by "the site's stated purpose and audience". This transfer is an inference; those studies judged passages against search queries, not pages against a site purpose.
- Intent can be labelled with rules first (question words, "buy", "price", "best", "vs", brand name) on the page title and H1, with the LLM only for ambiguous cases.
- Relevance and quality interact, as the Needs Met guidance shows, so present them as separate scores but let a very low quality score cap the relevance score in the summary.

### Gaps
- No vendor documentation was found describing how Semrush, Ahrefs, Surfer or Clearscope actually compute intent or content relevance scores; only their output labels and third-party descriptions. Keyword and entity coverage methods (the "content score" products) were not researched.
- No open-source implementation of page-to-site relevance scoring was found or searched for in depth. UMBRELA's repository, licence and prompt text were not fetched.
- The conflict between Screaming Frog's tutorial (0.4 low-relevance default) and its release notes (which give no low-relevance default) is unresolved.
- Whether the user's LLM gateway exposes an embeddings endpoint is unknown; in-process embedding models for Node (for example transformers.js) and their fit within Vercel Hobby function size and memory limits were not researched.
- No published evaluation of LLM judges on page-versus-site-purpose relevance was found.

## 5. Per-option fit: licence, cost, limits, Vercel serverless suitability, reliability

### Takeaway
Everything needed for a deterministic baseline is permissively licensed JavaScript that should run inside a Vercel function; the only GPL item is the Wappalyzer fingerprint data, and the only external services worth depending on are Jina Reader and LanguageTool, both best-effort at 20 requests per minute per IP without a key.

### Cited Findings

| Option | Licence | Cost or free tier | Stated limits | Source |
|---|---|---|---|---|
| Cloudflare Radar domain ranking (returns categories) | Not stated | Token required; price not stated | Not stated | [Cloudflare API reference](https://developers.cloudflare.com/api/resources/radar/subresources/ranking/subresources/domain/methods/get/) |
| Cloudflare Intel domain | Not stated | Monthly call limit varies by plan | Free-plan number not listed | [Cloudflare Intel APIs](https://developers.cloudflare.com/security-center/intel-apis) |
| Klazify | Proprietary | 7-day trial, 50 requests (third-party report) | Paid from $399 for 10,000 calls (third-party report) | [Prospeo](https://prospeo.io/s/klazify-pricing-reviews-pros-and-cons); [Techjockey](https://www.techjockey.com/detail/klazify) |
| IAB Content Taxonomy | CC BY 3.0 per repo | Free | Data file only | [IAB Taxonomies repo](https://github.com/InteractiveAdvertisingBureau/Taxonomies) |
| Homepage2Vec and Curlie dataset | Dataset CC BY 3.0 | Free | Python package | [PyPI homepage2vec](https://pypi.org/project/homepage2vec) |
| enthec/webappanalyzer fingerprints | GPL-3.0 | Free | JSON data, no npm package listed | [enthec/webappanalyzer](https://github.com/enthec/webappanalyzer) |
| projectdiscovery/wappalyzergo | MIT (code) | Free | Go library | [wappalyzergo](https://github.com/projectdiscovery/wappalyzergo) |
| Mozilla Readability | Apache-2.0 | Free | Needs a DOM library; 500-character default threshold | [mozilla/readability](https://github.com/mozilla/readability) |
| Defuddle | MIT | Free | Needs a DOM library; ESM; "work in progress" | [kepano/defuddle](https://github.com/kepano/defuddle) |
| Jina Reader | Hosted service | Keyless use allowed | 20 RPM keyless, 500 RPM with key | [Jina pricing](https://jina.ai/api-dashboard/pricing/) |
| flesch, flesch-kincaid, gunning-fog | MIT | Free | ESM; formula only | [npm flesch](https://npmjs.com/package/flesch); [npm gunning-fog](https://www.npmjs.com/package/gunning-fog) |
| retext-readability | MIT | Free | ESM, Node 16+ | [npm retext-readability](https://www.npmjs.com/package/retext-readability) |
| nspell with dictionary-en | MIT; dictionary MIT AND BSD | Free | No tokeniser | [npm nspell](https://npmjs.com/package/nspell); [dictionary-en readme](https://cdn.jsdelivr.net/npm/dictionary-en@4.0.0/readme.md) |
| LanguageTool public API | Hosted service | Free | 20 requests/min, 75,000 chars/min, 20,000 chars/request per IP | [LanguageTool public API docs](https://dev.languagetool.org/public-http-api) |
| Google helpful-content questions | Public documentation | Free | Rubric text only | [Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |

### Inferences
- Vercel suitability, none of it tested here: the pure-JavaScript libraries (Readability, Defuddle, linkedom, the words/retext packages, nspell) have no native dependencies and should bundle into a Node serverless function. Homepage2Vec (Python, model weights) and wappalyzergo (Go) do not fit a Next.js function. The hosted APIs are plain HTTPS calls and fit, subject to shared-IP rate limits.
- Several packages are ESM-only (flesch, retext-readability, retext-spell, Defuddle's node entry). Next.js handles ESM imports, but this is the most likely source of build friction.
- A single audit that fetches a handful of pages and makes two or three LLM calls sits far inside a 5-minute function limit; the binding constraints are the LLM spend cap and third-party per-IP limits, not compute time.
- Borrow versus build, as a summary of the above. Borrow: Defuddle or Readability with linkedom for extraction and metadata; readability formula packages; nspell; Google's question list as rubric text; the webappanalyzer JSON as data. Build (small): a matcher for the headers, meta, scriptSrc and html fingerprint rules; rule-based site-type pre-classifier from schema.org, Open Graph and fingerprints; title, heading and body overlap; minhash; the checklist-style LLM prompts and a regex parser. Skip: hosted categorisation APIs, Homepage2Vec, embeddings.

### Gaps
- No option in this table was executed or deployed; Vercel compatibility is reasoned, not observed.
- Reliability data (uptime, error rates) for Jina Reader and the LanguageTool public API was not found.
- Maintenance status is only partly known: last commit or release dates were not visible for webappanalyzer, wappalyzergo, Readability or Defuddle; `gunning-fog` was last updated in 2022.
- WhoisXML categorisation, Curlie and Common Crawl dumps, and other reader APIs were named in the brief but not researched.
