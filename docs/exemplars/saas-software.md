# Exemplar playbook: SaaS and software products

Category id: `saas-software`
Fetched: 2026-11-16 with plain `curl` (desktop Chrome user agent, `Accept-Language: en-US`, no JS). This matches what the Web Rescue Room fetcher sees: server-rendered HTML only.
Consumer: the benchmark coach agent. It gets the detectable checks as code-computed pass/fail facts and uses the evidence quotes as "this is how the best do it" examples.

## Sites

| # | Site | Pages fetched (HTTP 200, all succeeded) | Why exemplary |
|---|------|------------------------------------------|---------------|
| 1 | Stripe | https://stripe.com/ , https://stripe.com/pricing | The plainest SaaS copy around: it says what it does in six words, backs it with dated numbers, and prints the exact fee on the pricing page. |
| 2 | Linear | https://linear.app/ , https://linear.app/pricing | Shows the product instead of describing it. The hero is real product UI rendered in HTML. Its testimonials carry a name, role and company. Pricing is fully public. |
| 3 | Notion | https://www.notion.com/ , https://www.notion.com/pricing | A short homepage (about 400 to 440 words, depending on extraction): a three-verb subhead, named quotes, and a strip of five usage stats. Each plan is matched to a type of customer. |
| 4 | Slack | https://slack.com/ , https://slack.com/pricing | Every ROI and usage stat has a numbered footnote to its source. Accessibility basics (skip link, pause-animation control) are on the page. |
| 5 | Calendly | https://calendly.com/ , https://calendly.com/pricing | The closest match to a small-business owner. Each customer card pairs an outcome metric with a quote, a real photo and the person's name and business. The CTA is softened with "No credit card required". |

Swapped out: Figma and Vercel were fetched (both 200) but not used. Vercel's H1 is two abstract words ("Agentic Infrastructure"). Figma's homepage text is mostly nav and template links. Neither is a good model for a small software business.

## Content patterns

1. **H1 of 6 to 8 words that names the job, not the company.** Stripe 6, Calendly 6, Notion 6, Linear 8, Slack 8. None uses the brand name in the H1. Where the H1 is evocative (Notion: "Think together"), the subhead names the concrete jobs right away.
2. **Subhead lists jobs as plain verbs.** Notion: "Capture context, find answers, and automate tasks". Stripe: "Accept payments, handle business banking ... implement custom revenue models". Calendly: "scheduling ... recaps and follow-ups". It is one sentence of 10 to 23 words.
3. **Written to "you".** In the homepage text, you/your outnumbers we/our/us: Stripe 43:13, Slack 42:13, Calendly 57:11, Linear 14:9. Notion is the exception (5:11), and most of its "us" comes from customer quotes.
4. **Numbers carry the proof, with context.** A stat is followed by what it measures and often when: "$1.9T in payments volume processed in 2025". Notion runs five stats in a strip. Slack footnotes each stat to its source. Linear's homepage has one plain-number claim ("Linear powers over 50,000 product teams") and repeats it on its pricing page as "more than 50,000 companies".
5. **Named testimonials only.** Every quote on Linear, Notion and Calendly carries a full name plus role plus company. Calendly also leads each quote with a result headline ("100% attendance rate", "75 hours saved monthly").
6. **Two-lane CTAs.** A self-serve verb CTA plus a sales lane: "Get started" + "Contact sales" (Stripe, Linear), "Get Notion free" + "Request a demo", "Get started" + "Find your plan" (Slack), "Get started for free" + "Talk to sales" (Calendly). Secondary links use specific verbs ("Read the story", "View all integrations") rather than a bare "Click here".
7. **Risk removed at the button.** "No credit card required" (Calendly), "Free for everyone" (Linear), "$0 USD free forever" (Slack), "No setup fees, monthly fees, or hidden fees" (Stripe).
8. **Pricing is a top-level nav item and the pricing page shows real prices.** All five have "Pricing" in the top nav. Every pricing page states amounts with units: "$10 per user/month", "$10 /seat/mo", "2.9% + 30¢ per successful transaction". Notion gives each plan a one-line audience ("For small teams and professionals to work together."); Linear and Slack use a short positioning line per plan instead ("Free for everyone", "A simpler way to chat and collaborate").
9. **Plain nav nouns.** Product, Solutions, Resources, Customers, Pricing, Docs. The visible top level has 4 to 7 items. Detail lives in dropdowns, each labelled with a 2 to 5 word benefit (Slack: "Lists Manage projects in Slack").
10. **Features described by outcome.** Calendly: "Reduce no-shows with personalized email and text reminders". Section heads are verbs (Calendly: Book, Prep, Capture, Follow up; Notion: Capture, Find, Automate).
11. **What they avoid.** Buzzwords are near zero, at most about 1.5 per 1,000 words (Stripe "seamless" ×2, Slack "unlock" ×2 and "innovative" ×1, Linear "world-class" ×2, Notion and Calendly 0 or 1). None opens with "Welcome to". None writes "solutions" in a headline. None makes a stat claim without a figure.

## Design patterns

Observed from the fetched HTML only. External CSS and the rendered screenshot were not inspected.

1. **One type family, often custom or variable.** Linear self-hosts `InterVariable.woff2`. Notion self-hosts `NotionInter` in three weights. Stripe preloads two hashed woff2 files. None loads a grab-bag of families.
2. **Real product over illustration.** Linear renders live-looking issue data as HTML in the hero (issue IDs, statuses, a Slack thread). Slack embeds 28 `<video>` product demos. Calendly walks through a booking flow ("Client pays $150 deposit upfront"). Notion uses video plus `<picture>`.
3. **Real photography where people appear.** Stripe's hero photos are real places with sentence-length alts ("Exterior view of a clothing boutique..."). Calendly's customer cards use real customer photos with descriptive alts ("Pua Pakele of RBL Media sitting outdoors on the grass with her dog").
4. **Alt discipline.** All five have an `alt` attribute on 100% of `<img>` tags. Decorative images use `alt=""`, and meaningful ones get descriptive text. Logo walls are labelled ("GM Logo", "OpenAI Logo").
5. **Colour restraint.** Linear's inline palette sits on near-black `#08090a` with greys `#e2e4e7` / `#9c9da1` plus a few accents. Inline hex counts are low elsewhere (Notion 5, Slack 1), though most colour lives in external CSS that was not fetched.
6. **Repeating section rhythm.** Each section is an H2, one sentence, then a specific link. The pattern repeats down the page, so density stays even and scanning is easy.
7. **Accessibility affordances.** Linear and Slack have skip links. Slack has a "Pause animation" control for its motion. Linear ships `prefers-color-scheme` and `data-theme="dark"` hooks.
8. **A single H1 on the homepage.** Linear, Notion, Slack and Calendly have exactly one. Stripe has two identical copies, a responsive duplicate. (Stripe's pricing page has 155 `<h1>` tags, so this check should run on the homepage only.)

## Detectable checks

All of these are computable from fetched HTML. "Exemplar result" shows how the 5 sites scored, to justify each threshold.

| id | Check (code) | Exemplar result | Recommendation template (owner-facing) |
|----|--------------|-----------------|------------------------------------------|
| saas.h1_length | Homepage has 1 H1 (identical duplicates allowed) of 4 to 12 words. Measure the headline text, not the raw `<h1>` textContent: Stripe's `<h1>` wraps the headline in `<em>` and the subhead in a `<span>` (about 25 words raw), and Linear's `<h1>` holds three copies of the same line (mobile, desktop, visually-hidden). Use the first child / visually-hidden copy and collapse repeats | 5/5 (6 to 8 words) after that normalisation; 3/5 on naive textContent | "Your main headline is {n} words. The best software sites say what they do in 6 to 8 words. Try: '[what your product does] for [who it's for]'." |
| saas.h1_not_brand_only | H1 is not just the brand name or a greeting ("Welcome to") | 5/5 | "Your headline says '{h1}'. Visitors already see your logo. Use the headline to say what the product does for them." |
| saas.subhead_verbs | Within 2 text blocks after the H1 there is a sentence of 25 words or fewer that contains 2 or more action verbs (Stripe's subhead sits inside its `<h1>`, so also look inside the H1 element) | 3/5 strict (Stripe, Notion, Slack); Linear ("planning and building") and Calendly ("get the busywork done") pass only if gerunds or a single verb phrase count (approximate) | "Under your headline, add one sentence that lists the 2 or 3 jobs your product does, as verbs: 'Book clients, take deposits and send reminders.'" |
| saas.primary_cta_verb | First button or link after the H1 starts with an action verb (Get, Start, Try, Sign up, Book, Create) and has 5 words or fewer; it is not "Learn more", "Submit" or "Click here" | 5/5 | "Your main button says '{cta}'. Leading sites use a verb that names the next step, like 'Start free' or 'Get started'." |
| saas.sales_lane | A second CTA matches /contact sales\|talk to sales\|request a demo\|book a demo\|find your plan/i | 5/5 | "Offer a second path for bigger buyers next to your main button, such as 'Book a demo' or 'Talk to us'." |
| saas.risk_reducer | Within the hero or pricing text, match /no credit card\|free forever\|free for everyone\|\$0\|cancel anytime\|no setup fees\|free trial/i | 5/5 (homepage or pricing) | "Remove the fear of signing up: put 'Free plan' or 'No credit card required' right next to your sign-up button." |
| saas.pricing_in_nav | A nav or header link whose text is "Pricing" or whose href matches /pricing\|plans/ | 5/5 | "Put 'Pricing' in your top menu. Every leading software site does, and buyers look for it first." |
| saas.prices_shown | The pricing page (or homepage) contains a currency amount followed by a unit: /[$£€]\s?\d+[^.]{0,20}(per\|\/)\s?(user\|seat\|member\|month\|mo\|transaction)/i | 5/5 | "Show real prices with the unit (for example '$12 per user/month'). 'Contact us for pricing' alone makes small buyers leave." |
| saas.plan_audience | Each plan card has a sentence starting with "For " | 1/5 (Notion only). Linear ("Free for everyone") and Slack ("A simpler way to chat and collaborate") have per-plan lines that do not start with "For "; Stripe and Calendly not seen. Advisory only | "Under each plan name, add one line saying who it is for: 'For solo owners', 'For teams of 5 to 50'." |
| saas.numeric_proof | Homepage has 3 or more stat tokens (/\d[\d,.]*\s?(%\|\+\|[KMBT]\b)/ or a currency amount) | 4/5 (Linear 0 regex hits on homepage; its "over 50,000 product teams" has no %, + or K/M suffix so the regex misses it) | "Add 2 or 3 numbers that prove it works: customers served, hours saved, uptime. '1,200 salons use us' beats 'trusted by many'." |
| saas.stat_context | Each stat token is followed by 3 or more words before punctuation, ideally with a year or footnote marker | Stripe, Slack, Notion pass | "Your number '{stat}' stands alone. Say what it measures and when: '$2M processed for customers in 2025'." |
| saas.testimonial_named | Each quote block (blockquote, figure, or a curly-quote span) is followed within 40 chars by a capitalised two-word name and a role token (Founder, CEO, Head, Director, Manager, Owner, Engineer) | Linear, Notion, Calendly pass; Stripe and Slack use case-study headlines instead | "Your testimonial from '{attribution}' has no full name or role. Add the person's name, job and company. Anonymous praise reads as made up." |
| saas.testimonial_metric | A testimonial or case-study heading contains a number | Stripe, Calendly pass | "Lead each customer story with the result in numbers: '80% fewer booking emails', then the quote." |
| saas.logo_wall | 4 or more `<img>` alts match /logo/i, or a heading matches /trusted by\|run on\|powering/i | 5/5 | "Show logos of real customers (with their permission) under a line like 'Trusted by 300 local businesses'." |
| saas.you_over_we | Excluding testimonial text, count(you, your) ≥ count(we, our, us) | 4/5 (Notion fails only because of quotes) | "Your page says 'we/our' {we} times and 'you/your' {you} times. Rewrite around the customer: 'You get paid faster', not 'We provide payment solutions'." |
| saas.buzzword_density | Hits from the shared buzzword list (seamless, cutting-edge, revolutionize, leverage, empower, game-changing, best-in-class, world-class, next-generation, synergy, state-of-the-art, one-stop) ≤ 2 per 1,000 words | 5/5 (max about 1.5) | "Words like '{words}' appear {n} times. Top sites almost never use them. Replace each with a concrete fact about what the product does." (Reuse the AI slop detector's list.) |
| saas.hero_sentence_length | Mean sentence length in the H1 + subhead ≤ 20 words | 5/5 | "Your opening sentences average {n} words. Keep them under 20 so they can be read at a glance." |
| saas.nav_top_level | 7 or fewer direct top-level links in the primary nav (direct children of the first nav `ul`; approximate) | 5/5 (4 to 7) | "Your top menu has {n} items. Leading sites keep 4 to 7: Product, Solutions, Pricing, Customers, Resources." |
| saas.nav_plain_labels | Top-level nav labels match a plain vocabulary (Product, Features, Solutions, Pricing, Customers, Resources, Docs, About, Contact, Blog) at 60% or more | 5/5 | "Menu labels like '{label}' make people guess. Use plain words visitors expect, such as 'Pricing' or 'Customers'." |
| saas.product_visual | Within the hero region: `<video>`, `<picture>`, or an `<img>` whose alt matches /ui\|dashboard\|screen\|app\|interface/i, or 20 or more short text nodes of product UI | 5/5 | "Show your actual product near the top, as a screenshot or short clip of a real screen. Generic stock images don't show buyers what they get." |
| saas.alt_coverage | 100% of `<img>` have an `alt` attribute (empty is fine for decoration) | 5/5 | "{n} images have no alt text. Add a short description (or leave it empty for decorative images) so screen readers and Google understand them." |
| saas.font_families | 2 or fewer distinct webfont families (from @font-face, woff2 filenames and Google Fonts links) | 5/5 seen | "Your site loads {n} font families. Leading sites use one (two at most), which looks calmer and loads faster." |
| saas.skip_link | An anchor matching /skip to (main )?content/i | 2/5 (Linear, Slack) (advisory only) | "Add a 'Skip to content' link for keyboard users. It is a one-line fix." |
| saas.meta_description | Meta description of 100 to 170 characters that contains an action verb | 3/5 (Linear 64 chars; Slack 171 chars after stripping two zero-width non-joiners, 173 raw). Strip U+200C before measuring | "Your Google snippet is {n} characters. Write about 150 characters saying what you do and for whom." |

## Anti-patterns

These are common on weak SaaS sites. They are taken from general practice; this run did not fetch a sample of weak sites.

- **Abstract or brand-only H1:** "Empowering businesses with innovative solutions", "Welcome to Acme", or a two-word slogan with no subhead (even Vercel's "Agentic Infrastructure" leans this way).
- **"Learn more" or "Submit" as the main CTA,** or five competing buttons in the hero.
- **No public pricing:** "Contact us for a quote" is the only option, and no free plan or trial is mentioned.
- **Anonymous testimonials** ("— John D.", "Happy customer"), or quotes with no company.
- **Bare stats** ("10x faster", "99% satisfaction") with no unit, period or source.
- **We-centric copy:** "We are a leading provider of...", "Our mission is...".
- **Feature lists of nouns with no outcome** ("Dashboards. Reports. Integrations.").
- **Stock photos of handshakes or people pointing at laptops** instead of the product.
- **Jargon and acronyms** a small buyer won't know, with no explanation.
- **Crowded top nav** (9 or more items), or clever labels ("Platform", "Why Us?", "Explore").
- **Several typefaces,** gradients everywhere, and hero carousels that auto-rotate with no pause control.

## Evidence quotes

Each quote is copied exactly from the fetched page text: 25 words or fewer, at most 4 per site.

**Stripe**
- "Financial infrastructure to grow your revenue." (https://stripe.com/) [H1, 6 words]
- "$1.9T in payments volume processed in 2025" (https://stripe.com/) [stat with context and year]
- "No setup fees, monthly fees, or hidden fees." (https://stripe.com/pricing) [risk reducer]
- "2.9% + 30¢ per successful transaction for domestic cards" (https://stripe.com/pricing) [exact price with unit; source has a non-breaking space before "cards", so normalise whitespace before matching]

**Linear**
- "The product development system for teams and agents" (https://linear.app/) [H1, 8 words]
- "Purpose-built for planning and building products. Designed for the AI era." (https://linear.app/) [subhead]
- "Our speed is intense and Linear helps us be action biased." (https://linear.app/) [attributed on page to Nik Koblov, Head of Engineering, Ramp]
- "Trusted by more than 50,000 companies" (https://linear.app/pricing) [proof on pricing page]

**Notion**
- "Where teams and agents Think together." (https://www.notion.com/) [H1; capital T as in source]
- "Capture context, find answers, and automate tasks with AI built for your team." (https://www.notion.com/) [three-verb subhead]
- "100M users in over 50 countries" (https://www.notion.com/) [stat strip]
- "For small teams and professionals to work together." (https://www.notion.com/pricing) [plan audience line, Plus plan]

**Slack**
- "All your people and AI agents working together" (https://slack.com/) [H1, 8 words]
- "Slack connects your team. Slackbot multiplies what they can do." (https://slack.com/) [subhead, two short sentences]
- "Slack is a leader in over 290 G2 market reports." (https://slack.com/) [third-party proof, footnoted]
- "Or start with the basics for free, and upgrade at any time." (https://slack.com/pricing) [risk reducer]

**Calendly**
- "All the work around meetings, handled." (https://calendly.com/) [H1, 6 words]
- "No credit card required" (https://calendly.com/) [microcopy under the sign-up buttons]
- "Adding a booking fee didn’t just reduce no-shows — it changed the tone of my consultations." (https://calendly.com/) [under the heading "100% attendance rate", attributed to Elizabeth Saunders, Founder at Real Life E]
- "Reduce no-shows with personalized email and text reminders, and let invitees reschedule when needed without the back-and-forth." (https://calendly.com/) [outcome-first feature line]

## Not verified

- **Rendered appearance.** No screenshot or computed CSS was taken. Above-the-fold placement is inferred from DOM order, and colour, spacing and type size are unverified. Most colour lives in external stylesheets that were not fetched.
- **Font family names.** Stripe's woff2 files are hashed, so the family is not identified. Slack and Calendly fonts were not found in the HTML.
- **Top-level nav counts** were read from the extracted link order, not from a strict DOM parse of the first nav list.
- **Reading level** was not scored with a formula. Only word and sentence counts for the H1 and subhead were measured.
- **Accuracy of the sites' claims.** The stats ($1.9T, 100M users, 312% ROI and so on) are the sites' own claims and were not checked.
- **Anti-patterns.** No weak SaaS sites were fetched, so the list reflects common practice rather than measured examples.
- **Response variation.** Pages may differ by region, A/B test or logged-in state. Copy reflects the en-US response on 2026-11-16 and will drift, so re-fetch before shipping the static data.

## Verification

Re-fetched all 10 pages on 2026-11-16 with plain curl (desktop Chrome UA, en-US, no JS); every page returned HTTP 200. Quotes were matched against tag-stripped page text after lowercasing and normalising whitespace, curly quotes and dashes.

**Quotes: 20 checked, 20 confirmed verbatim, 0 removed.** Attributions also confirmed in page text: Nik Koblov "Head of Engineering, Ramp" (Linear), Elizabeth Saunders "Founder at Real Life E" under "100% attendance rate" (Calendly), and "No credit card required" directly after the Calendly sign-up buttons.

**Claims confirmed:** single `<h1>` on Linear, Notion, Slack, Calendly; two identical `<h1>` on Stripe; 155 `<h1>` on Stripe pricing; `alt` on 100% of `<img>` on all five homepages; Slack has 28 `<video>` tags, a "Skip to main content" link and "Pause animation" controls; Linear has "Skip to content"; Linear self-hosts InterVariable.woff2; Notion self-hosts NotionInter Regular/Medium/Bold; Stripe preloads two hashed woff2 files; buzzwords Stripe "seamless" x2, Linear "world-class" x2, Slack "unlock" x2 + "innovative" x1, Notion and Calendly 0; CTAs "Get started"/"Contact sales" (Stripe, Linear), "Get Notion free"/"Request a demo", "Find your plan" (Slack), "Get started for free"/"Talk to sales" (Calendly), "Read the story" (Stripe), "View all integrations" (Calendly); "Free for everyone" and "$10 per user/month" (Linear pricing), "$0 USD free forever" (Slack pricing), "$10 /seat/mo" (Calendly pricing), "Lists Manage projects in Slack", "Client pays $150 deposit upfront", "75 hours saved monthly", Slack's 312% ROI stat, the Pua Pakele and Stripe boutique alts, and the "GM Logo"/"OpenAI Logo" alts (Slack). All five homepages link to a pricing URL.

**Corrected:**
- Pattern 4 said Linear's homepage has no stats. It has "Linear powers over 50,000 product teams". Reworded; numeric_proof note now says the regex misses it.
- Pattern 8 said each plan gets a "For ..." audience line. Only Notion does; reworded to say so.
- saas.plan_audience claimed 3/5 but cited Linear and Slack lines that do not start with "For ". Corrected to 1/5 (Notion only).
- saas.meta_description claimed 4/5. Slack's meta is 171 characters even after stripping zero-width joiners, so it fails the 170 cap: 3/5. Linear's is 64 characters, not 66.
- saas.h1_length claimed 5/5 but naive `<h1>` textContent fails Stripe (subhead nested inside the `<h1>`) and Linear (three copies of the line in one `<h1>`). Added the normalisation the check needs.
- saas.subhead_verbs claimed 5/5. Linear's subhead has only gerunds/participles and Calendly's has one verb phrase ("get the busywork done"), so 3/5 strict.
- Notion homepage word count: 404 by my extraction versus the stated ~440; widened to a range.

**Minor differences left as is (method-dependent, conclusion unchanged):** you:we counts came out Stripe 51:16 (stated 43:13), Linear 14:9, Notion 5:11, Slack 42:13, Calendly 57:11, so the ratio claims hold. Slack has 2 distinct inline six-digit hex colours by my count (stated 1). Linear's first testimonial render shows "Nik Koblov Ramp" without a role; the role appears in the second copy, so testimonial_named should dedupe repeated quotes before scoring.

**Not checked:** design pattern 6 (section rhythm), the Calendly/Notion verb section heads in pattern 10, Slack's per-stat footnote numbering beyond the one superscript seen, and the stat_context / testimonial_metric / logo_wall / nav counts per site.
