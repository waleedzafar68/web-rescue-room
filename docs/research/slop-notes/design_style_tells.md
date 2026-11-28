# Design-style tells of AI-generated / "vibe-coded" websites (as of Nov 2026)

Research date: 2026-11-16. Sources are mostly blogs, GitHub READMEs, and vendor tool pages. The only measured datasets found are (1) Adrian Krebs's Show HN scan (Apr 2026) and (2) IOV Labs' "ai-design-tells" 202-site benchmark. No peer-reviewed study of AI-generated web *design* recognition was found.

Independence warning for the report writer: many sources derive from each other. Anthropic's frontend-design skill is the seed for Impeccable and many "anti-slop" skills. Krebs's study is the seed for slop-detect and the developersdigest.tech write-up. Counting these as separate confirmations overstates consensus. Below, "independent" means a distinct author/dataset, not a repost.

## Which styles are most often named as AI / vibe-coded tells, who says so, and why it happens

### Takeaway
The most consistently named tells, across at least 5 independent catalogs, are: Inter (and a few other reflex fonts), purple/indigo primary colour and purple-to-blue gradients, gradient-clipped headline text, the centred hero, the identical three-card icon feature grid, glassmorphism, coloured glows on dark backgrounds, pill/eyebrow badges above the H1, uniform border-radius plus soft grey shadow, emoji as icons, and shadcn/ui defaults. The stated causes are model convergence on the training-data mode, Tailwind's historic `indigo-500` default, and shadcn/Tailwind defaults used by builders. A newer "second-order" set (cream + serif + terracotta, near-black + one acid accent, ALL-CAPS eyebrows, 01/02/03 numbering, mono labels, "→" on buttons) has emerged in 2026, named first by Anthropic itself.

### Cited Findings

**Primary vendor sources (Anthropic)**
- Anthropic's cookbook "Frontend Aesthetics: A Prompting Guide" states the cause directly: "You tend to converge toward generic, 'on distribution' outputs. In frontend design, this creates what users call the 'AI slop' aesthetic." It names "Overused font families (Inter, Roboto, Arial, system fonts)" and "Clichéd color schemes (particularly purple gradients on white backgrounds)", and says that without guidance "Claude often defaults to simplistic designs with white and purple backgrounds." Its typography prompt says "Never use: Inter, Roboto, Open Sans, Lato, default system fonts." — [Anthropic claude-cookbooks, prompting_for_frontend_aesthetics.ipynb](https://raw.githubusercontent.com/anthropics/claude-cookbooks/refs/heads/main/coding/prompting_for_frontend_aesthetics.ipynb)
- The same cookbook says that even after the anti-Inter instruction, "You still tend to converge on common choices (Space Grotesk, for example) across generations." This is a vendor admission that banning one default shifts the model to the next default. Note the cookbook also *recommends* Space Grotesk under "Code aesthetic", so it contradicts itself. — [Anthropic cookbook](https://raw.githubusercontent.com/anthropics/claude-cookbooks/refs/heads/main/coding/prompting_for_frontend_aesthetics.ipynb)
- Secondary sources attribute the cookbook to Prithvi Rajasekaran, Oct 2025. Not verified from the notebook itself, which shows no author. — [Medium, Ahmed Soliman](https://medium.com/@ahmed.soliman/why-anthropics-frontend-design-skill-just-works-a-prompt-engineering-breakdown-72a1386df114)
- The *current* text of Anthropic's official frontend-design SKILL.md (fetched Nov 2026) no longer names Inter or purple gradients. Instead it lists a calibration set of clichés that "AI-generated design right now clusters around":
  - "a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell)"
  - "a near-black background with a single bright acid-green or vermilion accent"
  - "a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns"
  - "content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy", "the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration"
  - Template chrome: "a tracked-out ALL-CAPS eyebrow label above every heading", "meta strings joined with middle dots ('A · B · C')", "labels built as 'WORD — fragment' with a spaced em dash", "tinted near-black (#0B0B0B, #111) standing in for black", "a monospace face for small data labels", "a '→' appended to link and button text"
  - Typography: "Accenting just a single word or phrase in a headline" (italic/bold/colour)
  - Structure: "numbered markers (01 / 02 / 03)", "a big number with a small label, supporting stats, and a gradient accent", "fade-and-slide-up entrances on each section and hover transitions on every card"
  — [anthropics/skills frontend-design SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Secondary reports say an earlier (Nov/Dec 2025) version of the same skill said "NEVER use generic AI-generated aesthetics like overused font families (Inter, Roboto, Arial, system fonts), cliched color schemes (particularly purple gradients on white backgrounds), predictable layouts and component patterns." — [Medium, Nicholas Porter](https://medium.com/@porter.nicholas/anthropic-skills-marketplace-the-anti-ai-slop-ui-design-skill-a572d0cfef4f); [agenticskills.io](https://agenticskills.io/skills/frontend-design)

**Cause: Tailwind `indigo-500`**
- Adam Wathan (Tailwind co-founder) posted on X, reportedly Aug 7 2025, apologising for making every button in Tailwind UI `bg-indigo-500` five years earlier, which he joked turned every AI-generated interface purple. The exact wording varies between reposts; I did not see the original tweet. — [AIbase](https://news.aibase.com/news/20365); [DEV, alanwest](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p); [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- Counterpoint on the cause: one guide notes shadcn/ui, the component library behind most builders, does not ship a purple theme, so the purple is not a shadcn default. — [illos.dev](https://illos.dev/guides/vibe-coded-websites) (from search summary, page not fetched)
- Lovable projects' shadcn `components.json` defaults include `"baseColor": "slate"` and `"iconLibrary": "lucide"`. This is the source for the Lucide-icon tell. — [mowgli.ai](https://mowgli.ai/blog/lovable-app-looks-generic) (from search summary)

**Cause: builder incentives and distribution centroid**
- Laith Aljunaidy (2026-05-29) says v0, Bolt and Lovable share one look on underspecified prompts: Inter at large display sizes, violet/indigo primary, a soft gradient behind a centred hero, then three equal feature cards with a small icon, short title and two lines of body. Causes given: builders are judged on "runs and looks like a real app", the output is the training-distribution centroid, and Tailwind/shadcn defaults are the path of least resistance. Asking for "more unique" re-draws from the same distribution. No measurements. — [uxskill.laithjunaidy.com](https://uxskill.laithjunaidy.com/blog/ai-app-builders-generic-design.html)

**Krebs Show HN study (independent, measured, see Q4 for numbers)**
- 16 deterministic patterns, compiled from "informal input from designer friends":
  - Fonts: Inter throughout (especially centred hero headlines); repeated combos Space Grotesk, Instrument Serif, Geist; a serif italic accent word in an Inter hero
  - Colour: "VibeCode Purple"; permanent dark mode with grey body text and all-caps labels; low-contrast body text in dark themes; gradients; large coloured glows/box-shadows
  - Layout: centred generic-sans hero; badge above the H1; coloured top or left card borders; identical icon-topped feature cards; numbered 1-2-3 steps; stat banner rows; emoji icons in sidebar/nav; all-caps headings/labels
  - CSS: shadcn/ui; glassmorphism
  — [Adrian Krebs, "Scoring Show HN submissions for AI design patterns", 2026-04-20](https://adriankrebs.ch/blog/design-slop/)
- A designer quoted in the Krebs-derived write-up says coloured left borders on cards are "almost as reliable a sign of AI-generated design" as em-dashes are for text. Glassmorphism "peaked around 2022 and has been an LLM default since." shadcn/ui is a tell because "the library is built to be copy-pasted by AI agents." — [developersdigest.tech](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)

**Other independent catalogs (rule sets)**
- IOV Labs "ai-design-tells" (Han Kim): 27 tells in 8 families. Colour: House Indigo, v0 Gradient, Raw Ramp (unmodified Tailwind palette), Skittles Status. Type: Inter, "One Size Fits None", Untracked, 10px Squint. Layout: Three-Card Trick, Dead Center, One Radius to Rule Them All, Emoji Reflex. Spacing: 24px Everywhere, Metronome Sections. Surface: shadow-lg Shipped, Frosted Everything, No Focus Given, Box-in-a-Box. Motion: Fade-in Repeat, No Hover, Snap Not Eased. Copy: "Build the Future of ___", "Get Started" again, Lorem Shipsum. AI self-reference: Sparkle Tax (✨ icons), Powered-by Theatre, Insert Dance. — [PyPI ai-design-tells](https://pypi.org/project/ai-design-tells/)
- Hallmark (Hassan El Mghari / Nutlope): 57 (or 58) "gates". Critical: purple-gradient hero, aurora-blob backgrounds, floating orbs, pure black/white surfaces, 3-column icon feature grid, card-in-card nesting, full-viewport centred hero, "AI-nav"/"AI-footer" templates, Inter/Roboto/Open Sans on every page, gradient headlines, side-stripe cards. Major: bounce easing, animate-on-scroll everywhere, eyebrow labels on every section, shadow-glow on dark, emoji as icons, mixed icon libraries, generic illustrations, invented metrics, faux browser/phone chrome, Lottie overuse, decorative glassmorphism. — [instagit summary of Nutlope/hallmark](https://instagit.com/Nutlope/hallmark/common-tells-of-ai-slop-hallmark/)
- avoid-ai-design (funboy322): a 67-tell catalog ranked P0–P2. It explicitly splits first-order "purple-gradient slop" from "tasteful" second-order defaults: cream + terracotta, near-black + acid-green/vermilion, broadsheet, ALL-CAPS/mono chrome, one accented headline word, 01/02/03 numbering, fake window dots, "the emerald fallback". — [GitHub funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design)
- slop-detect (ravidsrk): 27 weighted DOM/CSS patterns. Examples with weights: Inter/Geist font stack +8, purple CTA +8, LLM buzzword/em-dash prose +7, gradient-clipped H1 +6, 4px top accent stripe +6, aurora mesh blob +5, eyebrow launch pill +5, perma-dark with grey body +4, 28px chromatic glow +4, 3-up icon card grid +4. It credits Krebs and designer Meng To (x.com/MengTo) for its basis, so it is not independent of Krebs. — [slop-detect.com](https://slop-detect.com/)
- Impeccable (Paul Bakaus): its deterministic detector flags side-tab borders, purple gradients, bounce easing and dark glows, plus general quality issues (line length, cramped padding, small touch targets, skipped headings). It is built on Anthropic's skill, so not independent of it. — [Impeccable README v2.3.2](https://cdn.jsdelivr.net/npm/impeccable@2.3.2/README.repo.md)

**Tally of independent naming (my count across Anthropic cookbook/skill, Krebs, IOV Labs, Hallmark, avoid-ai-design, Aljunaidy, Impeccable; slop-detect and developersdigest excluded as Krebs-derived)**

| Tell | Named by (independent) | Measured anywhere? |
|---|---|---|
| Inter (also Roboto/Arial/system) as sole font | Anthropic cookbook, Krebs, IOV, Hallmark, Aljunaidy (5) | Counted in Krebs aggregate; no per-pattern rate published |
| Purple/indigo primary, purple-blue gradient | Anthropic cookbook, Krebs, IOV ("House Indigo", "v0 Gradient"), Hallmark, Aljunaidy, Impeccable, avoid-ai-design (7) | Krebs aggregate only |
| Gradient-clipped headline text | Hallmark, avoid-ai-design, slop-detect (2 independent + 1 derived) | No |
| Centred hero | Krebs, IOV ("Dead Center"), Hallmark, Aljunaidy (4) | No |
| Identical 3-card icon feature grid | Krebs, IOV, Hallmark, Aljunaidy, Anthropic skill ("identical rounded cards") (5) | No |
| Glassmorphism / frosted cards | Krebs, IOV, Hallmark (3) | No |
| Coloured glows / shadow-glow on dark | Krebs, Hallmark, Impeccable (3) | No |
| Badge/pill or eyebrow label above H1 | Krebs, Hallmark, Anthropic skill, avoid-ai-design (4) | No |
| Coloured top/left accent stripe on cards | Krebs, Hallmark ("side-stripe"), Impeccable ("side-tab borders") (3) | No |
| Uniform radius + soft grey shadow | Anthropic skill, IOV ("One Radius", "shadow-lg Shipped") (2) | No |
| Emoji as icons | Krebs, IOV, Hallmark (3) | No |
| shadcn/ui defaults | Krebs, Aljunaidy (2) | No |
| Permanent dark mode, grey/low-contrast body | Krebs, Hallmark ("shadow-glow on dark") (2) | No |
| Aurora blobs / floating orbs / mesh | Hallmark, slop-detect (1 + 1 derived) | No |
| All-caps labels / headings | Krebs, Anthropic skill, avoid-ai-design (3) | No |
| Numbered 01/02/03 steps | Krebs, Anthropic skill, avoid-ai-design (3) | No |
| Stat banner rows / big-number stats | Krebs, Anthropic skill (2) | No |
| Fade-slide-up on every section / animate-on-scroll | Anthropic skill, IOV, Hallmark (3) | No |
| Space Grotesk, Geist, Instrument Serif combos | Anthropic cookbook (Space Grotesk), Krebs (2) | No |
| Single serif-italic / accented word in headline | Krebs, Anthropic skill, avoid-ai-design (3) | No |
| Cream + serif + terracotta (#F4F1EA / #D97757) | Anthropic skill, avoid-ai-design (2) | No |
| Near-black + one acid-green/vermilion accent | Anthropic skill, avoid-ai-design (2) | No |
| Sparkle ✨ "AI" icons, "Powered by AI" | IOV (1) | No |
| Faux browser/phone chrome, fake window dots | Hallmark, avoid-ai-design (2) | No |
| Generic illustrations | Hallmark (1) | No |

### Inferences
- Purple/indigo and Inter are the most widely cited tells, but they are also the most likely to produce false positives (see Q5). Layout and system-level tells, such as identical cards, one radius everywhere, 24px spacing everywhere and fade-in on every section, are cited less often. They may separate "default nobody chose" from deliberate brand choices better, because a designed site rarely uses the same value everywhere.
- The tells fall into three causal buckets a detector can weight differently: (a) library defaults (Tailwind indigo, raw Tailwind ramp, shadcn slate, Lucide, `shadow-lg`); (b) model convergence (Inter, Space Grotesk, centred hero, 3 cards, eyebrow badges); (c) builder templates (v0 gradient, Lovable/Bolt shared shells). Bucket (a) can be checked against exact token values, for example Tailwind `#6366f1` indigo-500.
- Co-occurrence is the signal. Every measured tool scores by count or weight, not by any single tell.

### Gaps
- I found no source that specifically names, with evidence, the "pricing tiers + FAQ" section order, "trusted by" logo strips, testimonial grids, or generic 3D/AI-rendered hero illustrations as AI tells. Hallmark lists "generic illustrations" and "AI-nav/AI-footer templates" only. Treat these as unverified.
- Lucide as a tell rests on the shadcn/Lovable `components.json` default (secondary source). No catalog I read weights Lucide on its own.
- No per-pattern prevalence numbers are published by Krebs. Gigazine reportedly said 28% used gradients, but that is a secondary figure I could not confirm against the original.
- I could not fetch the full Impeccable, Hallmark or avoid-ai-design rule files, so the lists above are partial.

## Have AI builders or model vendors responded, and is the "AI look" shifting?

### Takeaway
Anthropic is the only vendor I could confirm responding in primary documents. It shipped a cookbook and an official frontend-design skill that ban Inter and purple gradients, and has since rewritten the skill to flag the "tasteful" look its own guidance produced (cream, serif, terracotta, its own #D97757 accent). That is direct evidence the AI look is shifting from 2025 purple/Inter toward 2026 second-order defaults. I found no confirmed v0 or Lovable change to *defaults*. Lovable reportedly added an opt-in "aesthetics" control.

### Cited Findings
- The current Anthropic frontend-design skill names cream #F4F1EA + serif + terracotta #D97757 as a tell, calling the accent "Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell." — [anthropics/skills SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- The earlier version (per secondary sources) banned Inter/Roboto/Arial and purple gradients on white. Release dates conflict: one source says the plugin shipped Nov 12 2025, another cites a Dec 2025 version. — [skill-directory summaries via search](https://agenticskills.io/skills/frontend-design); [Medium, Porter](https://medium.com/@porter.nicholas/anthropic-skills-marketplace-the-anti-ai-slop-ui-design-skill-a572d0cfef4f)
- avoid-ai-design calls these "second-order defaults" that "replaced the purple gradient", and its scanner checks for them by name. — [GitHub funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design)
- A Medium post titled "The Anti-Slop Look Is Now AI Slop" argues the same shift; one source says the purple of 2025 gave way to the serif headlines of 2026. — [Medium, Anup Karanjkar](https://medium.com/@anup.karanjkar08/the-anti-slop-look-is-now-ai-slop-11-claude-design-secrets-nobody-tells-you-0c11c2bb2359) (search summary only)
- The Anthropic cookbook itself admits that banning Inter moves the model to Space Grotesk. — [Anthropic cookbook](https://raw.githubusercontent.com/anthropics/claude-cookbooks/refs/heads/main/coding/prompting_for_frontend_aesthetics.ipynb)
- Claude Design, a hosted visual design workspace at claude.ai/design, reportedly launched April 17 2026. A marketing agency says it "produces AI slop unless you tell it not to." — [search summary](https://www.theadpharm.com/insights/claude-design-without-the-ai-slop-look) (not fetched)
- Lovable's "Aesthetics update" reportedly lets users state typography, layout and colour preferences and preview design concepts before building. This is a user-side control, not a changed default. — [Zeniteq](https://www.zeniteq.com/lovable-s-aesthetics-update-brings-real-design-control-to-vibe-coding-02c1tk) (search summary)
- Krebs links the surge in Show HN submissions to Claude Code. HN moderators restricted Show HN posts from new accounts (`/showlim`), which coincided with a March 2026 dip in submissions. — [Krebs](https://adriankrebs.ch/blog/design-slop/)

### Inferences
- A detector tuned only to 2025 tells (purple, Inter) will miss 2026 output from models using updated skills. Version the rule set and include second-order tells, such as cream/serif/terracotta, near-black with one accent, mono labels, ALL-CAPS eyebrows and "→" CTAs, at a lower weight. These styles are also legitimately fashionable in human editorial design.
- The #D97757 accent is a narrow, checkable token. It is a plausible Claude-specific fingerprint, but only one primary source (Anthropic) asserts it.

### Gaps
- No primary Vercel/v0, Lovable, Bolt, Replit, Base44 or Cursor changelog or system-prompt excerpt about design defaults was found. Claims that they changed defaults are unverified.
- I did not verify the exact date the Anthropic skill text changed from the Inter/purple wording to the cream/terracotta wording (git history not checked).

## Open-source tools and rule sets that detect these styles

### Takeaway
At least six open-source detectors exist. All use deterministic DOM/CSS or source-code rules (some add an optional LLM critique), and all score co-occurrence. Only two publish any calibration: Krebs (about 5–10% false positives by manual QA) and IOV Labs (202 well-regarded sites: median score 0, 93% grade A). None reports precision/recall against a labelled set of known AI-built vs human-built sites.

### Cited Findings

| Tool | Author | Licence | Method | What it checks | Accuracy data |
|---|---|---|---|---|---|
| ai-design-checker (Krebs study code) | Adrian Krebs | not verified | Playwright + in-page DOM/computed-style script | 16 patterns (Q1) | Manual QA est. 5–10% false positives — [Krebs](https://adriankrebs.ch/blog/design-slop/); repo [github.com/AdrianKrebs/ai-design-checker](https://hn.jakechampion.name/reader/https://github.com/AdrianKrebs/ai-design-checker) |
| ai-design-tells | Han Kim, IOV Labs | MIT | Python stdlib static scorer plus live-URL mode (headless Chrome), MCP server; Tell Score = weighted share of fired tells, 0–100 | 27 tells, 8 families (family H only in file mode) | 202 design-led sites (Stripe, Linear, Toss, Apple, Vercel, Figma, Notion, Anthropic, OpenAI, Airbnb + 192): median 0, 93% grade A; AI-default pages 35–59 after recalibration; 15-page paper in repo — [PyPI](https://pypi.org/project/ai-design-tells/) |
| slop-detect | ravidsrk | MIT | Deterministic DOM/computed-style queries in headless Chromium, ~8 s/scan | 27 weighted patterns across design/copy/system/AEO; bands 0–9 Clean, 10–27 Mild, 28+ Heavy | Self-labelled "uncalibrated beta"; "Premium sites score Mild too"; CALIBRATION.md not read — [slop-detect.com](https://slop-detect.com/) |
| Impeccable | Paul Bakaus | Apache-2.0 | CLI `npx impeccable detect <path>` + browser extension, no LLM; optional 12-rule LLM critique; hooks into Claude Code/Cursor/Codex/Copilot | 24–27 deterministic rules (count inconsistent in README): side-tab borders, purple gradients, bounce easing, dark glows, line length, padding, touch targets, headings | None published — [README](https://cdn.jsdelivr.net/npm/impeccable@2.3.2/README.repo.md) |
| avoid-ai-design | funboy322 | MIT | Zero-dependency `scripts/detect.mjs` for code-certain tells; regression tests; ignore comments | 67-tell catalog P0–P2 incl. second-order defaults; scanner covers a subset (e.g. purple/indigo gradients, gradient headline text, pill over centred hero) | None; "false positives are bugs" — [GitHub](https://github.com/funboy322/avoid-ai-design) |
| Hallmark | Hassan El Mghari (Nutlope) | not stated | Generation-time self-critique (6 axes) + yes/no slop-test gates + `hallmark audit <target>` | 57–58 gates (Q1) | None — [instagit](https://instagit.com/Nutlope/hallmark/common-tells-of-ai-slop-hallmark/) |
| Slop Eval | fabricioctelles | Apache-2.0 | LLM-run Markdown rubric, 8 axes, 0–100 Slop Index | colour, type, layout, motion etc. | None — [TypingMind](https://www.typingmind.com/skills/fabricioctelles-slop-eval) (search summary) |
| anti-ai-slop | muris11 | not verified | Taxonomy for agents, P0–P6 tiers | UI/UX, typography, layout, motion, copy | None — [GitHub](https://github.com/muris11/anti-ai-slop) (search summary) |

- SlopTotal is an AI *text* detector ("VirusTotal of AI text", 23 engines), not a design detector. A reviewer got 56.9 "Likely AI-generated" on a 2020 human blog post. — [Korben](https://korben.info/en/sloptotal-ai-text-detector-you-can-install-yourself.html)
- I found no repo named "signs-of-ai-design". The closest matches are avoid-ai-design and the Laith0003/ux-skill wiki "How to detect AI slop in your design" plus "Anti AI slop ban list". — [GitHub wiki](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design)
- Builder-provenance detectors (a separate signal from style). aiwebsitedetector.com treats a `.lovable.app` subdomain as definitive, `lovable-uploads` references as very high confidence, and a Lovable meta tag or `gptengineer` reference as medium. It associates Bolt with StackBlitz CDN references and `bolt-generated` strings, and names a v0 generator meta tag as unambiguous. It also returns a "MAYBE" tier. These are vendor claims, not official builder documentation. — [aiwebsitedetector.com Lovable](https://aiwebsitedetector.com/blog/detect-lovable-websites); [aiwebsitedetector.com Bolt](https://aiwebsitedetector.com/builder/bolt); [seojuice vibe-coded tool](https://seojuice.com/tools/vibe-coded/)

### Inferences
- An audit app should run two layers. The first is provenance markers (high-confidence, binary, but trivially removed). The second is a style co-occurrence score (probabilistic). Only the first can justify a statement like "built with Lovable"; the second supports at most "uses unmodified AI/template defaults".
- The IOV benchmark is the best available false-positive control set design. Reusing its approach (score known premium human sites and require them to land near 0) is a cheap calibration step.

### Gaps
- No tool reports precision/recall on a labelled corpus of confirmed-AI vs confirmed-human sites.
- I did not read the IOV paper PDF, the slop-detect CALIBRATION.md, or the Krebs repo, so the weights and thresholds beyond the summaries are unverified.
- Impeccable star counts vary wildly across aggregators (about 15.9K to 89K), so they are unreliable.

## Quantitative analysis: scans and user studies

### Takeaway
Two scans exist. Krebs: 1,590 Show HN pages, 22% heavy (4+ patterns), 32% mild (2–3), 46% clean (0–1), with about 5–10% false positives. IOV Labs: 202 premium human sites, median Tell Score 0 vs 35–59 for AI-default pages. No user study measures whether people can recognise AI-built site *design* or how it affects conversion. The closest evidence is about AI imagery and AI content.

### Cited Findings
- Krebs (published 2026-04-20): Playwright headless browser, in-page DOM/computed-style checks, "Every pattern is a deterministic CSS or DOM check", no screenshots or LLM judgement. Results on 1,590 recent Show HN submissions: High 22% (347), Medium 32% (508), Low 46% (735). Manual QA put false positives at about 5–10%. Stated limits: a single pattern is not proof, the pattern list came from informal designer input, and the analysis was AI-assisted. The intro says about 1,400 submissions while the results say 1,590, a discrepancy in the original. — [Krebs](https://adriankrebs.ch/blog/design-slop/)
- Secondary reports of the Krebs study conflict: "500 sites", "21% had five or more markers", "67% of recent submissions carry detectable AI design fingerprints", "28% used gradients". These are probably earlier drafts or misreadings. Use the primary figures. — [Gigazine](https://www.gigazine.net/gsc_news/en/20260423-design-slop); [aiproductivity.ai](https://aiproductivity.ai/news/ai-design-slop-show-hn-analysis/)
- The HN discussion of the Krebs post reached 333 points and 235 comments. — [developersdigest.tech](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
- IOV Labs: 202 design-led sites rendered in headless Chrome and scored on computed styles gave a median of 0 and 93% grade A. AI-default pages scored 35–59 on the recalibrated detector. Earlier fixtures: ai-default 77 (F), slop-dashboard 54, slop-pricing 47. A Korean extension of 48 sites found Pretendard or another Korean sans as the default on 69%, 14px body text vs 16px globally, and line-height about 1.5 in both. — [PyPI ai-design-tells](https://pypi.org/project/ai-design-tells/)
- Trust (adjacent, not design-specific): a CHI EA '26 paper compared photographic vs AI-generated imagery on four website pairs. After AI use was disclosed, trust penalties were stronger on government and health sites and smaller on entertainment sites. — [ResearchGate, "How AI-generated images affect human preference and trust in websites"](https://www.researchgate.net/publication/403752209_How_AI-generated_images_affect_human_preference_and_trust_in_websites) (abstract via search summary)
- Raptive's consumer research reported that content *perceived* as AI-generated was rated 48% less trustworthy, 57% less authentic, and 60% lower in emotional connection than content believed human-made. This concerns content, not site design. — [search summary citing Raptive](https://www.netinfluencer.com/study-finds-74-percent-of-consumers-want-to-know-where-ai-gets-its-answers/)
- TrustAI (ResearchGate) is a proposal to study trust in AI-developed web apps. No results were found. — [ResearchGate TrustAI](https://www.researchgate.net/publication/414269579_TrustAI_Investigating_User_Trust_Privacy_and_Security_Perceptions_in_AI-_Powered_and_AI-Developed_Web_Applications)

### Inferences
- The Krebs distribution gives a rough population prior: on a population likely heavy with AI-built projects (Show HN, 2026), about 54% hit 2+ patterns. The 5–10% false-positive estimate applies to his 16-pattern set and thresholds, not to other rule sets.
- The two datasets point the same way. Premium human sites score near 0, and AI-heavy populations have a large share scoring high. So a co-occurrence threshold separates the extremes, but the middle "mild" band is ambiguous.

### Gaps
- No study measures human ability to recognise AI-built site design, or its effect on conversion or bounce rate.
- No scan links style scores to confirmed builder provenance (for example, comparing the style scores of `.lovable.app` sites with human sites).
- Per-pattern prevalence (what share uses Inter, purple and so on) is not published by either study, as far as I could see.

## Counter-evidence: these styles on respected human-designed sites

### Takeaway
Inter, purple and the Linear/Stripe-style SaaS aesthetic are standard on top human-designed sites. Inter is used by Figma's UI, GitHub's brand and Linear's app, and Stripe is famously purple. Single-tell flags would mislabel them. The only measured control (IOV Labs) shows these sites score near 0 when the detector checks *unmodified defaults* rather than the raw presence of a font or hue.

### Cited Findings
- Inter's creator showcases Figma's UI and GitHub's brand as Inter users. — [rsms.me/work/inter](https://rsms.me/work/inter/) (search summary)
- A 2022 academic paper calls Inter a go-to for tech companies including Figma, GitHub, Linear and Vercel. A Linear brand guide says Linear's app uses Inter and Inter Display. — [search summary](https://edu-git-search-lachlanjc.vercel.app/2022-10-28_ptf_system_fonts_midterm_paper); [design.hagicode.com Linear](https://design.hagicode.com/designs/linear.app/) (not fetched)
- One UI designer says Linear runs a custom-modified typeface and Stripe pairs a bespoke serif with a clean sans. This is a single opinion source. — [Kosta Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- IOV Labs: "Stripe scores 0 despite heavy purple use". A low score means "free of machine defaults," not "good". — [PyPI ai-design-tells](https://pypi.org/project/ai-design-tells/)
- slop-detect: "Premium sites score Mild too". The score is "a signal, not a verdict". Its "system" axis checks a site's own DESIGN.md tokens to avoid flagging bespoke brands. — [slop-detect.com](https://slop-detect.com/)
- Krebs: a single pattern does not mean a site is AI-generated, which is why he uses count tiers. He calls the flagged sites "uninspired" rather than bad. — [Krebs](https://adriankrebs.ch/blog/design-slop/)
- avoid-ai-design commentary: a tell is "evidence of a default nobody chose, never proof that a model made the page." Its scanner supports ignore comments when a brief calls for a flagged style. — [GitHub funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design); quote via [search summary](https://github.com/funboy322/avoid-ai-design)
- "Inter, a gradient or a card is fine when someone chose it." — [regards.design / codemyspec cluster, search summary](https://www.regards.design/blog/make-website-look-less-vibe-coded)
- Human sites converged on the Linear/Stripe look before AI builders: a Dec 2025 Ask HN asks "Why does every B2B SaaS have to look like Linear/Stripe?". Linear is described as holding the trendsetter seat Stripe held around 2020. — [Ask HN mirror](https://clone2-hacker-news-nuxt.nuxt.dev/item/46179202) (search summary)
- Tailwind's indigo defaults were copied by thousands of human developers and tutorials before LLMs. Human template sites can trigger the same signal. — [DEV, alanwest](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p) (search summary)
- Second-order tells (serif display, cream backgrounds, broadsheet hairlines, mono labels) are mainstream editorial design styles. Anthropic frames them as tells only "on a user's brief", meaning when nobody chose them. — [anthropics/skills SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)

### Inferences
- Calibrate on *exact default values* and *uniformity*, not on presence. Examples: Inter as the only family at default tracking, Tailwind `indigo-500`/`violet-500` hex values unmodified, a raw Tailwind ramp, a single radius on every element, `shadow-lg` everywhere, 24px gap everywhere. Stripe's purple is a custom hue with custom gradients; Linear's Inter is tuned (Inter Display, custom tracking). This matches how IOV gets Stripe and Linear to 0.
- Report a "default-ness" score with the evidence for each tell. Phrase verdicts as "matches AI/template defaults" rather than "AI-made", and never fire on a single tell. Krebs's 4+ threshold (with about 5–10% false positives) is the only published, QA'd threshold.
- Down-weight tells that respected sites share: Inter alone, a purple hue alone, dark mode alone, the centred hero alone. Up-weight tells with no plausible deliberate use: emoji as nav icons, sparkle "AI" icons, Lorem/placeholder copy, invented metrics, low-contrast grey body text in dark mode (also a WCAG failure).

### Gaps
- I did not independently verify which exact fonts Stripe, GitHub (which may now use Mona Sans/Hubot Sans for brand) or Linear serve today. Font claims come from secondary sources.
- No published false-positive rate exists for the second-order (cream/serif) tells on human editorial sites.
