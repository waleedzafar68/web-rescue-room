# AI-text detectors and practitioner checklists for spotting AI slop in web and marketing copy (as of November 2026)

Research date: 2026-11-16. Labels used below: [MEASURED] = independent evaluation; [VENDOR] = vendor's own claim or vendor-authored paper; [SECONDARY] = aggregator, review blog or news summary; [SINGLE-SOURCE] = not corroborated.

## 1. Detectors: published accuracy, false-positive rates, robustness, short text, and API access

### Takeaway
Independent evaluations split detectors into two groups. Commercial tools (Pangram, GPTZero, Originality.ai) can hold false-positive rates (FPR) under 1% on long text. Open-source classifiers such as the RoBERTa models on Hugging Face can misflag 15% to 78% of human text at default settings. Every detector degrades on short text and under adversarial paraphrasing or "humaniser" tools. Homepage copy is short, multi-author and heavily edited, so it sits in the weakest regime for every tool. None of the major vendors offers a free API tier suited to an audit app. Sapling's pay-per-character API is the cheapest found.

### Cited Findings

**Independent benchmark: University of Chicago / NBER, Jabarian and Imas, "Artificial Writing and Automated Detection" (Sept-Oct 2025) [MEASURED, single study, newer generators]**
- The corpus has 1,992 passages across six genres: news, blogs, consumer reviews, novels, restaurant reviews and résumés. The AI text came from GPT-4.1, Claude Opus 4, Claude Sonnet 4 and Gemini 2.0 Flash. — [BFI insights](https://bfi.uchicago.edu/insights/artificial-writing-and-automated-detection/)
- Pangram is "the only tool" that meets a strict policy cap of FPR ≤ 0.005 (0.5%) without losing accuracy. The study tested Pangram, OriginalityAI, GPTZero and an open-source RoBERTa baseline. — [NBER w34223](https://www.nber.org/papers/w34223)
- Pangram's FPR is "essentially 0 across most decision thresholds" and its FNR is about 2-4%. GPTZero's FPR is below 1% and its FNR about 0-2%. Originality.ai's FPR is below 1% and its FNR about 10-40% depending on the generator model. Pangram's pairwise accuracy never fell below 99.8%. — [Chicago Booth Review, Dec 2025](https://www.chicagobooth.edu/review/2025/december/do-ai-detectors-work-well-enough-trust)
- The open-source RoBERTa baseline had FPRs of "approximately 30-78% across scenarios" and can "misclassify up to 78% of human text". The authors call it "unsuitable for high-stakes applications". — [BFI insights](https://bfi.uchicago.edu/insights/artificial-writing-and-automated-detection/); [Chicago Booth Review](https://www.chicagobooth.edu/review/2025/december/do-ai-detectors-work-well-enough-trust)
- Short text: all three commercial tools lost accuracy on passages under 50 words. GPTZero kept 96% accuracy on short passages. Pangram's error rates "increase slightly on short passages" but stay "well below reasonable policy thresholds". — [Chicago Booth Review](https://www.chicagobooth.edu/review/2025/december/do-ai-detectors-work-well-enough-trust); [BFI insights](https://bfi.uchicago.edu/insights/artificial-writing-and-automated-detection/)
- Humanisers: GPTZero's false-negative rate rose to "around 50% and above across most genres and LLM models" under humaniser tools. Pangram stayed robust against StealthGPT, the only humaniser named in the summary. — [TechLearning](https://techlearning.com/news/some-ai-detection-tools-work-well-others-fail-says-new-research); [BFI insights](https://bfi.uchicago.edu/insights/artificial-writing-and-automated-detection/)
- Cost per correctly flagged AI passage: Pangram is "two times cheaper than OriginalityAI" and "almost three times cheaper than GPTZero". — [BFI insights](https://bfi.uchicago.edu/insights/artificial-writing-and-automated-detection/)
- The authors note that vendor accuracy claims are hard to verify because they rest on proprietary data and methods. They recommend regular, published performance audits. — [BFI insights](https://bfi.uchicago.edu/insights/artificial-writing-and-automated-detection/); [Chicago Booth Review](https://www.chicagobooth.edu/review/2025/december/do-ai-detectors-work-well-enough-trust)

**Independent benchmark: RAID (Dugan et al., University of Pennsylvania, ACL 2024) [MEASURED, older generators]**
- RAID has over 6 million samples from 11 generators: GPT-2, GPT-3, ChatGPT, GPT-4, Mistral 7B, MPT 30B, LLaMA 2 70B and Cohere, with chat variants. It evaluates 8 open-source and 4 closed-source detectors. Its conclusion is that "current detectors are easily fooled by adversarial attacks, variations in sampling strategies". — [arXiv 2405.07940](https://arxiv.org/abs/2405.07940); [HTML full text](https://arxiv.org/html/2405.07940)
- Default FPR at threshold 0.5 on human text, open source: GLTR 99.3%, LLMDet 96.0%, Fast-DetectGPT 23.2%, RoBERTa-Base (ChatGPT) 15.8%, RoBERTa-Base (GPT-2) 6.59%, RADAR 3.48%, Binoculars 0.00%. — [RAID full text, Table 4](https://arxiv.org/html/2405.07940)
- Default FPR at threshold 0.5, closed source: GPTZero 0.00%, Originality 0.25%, Winston 0.55%, ZeroGPT 1.42%. The authors say none was above 1.7%. — [RAID full text, Table 4](https://arxiv.org/html/2405.07940)
- Accuracy at a fixed 5% FPR, with no attack: Originality 85.0, Binoculars 79.6, RADAR 70.9, GPTZero 66.5. Binoculars "works significantly better than other detectors at low FPR", and few detectors can operate below 1% FPR. — [RAID full text, Table 6](https://arxiv.org/html/2405.07940)
- Attack effects at 5% FPR:
  - Homoglyph substitution: Originality fell from 85.0 to 9.3 and Binoculars from 79.6 to 37.7. GPTZero held at 66.2.
  - Synonym swap: Binoculars fell to 43.5. Originality rose to 96.5.
  - Paraphrase: Originality rose to 96.7, Binoculars was flat at 80.3, and GLTR fell to 47.2.
  - Article deletion: Originality fell to 71.4.
  - Source: [RAID full text, Table 6](https://arxiv.org/html/2405.07940)
- Originality.ai's blog presents itself as the "most accurate" detector in RAID. This is a vendor framing of an independent study. — [Originality.ai blog](https://originality.ai/hi/blog/robust-ai-detection-study-raid)
- A later shared task (GenAI Content Detection Task 3, COLING 2025) reported several teams above 99% accuracy on RAID machine text at 5% FPR. This shows the benchmark can be trained against. — [arXiv 2501.08913](https://arxiv.org/abs/2501.08913v1)

**Zero-shot detectors (Binoculars, Fast-DetectGPT) [MEASURED by authors, older models]**
- Binoculars (Hans et al., University of Maryland group, arXiv Jan 2024, revised Oct 2024) is zero-shot and needs no training data. It detects "over 90%" of ChatGPT and other LLM samples at a 0.01% FPR. The code is open source at github.com/ahans30/Binoculars. — [arXiv 2401.12070](https://arxiv.org/abs/2401.12070)

**Humaniser and adversarial-paraphrase evasion (2025) [MEASURED / VENDOR]**
- Adversarial paraphrasing guided by a detector cut the true-positive rate at 1% FPR by 87.88% on average. The cut was 64.49% for RADAR and 98.96% for Fast-DetectGPT. Simple, unguided paraphrasing actually raised detection by 8.57% (RADAR) and 15.03% (Fast-DetectGPT). The paper is Cheng et al., Feizi lab, NeurIPS 2025. — [arXiv 2506.07001](https://arxiv.org/abs/2506.07001)
- The DAMAGE paper (Masrour, Emi, Spero, Pangram Labs, Jan 2025) tested 19 humaniser and paraphrasing tools. It found many existing detectors fail on humanised text and proposes Pangram's own low-FPR fix. The authors are vendor-affiliated. — [arXiv 2501.03437](https://arxiv.org/abs/2501.03437); [ACL Anthology](https://aclanthology.org/2025.genaidetect-1.9.pdf)
- A March 2026 practitioner test evaded Pangram 3.2 and earlier versions by having GPT-5.4 rewrite for "authenticity", which moved scores from 63% AI to 100% human. Removing em dashes and flagged phrases from Opus 4.6 output did not help. The same tester found Pangram unreliable below about 200 words: excerpts of 82 and 114 words scored 100% human, while excerpts of 139 and 193 words from the same essay scored 100% AI. The author advises not trusting results under 250 words. [SINGLE-SOURCE, informal] — [LessWrong/GreaterWrong post](https://www.greaterwrong.com/posts/hrpQxfYvF6CBGWfJX/pangram-ai-detection-software-can-be-evaded)

**Bias and false positives on human text**
- Liang et al. (Stanford, 2023, published in Patterns) found that GPT detectors "consistently misclassify non-native English writing samples as AI-generated". The widely cited figure is an average 61.3% FPR on TOEFL essays across seven detectors; that figure comes from a secondary source and is not in the abstract. Simple prompting both reduces the bias and bypasses the detectors. These results cover 2023-era detectors only. — [arXiv 2304.02819](https://arxiv.org/abs/2304.02819); 61.3% figure via [PopularAI](https://www.popularai.org/p/these-turnitin-false-positives-in)
- Turnitin's vendor-published FPR is below 1% for documents with 20% or more AI writing. It raised the minimum submission length to 300 words because FPR was higher on short submissions. Its sentence-level FPR was reported at about 4% in 2023. Scores of 1-19% are shown as an asterisk because of higher FPR in that range. [VENDOR] — [Turnitin blog](https://www.turnitin.com/integrity-matters/integrity-matters-detail_14852); [Campus Technology 2023](https://campustechnology.com/articles/2023/05/turnitin-says-its-ai-detector-analyzed-38m-submissions-in-six-weeks.aspx)
- Turnitin's own research claims "no statistically significant bias" against English-language learners. [VENDOR] — [Turnitin blog](https://www.turnitin.ca/blog/new-research-turnitin-s-ai-detector-shows-no-statistically-significant-bias-against-english-language-learners)
- Human judges are also unreliable. Wikipedia's editor guide cites a 2025 study finding humans no better than chance. A study of German theses found 57% recognition of AI texts and 64% of human texts. A 2025 preprint found expert annotators caught 90% of AI text but wrongly flagged 3.3% of human text. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

**Short-text minimums (relevant to homepage copy)**
- Pangram requires at least 50 words before it gives a prediction (May 2025; Pangram 3.1 required 75). Its reasoning is that a word like "delve" appears about 15 times more often in AI text, but only context makes it meaningful. [VENDOR] — [Pangram blog](https://www.pangram.com/blog/why-does-pangram-have-a-minimum-word-count)
- Turnitin's minimum is 300 words. [VENDOR] — [Campus Technology](https://campustechnology.com/articles/2023/05/turnitin-says-its-ai-detector-analyzed-38m-submissions-in-six-weeks.aspx)

**API access and pricing (checked Nov 2026; third-party figures conflict)**

| Tool | Free tier | API | Source |
|---|---|---|---|
| Pangram | No ongoing free tier, only a 7-day trial of the Individual plan. Third-party guides cite 4-20 checks a day, which conflicts with the official page. | Text (Pangram 4.1) costs $0.05 per 100 words; the bulk API is 20% off. Individual ($20/mo) includes $10/mo of API credit and Professional ($65/mo) includes $200/mo. | [Pangram pricing (official)](https://www.pangram.com/pricing?category=developers) |
| GPTZero | 10,000 words/mo on the consumer app (some sources say 5,000). | Paid only. Third-party figures conflict: $45/mo for 300k words, or about $49.99/mo for 500k. | [SECONDARY: stack-junkie](https://stack-junkie.com/blog/zerogpt-vs-gptzero-free-ai-detector-comparison); [frontdeskreview](https://frontdeskreview.com/software/ai-detectors/gptzero/) |
| Originality.ai | No permanent free plan. | Credit-based, with 1 credit = 100 words. Pay-as-you-go is cited at $30 for 3,000 credits. API access may be limited to higher tiers (unconfirmed). | [Originality pricing](https://originality.ai/pricing); [SECONDARY: activepieces](https://www.activepieces.com/blog/originalityai-pricing-plans-and-credit-costs-2026.md) |
| Copyleaks | Trial only. | 1 credit = 250 words. Which plans include the API is disputed. | [SECONDARY: casrai](https://www.casrai.org/guides/copyleaks-pricing) |
| Sapling | Free web tool with 2,000 characters per query. | Cited at about $0.005 per 1,000 characters for the first 10M characters a month (secondary figure). | [Sapling API pricing](https://sapling.ai/docs/api/pricing/); [SECONDARY: fast.io](https://fast.io/resources/sapling-ai-detector-review-2026/) |
| Binoculars, Fast-DetectGPT, RADAR, Hugging Face RoBERTa | Free and open source, self-hosted. Binoculars needs two LLMs, so GPU cost applies. | None | [Binoculars](https://arxiv.org/abs/2401.12070); [RAID](https://arxiv.org/html/2405.07940) |

### Inferences
- Homepage hero and feature copy is often under 50-150 words per block, polished by several people, and partly templated. That is the regime where every detector's error rate rises: below Pangram's minimum, far below Turnitin's, and where informal tests show label flipping. An authorship score on it would be weakly grounded.
- Open-source Hugging Face classifiers carry FPRs of 15-78% on human text. They are a liability for a public verdict. Binoculars is the only open-source method with near-zero default FPR in RAID, but RAID's generators date from 2022-2023.
- The strong low-FPR results, especially Pangram's, come from one independent study (Chicago/NBER) and from vendor-authored papers. RAID predates the current generators. Present any detector output as a probability with stated error rates, not as a finding.
- Pasting whole-page copy into a commercial API costs roughly $0.05 to $0.50 per page at Pangram's rate. That is affordable but not free.

### Gaps
- No independent 2025-2026 benchmark numbers were found for Copyleaks, Winston, ZeroGPT, Ghostbuster or DetectGPT on current generators such as GPT-5.x, Claude 4.x and Gemini 2.5/3. RAID covers Winston and ZeroGPT on 2022-2023 models only.
- MAGE and M4/M4GT benchmark results were not retrieved in this pass.
- No study was found that measures detector accuracy on marketing, homepage or landing-page copy specifically. The Chicago study's genres (blogs, reviews, résumés) are the nearest proxy.
- Exact Chicago-study FPR numbers per threshold, and short-passage numbers, are in the full NBER PDF, which was not read.
- Official GPTZero, Copyleaks and Originality API prices could not be confirmed from official pages; the figures above are third-party.
- A 2026 study of 280,000 samples that reportedly found detectors unreliable on short coursework was seen only as a headline and is unverified.

## 2. Watermarking and provenance for text (Google SynthID Text and others)

### Takeaway
SynthID Text is deployed in Google's Gemini app and web experience. Google's developer docs describe an open-source watermarking implementation and Bayesian detector in Hugging Face Transformers and on GitHub. Detecting Gemini's watermark requires Google's keys, though, and Google's public SynthID Detector portal is documented for images, video and audio only. A third-party website auditor cannot detect AI text by watermark in practice. Most generators either do not watermark text or do not offer public verification, and rewriting or translation weakens the watermark.

### Cited Findings
- Google says it has "expanded SynthID to watermarking and identifying text generated by the Gemini app and web experience". The watermark works by adjusting token probabilities during generation. — [Google DeepMind SynthID](https://deepmind.google/technologies/synthid/)
- The public SynthID Detector portal launched in 2025 and was later opened to everyone. It states that "anyone can easily check if an image, video, or audio file was made with AI from Google or our partners". Text is not listed. Partners named are OpenAI, NVIDIA, Kakao and "soon, Apple". — [Google DeepMind SynthID](https://deepmind.google/technologies/synthid/)
- eWeek reports that the public detector website advertises checks only for images, video and audio. A search summary dated that launch to October 2026, but the article returned 403 and the date is unverified. — [eWeek](https://www.eweek.com/news/googles-synthid-detector-goes-public-with-openai-and-nvidia-support/)
- Google's developer docs describe three deployment options for a SynthID Text detector: fully private, semi-private through an API, and public, where the detector is released for download. A Bayesian detector ships with Hugging Face Transformers and on GitHub and returns watermarked, not watermarked or uncertain. Confidence "can be greatly reduced" when text is thoroughly rewritten or translated. — [Google AI for Developers: SynthID](https://ai.google.dev/responsible/docs/safeguards/synthid?hl=en)
- That docs URL now redirects to the DeepMind SynthID page, so the developer-doc content above comes from search-indexed copies. — redirect observed on [ai.google.dev](https://ai.google.dev/responsible/docs/safeguards/synthid)

### Inferences
- A watermark verifies only text generated by a model that applies it and only with access to that model's detector. The open-source tooling lets a model operator watermark its own output, not verify Gemini's. An audit app cannot use watermarks to classify arbitrary website copy.
- Copy-edited, merged or translated marketing text would further weaken any watermark signal.

### Gaps
- It is unverified whether Google has exposed a third-party API to check Gemini text watermarks as of Nov 2026. No source confirms one.
- No information was gathered on OpenAI, Anthropic or Meta text-watermark deployment, or on C2PA-style provenance for plain web text. None was found in this pass.

## 3. Practitioner checklists: concrete, checkable AI-copy tells

### Takeaway
The most systematic and frequently updated list is Wikipedia's "Signs of AI writing" (WikiProject AI Cleanup), which marketing and PR outlets now repackage. Marketing-specific lists such as Demand Curve and the Search Engine Land study, as summarised by PRSA, converge on a common set: "not X but Y" contrasts, triplets, grandiose verbs (unlock, elevate, seamless, delve), hedging openers, filler intros and "In conclusion", vague sources, and em dashes. Several sources warn that word lists are symptoms, not proof. Em dashes in particular are a contested, weak signal, and Wikipedia now files em-dash overuse and promotional language as "historical" indicators because newer models changed behaviour. For an audit app, the defensible framing is "generic or formulaic copy", which these tells measure, not "AI-written".

### Cited Findings

**Wikipedia: Signs of AI writing (updated through at least Oct 2026)**
- Content tells:
  - Inflated significance: "stands/serves as", "is a testament/reminder", "key turning point".
  - Claimed influence: "has shaped conversations/debate about".
  - Superficial analysis via trailing -ing phrases: "highlighting/underscoring/emphasizing", "valuable insights", "align/resonate with".
  - Vague attributions: "Experts argue", "Some critics argue".
  - Formulaic "Despite its… faces challenges" passages and "Future Outlook" sections.
  - Source: [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Language tells:
  - "AI vocabulary" (delve, tapestry, testament, crucial, pivotal, underscore, showcase). The guide lists these by LLM era and says a dense cluster is the tell, not a single word.
  - Copula avoidance: "serves as", "boasts", "features" in place of "is" or "has".
  - Negative parallelisms: "Not just X, but also Y", "Not X, but Y".
  - Rule of three, often closing a passage.
  - Markdown, named as one of the most common signs of new AI text as of Oct 2026.
  - Source: [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Style tells: title-case headings, overuse of boldface, inline-header vertical lists, emoji at the start of headings or list items, curly quotes and apostrophes, and wrong heading levels. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Artefact tells:
  - Leftover chatbot phrasing addressed to the user, and placeholder text (dates, URLs).
  - Leaked citation markers such as ChatGPT's "contentReference[oaicite:1]".
  - utm_source= parameters on links (for example utm_source=chatgpt.com).
  - Broken links and invalid DOIs.
  - Source: [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Historical, less reliable now:
  - Promotional language such as "vibrant", "rich" and "nestled" (2023-2025). The guide says older LLMs "wrote like press releases or travel guides" and newer models do this less.
  - Em-dash overuse, listed as "2022 to September 2026".
  - Knowledge-cutoff disclaimers (2022-2023).
  - Source: [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Listed as ineffective indicators:
  - Perfect grammar.
  - "Bland" or "robotic" prose.
  - "Fancy" or academic prose.
  - Isolated transition words such as "Additionally".
  - Mixed registers.
  - Source: [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Caveats from the guide:
  - The list is "descriptive, not prescriptive".
  - The signs are not proof, because LLMs are trained on human writing and editorials and blogs share these features.
  - Fixing surface signs alone hides the underlying problem.
  - Detectors "have non-trivial error rates" and are fooled by paraphrasing or spacing changes.
  - Source: [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

**Marketing and SEO-specific lists**
- Demand Curve, "The Rise of the Sloppers" (5 Aug 2025):
  - Formulaic contrasts: "It's not just ___. It's ___."
  - Em dashes, with the note that some humans now avoid them to signal effort.
  - Hedging: "It may be prudent…", "It might appear that…".
  - Mechanical transitions: "As a result", "In parallel", "Ultimately".
  - Triplets: "build, launch, and scale", "simple, smart, seamless".
  - Grandiose adjectives: revolutionary, groundbreaking, next-level.
  - Grandiose adverbs: seamlessly, radically, infinitely.
  - Grandiose verbs: delve, harness, unleash, streamline, bolster, embark, leverage, unlock, elevate, foster.
  - Faux-conversational questions: "Sound familiar?".
  - Vague sources: "Studies show…", "Experts agree…".
  - "Tapestry" used as a stock metaphor.
  - Source: [Demand Curve #268](https://www.demandcurve.com/newsletters/growth-newsletter-268)
- Search Engine Land's study, as summarised by PRSA (April 2026), used a "tic counter" on content-marketing posts and measured engagement, including bounce rate.
  - Tics measured:
    - "In today's fast-paced digital landscape…"
    - "It's important to note that…"
    - "Not only… but also"
    - "In conclusion" when nothing has been concluded
    - Sentences starting with "then/this/that"
    - Filler intros: "In this article", "We'll explore", "Let's take a look"
    - Em dashes
  - "Conclusion" headers had the largest negative correlation with engagement.
  - Frequent "not only… but also" was associated with high bounce rates.
  - Em dashes were the punctuation readers most often read as AI.
  - Most tells "don't strongly affect content performance".
  - No sample sizes or percentages were reported in the summary.
  - Source: [PRSA](https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26); original study at [Search Engine Land](https://searchengineland.com/ai-writing-tics-engagement-study-470051), which returned 403 and was not read directly
- Em dash as a contested signal: Search Engine Land found the dash dominated its dataset and skewed the averages. Salt Agency and Rolling Stone argue it is a weak signal on its own. — [Salt Agency](https://salt.agency/blog/in-defence-of-the-em-dash-what-the-ai-writing-debate-gets-wrong/); [Rolling Stone](https://www.rollingstone.com/culture/culture-features/chatgpt-hypen-em-dash-ai-writing-1235314945/)
- An HN-linked critique argues that removing tells does not fix slop. Em dashes and "delve" are not slop in themselves; the real problem is copy with no original thought or proprietary detail. A MarTech Substack defines AI slop as content "with no point of view". — [Search summary of HN/Substack sources](https://charliehills.substack.com/p/ai-slop); [Hackaday "Testing Oneself For AI Slop"](https://hackaday.com/?p=1240363)
- Hackaday found "delve" in its own archive from 2016, which suggests word lists produce false hits on human text. — [Hackaday](https://hackaday.com/?p=1240363)

**Items repeated across three or more independent sources (strongest consensus)**
- Negative-parallel contrast ("not just X, it's Y" / "not only… but also"): Wikipedia, Demand Curve, PRSA/SEL, TechTarget. — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [Demand Curve](https://www.demandcurve.com/newsletters/growth-newsletter-268); [PRSA](https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26); [TechTarget](https://www.techtarget.com/news/Why-AI-writing-cant-be-great/834068/)
- Rule of three / triplets: Wikipedia, Demand Curve, a Lemmy thread. — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [Demand Curve](https://www.demandcurve.com/newsletters/growth-newsletter-268); [Lemmy](https://lemmy.4d2.org/post/987990/1428215)
- "AI vocabulary" (delve, tapestry, unlock, elevate, seamless, leverage, foster, underscore): Wikipedia, Demand Curve, MarTech Substack, Pangram blog. — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [Demand Curve](https://www.demandcurve.com/newsletters/growth-newsletter-268); [Pangram blog](https://www.pangram.com/blog/why-does-pangram-have-a-minimum-word-count)
- Em dashes: widely repeated but widely disputed, and now "historical" per Wikipedia. — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [Demand Curve](https://www.demandcurve.com/newsletters/growth-newsletter-268); [PRSA](https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26)
- Vague attributions ("studies show", "experts agree"): Wikipedia, Demand Curve. — [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [Demand Curve](https://www.demandcurve.com/newsletters/growth-newsletter-268)
- Filler intros and empty conclusions ("In today's fast-paced…", "In conclusion"): PRSA/SEL, Wikipedia (section summaries). — [PRSA](https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26); [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

### Inferences
- Many tells can be checked deterministically, which suits an audit app. A regex or lexicon pass can catch:
  - negative-parallel patterns;
  - triplet lists;
  - a lexicon of inflated verbs and adjectives, with density per 100 words;
  - "In today's…" openers;
  - "Studies show" without a link;
  - title-case headings, emoji bullets and boldface density;
  - leaked artefacts such as "oaicite", "utm_source=chatgpt.com" and placeholder brackets like "[Company Name]".
- The artefact tells (leaked citation markers, utm_source=chatgpt.com, placeholder text) are the only near-certain signals. The rest are probabilistic style signals.
- The most defensible audit output is "this copy is generic or interchangeable". Measure that by lack of specifics: no numbers, names, proof points or proprietary detail. Every practitioner source treats that as the real problem, and it holds regardless of authorship.
- Indicators drift as models change, as Wikipedia's "historical" section shows. A lexicon needs dating and periodic review.

### Gaps
- Proofed's AI-editing checklist could not be retrieved (truncated page).
- No specific Reddit or Hacker News thread with a canonical marketing-copy list was found. The HN material is commentary, not a checklist.
- Publication style guides that define AI tells (for example AP or Guardian guidance) were not located in this pass.
- The Wikipedia body text for the "em-dash overuse (2022 to September 2026)" historical entry was not read, so the stated reason for its reclassification is unverified.

## 4. Google's position on AI content in Search (helpful content, scaled content abuse, 2025-2026 updates)

### Takeaway
Google does not penalise AI use as such. It penalises low-value content produced at scale. Scaled content abuse has been a spam policy since March 2024. The rater guidelines added a generative-AI definition in January 2025 and allow the "lowest" rating for low-effort, low-originality AI main content. An October 1, 2026 edit to Google's AI-content guidance added an explicit instruction to manually fact-check all AI-generated content before publishing, including titles, meta descriptions, structured data and alt text.

### Cited Findings
- Google says generative AI "can be particularly useful when researching a topic, and to add structure to original content", provided the work meets Search Essentials. Using such tools "to generate many pages without adding value for users may violate" the scaled content abuse spam policy. The guidance points to rater-guideline sections 4.6.5 (scaled content abuse) and 4.6.6 (content with "little to no effort, little to no originality, and little to no added value") and notes that rater guidelines do not directly influence ranking. — [Google Search Central: Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- On disclosure, Google suggests considering "adding information on how your content was created". Merchant Center requires AI images to carry IPTC DigitalSourceType TrainedAlgorithmicMedia metadata, and AI-generated product titles and descriptions must be "labeled as AI-generated". — [Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- October 1, 2026 update: Google added three sentences. Generative models "don't retrieve facts, but predict a likely sequence of words". Outputs "may contain inaccuracies (also known as hallucinations)". And "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing." The review scope now covers titles, meta descriptions, structured data and alt text. The 4.6.5/4.6.6 paragraph and the Merchant Center rules were unchanged. — [PPC Land, 2 Oct 2026](https://ppc.land/google-tells-sites-to-manually-factcheck-all-ai-content-before-publishing/)
- March 2024: Google introduced the scaled content abuse, expired domain abuse and site reputation abuse spam policies, and folded the helpful content system into core ranking. — [PPC Land](https://ppc.land/scaled-content-abuse/) [SECONDARY]
- January 2025 rater guidelines: Google added its first formal definition of generative AI and 11 pages of spam criteria. Raters are directed to give the "lowest" rating to pages whose main content is auto- or AI-generated with little effort or originality. — [Search Engine Land](https://searchengineland.com/google-quality-raters-content-ai-generated-lowest-quality-454161); [PPC Land](https://ppc.land/google-updates-quality-rater-guidelines-with-ai-content-evaluation-criteria/) [SECONDARY]
- September 2025 rater update: "use of generative AI tools alone does not determine the level of effort or Page Quality rating". — [seo-kreativ](https://www.seo-kreativ.de/en/blog/google-quality-raters-update_9-25/) [SECONDARY]
- An August 26 to September 22, 2025 spam update reportedly targeted scaled content abuse, expired domain abuse and thin content. A September 24, 2026 spam update listing scaled content abuse is also reported. Both are single-source and unverified against the Google Search Status Dashboard. — [search summary of secondary SEO sources](https://ppc.land/scaled-content-abuse/)
- Google's spam policies now officially cover AI Overviews and AI Mode. — [PPC Land](https://ppc.land/google-spam-policies-now-officially-cover-ai-overviews-and-ai-mode-in-search) [SECONDARY]

### Inferences
- Google's stated test is value, effort and originality, not authorship. An audit app that says "AI-written content hurts SEO" would misstate Google's position. "Thin, generic, unverified copy is at risk under the scaled-content and low-effort criteria" matches it.
- The October 2026 fact-check sentence gives an audit app a sourced hook: flag unverifiable claims such as statistics without sources or "studies show" in meta descriptions and structured data.

### Gaps
- The exact dates and scope of the 2025 and 2026 spam and core updates were not verified on the Google Search Status Dashboard.
- The current rater-guidelines PDF wording for sections 4.6.5 and 4.6.6 was not read directly.

## 5. Legal and reputational risk of publicly labelling a business's copy "AI-written"

### Takeaway
No case was found involving a detector label on a business's website. The adjacent law points one way. The FTC has acted against an AI-detector vendor for unsupported accuracy claims. Students have sued, including on defamation counts, over detector-based accusations. Businesses have sued Google over false AI-generated statements about them. A public tool that asserts "this site's copy is AI-written" takes on false-statement risk and, if it markets accuracy figures, FTC substantiation risk. Framing output as style observations with stated uncertainty reduces both.

### Cited Findings
- FTC v. Workado: the company marketed its AI Content Detector as "98 percent" accurate. The FTC said independent testing showed 53% accuracy on general-purpose content and that the model was trained mainly on academic text. The final order, approved August 28, 2025, requires "competent and reliable evidence" for any accuracy claim, retention of that evidence, and customer notification. — [FTC](https://www.ftc.gov/node/88167); [Crowell](https://www.crowell.com/en/insights/client-alerts/ftc-cracks-down-on-ai-models-ai-detection-claims); [Courthouse News](https://www.courthousenews.com/ftc-calls-ai-detection-companys-claim-of-98-accuracy-bogus/)
- Law-firm reading of the Workado order: a tool trained only on academic content cannot be marketed as universally effective. — [Frankfurt Kurnit (Mondaq)](https://www.mondaq.com/unitedstates/advertising-marketing-branding/1674692/ftcs-ai-crackdown-continues-workado-ordered-to-drop-unsupported-accuracy-claims)
- Yale SOM (filed Feb 2025): an EMBA student flagged by GPTZero sued. The complaint expanded to 13 counts, including defamation, and argues that Yale's own policies discourage such tools over false-positive rates for non-native speakers. No verdict was found. — [Poets&Quants](https://poetsandquants.com/2025/02/25/denying-alleged-ai-use-emba-student-sues-yale-som-over-year-long-suspension/); [Gadget Review](https://www.gadgetreview.com/the-yale-ai-cheating-dispute-that-turned-into-a-13-count-federal-lawsuit)
- Adelphi University: a student sued after Turnitin flagged a history paper as wholly AI-generated. Plagiarism Today reports in Feb 2026 that the student won. [SINGLE-SOURCE on outcome] — [Plagiarism Today Oct 2025](https://www.plagiarismtoday.com/2025/10/14/adelphi-university-sued-over-ai-allegation/); [Plagiarism Today Feb 2026](https://www.plagiarismtoday.com/2026/02/11/adelphi-student-wins-ai-plagiarism-lawsuit/); [ABC7](https://abc7ny.com/post/adelphi-student-long-island-sues-university-allegations-he-used-ai-write-essay/17980409/)
- Turnitin's documentation reportedly says its AI score "may not always be accurate" and "should not be used as the sole basis for adverse actions". [SECONDARY quote] — [search summary of Archer Law / vappingo](https://www.archerlaw.com/print/v2/content/11705/when-the-algorithm-is-wrong-ai-detection-and-due-process-on-campus.pdf)
- Businesses as plaintiffs over AI outputs:
  - Wolf River Electric v. Google (March 2025) concerns a false AI Overview claim. Google argues that disclaimers limit whether AI outputs read as factual assertions.
  - Walters v. OpenAI ended in summary judgment for OpenAI in May 2025.
  - Starbuck v. Meta settled in August 2025. Starbuck v. Google was filed in October 2025.
  - Commentators say courts are reluctant to expand liability, and the doctrine remains unsettled.
  - Sources: [Benesch](https://www.beneschlaw.com/insight/when-chatgpt-lies-what-the-first-wave-of-ai-defamation-cases-means-for-plaintiffs/); [Quinn Emanuel](https://www.quinnemanuel.com/the-firm/publications/client-alert-defamation-in-the-ai-era/); [Federalist Society](https://fedsoc.org/commentary/fedsoc-blog/when-ai-defames-global-precedents-and-the-stakes-in-starbuck-v-meta)

### Inferences
- Two risks follow for a public audit app:
  - Advertising a detection accuracy ("98% accurate") without independent substantiation on marketing copy invites Workado-style FTC exposure.
  - Publishing an "AI-written" verdict about a named business is a factual-sounding claim that the evidence above shows tools cannot reliably support on short copy.
- Lower-risk framing is available:
  - Report observable features ("12 instances of formulaic contrast", "no concrete proof points", "leaked chatbot citation marker").
  - Describe the copy as "generic" or "reads as templated" rather than stating authorship.
  - Show error rates and length caveats with any detector score.
  - Keep results private to the requester by default rather than on a public leaderboard.
- Reputationally, a false positive against a small business that wrote its own copy could do outsized damage, given that detectors' error rates rise on short and non-native-English text.

### Gaps
- No case law or regulatory action was found that specifically concerns labelling a business's web copy as AI-generated.
- The analysis covers US sources only. UK and EU defamation and consumer-protection angles were not researched, including the EU AI Act Article 50 transparency duties and how they bear on detection claims.
- None of this is legal advice. A lawyer should review the app's public-output wording.
