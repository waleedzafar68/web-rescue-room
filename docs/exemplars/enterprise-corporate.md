# Exemplar playbook: Enterprise and corporate (B2B, large companies)

Category id: `enterprise-corporate`. Built 2026-11-16 from plain HTTP fetches (curl, desktop Chrome user agent, no JavaScript execution), the same view the app's fetcher gets. All 10 fetches returned HTTP 200 with server-rendered headline and body text. Quotes were checked verbatim against the fetched HTML (tags stripped, entities decoded, whitespace collapsed).

Use with care: these are giant brands. The coach should copy their *writing discipline* (offer in the headline, numbers with names attached, plain nav labels, one typeface, one accent colour), never their scale ("300,000 employees") or their jargon ("Agentic Enterprise").

## Sites

| Site | Fetched | Why exemplary |
|------|---------|---------------|
| Microsoft, https://www.microsoft.com/en-us/ + https://www.microsoft.com/en-us/microsoft-365/business | Both OK | Short benefit headlines with a one-line "what it is" under each, and a business page that speaks to named small-business personas with a visible per-user price. |
| IBM, https://www.ibm.com/us-en + https://www.ibm.com/about | Both OK | Six of eight product cards end in a measured percentage (one names a customer, Komatsu Australia), and a customer-story strip ties results to named customers (Ferrari, Skechers, Riverty); the About page leads with hard facts. |
| Salesforce, https://www.salesforce.com/ + https://www.salesforce.com/sales/pricing/ | Both OK | Testimonials carry full name, role and company; stats carry a dated source line; pricing shows tier, audience line, price and billing term. |
| Siemens, https://www.siemens.com/global/en.html (redirected to /en-us/) + https://www.siemens.com/en-us/company/about/ | Both OK | Hero names the product, the job and the user base in numbers; customer stories name a place and a measured result. |
| Deloitte, https://www.deloitte.com/us/en.html + https://www.deloitte.com/us/en/about.html | Both OK | Professional-services model: thought-leadership hero with a sample size, four-label top nav, and client-share proof ("nearly 90% of the Fortune 500"). |

Note: on the fetch date Microsoft's homepage was dominated by consumer holiday promotions (Xbox, Surface). The B2B pattern is clearer on its Microsoft 365 business page; both are used.

## Content patterns

1. **Headline names the offer, short.** Homepage H1s measured 4 to 10 words (IBM 4, Salesforce 7, Siemens 10, Deloitte 10; Microsoft 365 business page "Grow your business with Microsoft 365", 6). Two formulas recur: benefit plus product ("Grow your business with Microsoft Teams") and category claim ("Get started with the #1 AI CRM"). Siemens uses a question that names the pain ("What if AI could do an engineer's most tedious work?").
2. **One supporting sentence says what it is, in plain words.** Each H1 or H2 is followed by a 10 to 25 word sentence listing concrete parts or jobs: Teams is "Online meetings, chat, real-time collaboration, and shared cloud storage", in one place.
3. **Numbers are attached to a name.** Six of IBM's eight product cards carry a percentage (35%, 50%, 80%, 70%, 50%, 40%), one names an outside customer (Komatsu Australia), and a separate customer-story strip names Ferrari, Skechers and Riverty with their results (2x, 100%, 10x). Siemens: "more than 600,000 TIA Portal users", "23 stations and 65 track kilometers", and a community income gain of 60%. Deloitte's hero: "800+ leaders in 50+ countries". Unattached adjectives ("world-class", "leading") are rare in headlines.
4. **Stats are sourced.** Salesforce prints a "Source: 2026 Salesforce Success Metrics Global Highlights" line under each stat.
5. **Named, attributed testimonials.** Salesforce quotes carry full name, job title and company (for example a Senior Salesforce Administrator at Good360; a VP at Pandora). Others use case-study headlines instead of quotes ("See how Riverty speeds development...", "University of Wollongong").
6. **Voice: "you/your" leads, "we" is used for proof and history.** you/your vs we/our/us counts on homepages: Microsoft 20 vs 4, IBM 17 vs 0, Salesforce 129 vs 78, Siemens 10 vs 10 (10 vs 13 if contractions such as "We've" and "We're" are counted). Deloitte is the exception (10 vs 32), typical of professional services, where "we" carries the firm's people.
7. **Short sentences.** Median sentence length in paragraph text: 12 to 17 words (Microsoft 13, IBM 16, Salesforce 17, Siemens 12, Deloitte 13). 90th percentile 21 to 32. Roughly plain-English, upper-secondary reading level; jargon is product names, not long words.
8. **CTAs are verb-first and name the next step.** Hero CTAs: "Start for free" + "Watch demo" (Salesforce), "Start free trial" (Siemens), "Build a Streamhouse" + "Learn what Streamhouse is" (IBM), "Shop plans and pricing", "Register now" (Microsoft). Commitment CTA paired with a low-commitment one. Lower down, "Learn more" is still common (Salesforce 57 generic link texts, Siemens 12), so it is not a disqualifier below the fold.
9. **Pricing is explicit where the product is buyable.** Microsoft 365 Business Premium shows $32.00 per user/month, paid yearly, plus "Annual subscription—auto renews." Salesforce: tier name, one-line audience description, per-user monthly price, billing term, and a "Contact us" only on the top tier.
10. **Who-it's-for segmentation.** Microsoft 365 lists real-estate agent, fitness instructor, veterinarian, café owner, freelance designer, food-truck owner, each with the tasks it handles. Salesforce and Deloitte list 12+ industries.
11. **Freshness.** Every homepage carries something dated in the last 12 months: IBM webinars with dates ("18 Nov 2026"), Microsoft Ignite "On 11/17", Siemens "Fourth Quarter Results FY 2026", Deloitte "2026 Deloitte Holiday Retail Survey".
12. **Navigation labels are plain nouns or short phrases.** Deloitte's top nav is four items: Who we are, What we do, Our thinking, Careers. Microsoft's top bar uses product names plus "Deals", "Small Business", "Support". Labels are 1 to 3 words.
13. **About pages lead with facts.** IBM: "300,000+ employees across 170+ countries", "2,500+ businesses in our Partner Plus program". Siemens: "90% of our business enables positive sustainability impact" and founding year 1847. Deloitte: years in business, client share, countries.
14. **Corporate trust furniture.** In the server-rendered HTML, the Microsoft, Salesforce and Deloitte homepages link About, Careers, Privacy, Terms (Salesforce: "Terms of Service") and Contact. IBM's and Siemens' footers are rendered client-side (Siemens uses a footer web component), so those links were not in the fetched HTML. Microsoft's 365 business page also links a Trust Center, Deloitte states its legal entity structure, and Siemens posts quarterly results.
15. **What they avoid:** "Welcome to our website" headlines, unsupported superlatives in the hero, stock "handshake" imagery in the hero (not seen in fetched image names), long paragraphs in the first screen, and contact-us-only pricing on buyable products.

## Design patterns

Observed from fetched HTML and the first stylesheets each page links (up to 5 per site).

1. **One house typeface family.** Microsoft: Segoe UI (Variable Text/Display). IBM: IBM Plex Sans, Serif, Mono. Salesforce: Salesforce Sans and ITC Avant Garde (display). Siemens: SiemensSans (Roman/Bold/Black). Deloitte: Open Sans plus a brand face (Dcom-EDE) and STIX Two Text. Body copy uses one sans family throughout.
2. **One accent colour over a neutral grey ramp.** IBM's most frequent hexes are greys (#c6c6c6, #161616, #f4f4f4, #e0e0e0) plus one blue #0f62fe. Siemens: deep navy #000028 with petrol #007993 and one bright accent #00ffb9. Deloitte: greys plus brand green #86bc25. Salesforce: a blue family (#0176d3, #032d60, #0b5cab) on white. Microsoft's store CSS is more colourful (488 distinct hexes), the outlier.
3. **Small, consistent corner radii.** IBM mostly .25rem (4px) or 0; Siemens 4px, 2px or 0; Salesforce 4 to 16px cards. Flat, square-ish surfaces read as "enterprise".
4. **Real photography for stories, icons for products.** Siemens references 124 .jpg files and 18 `<picture>` elements; Salesforce mixes webp photos with many SVG icons/logos; IBM is light on imagery (15 images, all with alt text).
5. **Card grids with a consistent shape.** Headline (2 to 7 words) + one sentence + one CTA, repeated across products, stories and news (IBM, Siemens, Salesforce). Density is high but each card holds one idea.
6. **Logo walls and stat tiles.** Salesforce has a customer "Logogrid" and big-number stat tiles ("34 % increase in employee productivity" with source).
7. **Alt text is uneven even at this level.** IBM 15/15, Salesforce 149/278, Siemens 34/50, Microsoft 28/42, Deloitte 5/21 images with non-empty alt. Treat alt coverage as hygiene, not as an exemplar pattern.

## Detectable checks

All computable in code from fetched HTML, linked CSS and headers. "Exemplar result" is what the 5 sites scored, to justify thresholds.

| id | Check (code) | Exemplar result | Recommendation template (owner-facing) |
|----|--------------|-----------------|------------------------------------------|
| ent.h1_length | Page has an H1 of 3 to 12 words | 5/5 (4 to 10) | "Your main headline is {n} words. Leading company sites say what they offer in 4 to 10 words. Try: '[what you do] for [who you serve]'." |
| ent.h1_not_generic | H1 is not the brand name alone and does not match /^(welcome\|home\|hello)/i | 5/5 | "Your headline says '{h1}'. Visitors already see your name in the logo. Use the headline to say what you do for them." |
| ent.subline_present | Within 2 text blocks after the H1 there is a sentence of 8 to 30 words | 5/5 | "Under your headline, add one plain sentence listing what you actually provide, like 'Installation, servicing and 24-hour repairs for commercial kitchens.'" |
| ent.hero_number | First 150 words of body text after the H1 contain a digit token (count, %, year, price, '#1') | 5/5 (IBM via product cards) | "Add one real number near the top: years in business, clients served, jobs completed. '1,400 kitchens serviced since 2012' beats 'trusted by many'." |
| ent.quantified_outcomes | Page has 3 or more outcome stats: /\d[\d,.]*\s?(%\|x\b\|\+)/ or 'from X to Y' | 3/5 (IBM 11, Salesforce 11, Siemens via numbers in stories); Deloitte and Microsoft fewer | "Show results in numbers, not adjectives: '30% lower energy bills for our clients', 'quotes in 24 hours'." |
| ent.named_case | At least one link or heading matches /(see\|learn\|discover\|read) how [A-Z]/ or a heading is a proper-noun customer name | 4/5 (IBM, Siemens, Salesforce, Deloitte) | "Name a real client and what changed for them: 'See how Harbor Dental cut no-shows by half'. Ask the client's permission first." |
| ent.testimonial_named | Each quote block is followed within 60 chars by a capitalised two-word name and a role token (CEO, VP, Director, Manager, Administrator, Owner, Founder, Head) or company | Salesforce passes; others use case studies | "Your testimonial has no full name or job title. Add the person's name, role and company. Anonymous praise reads as made up." |
| ent.stat_sourced | If a stat tile or % claim exists, a /source:\|according to\|survey\|\(20\d\d\)/i string appears within the same block | Salesforce passes | "Your figure '{stat}' has no source. Add where it came from and when: 'Source: 2025 customer survey, 212 replies'." |
| ent.cta_specific | First link or button after the H1 starts with a verb and is 2 to 5 words, and is not in {learn more, read more, click here, submit, more} | 5/5 | "Your main button says '{cta}'. Name the next step instead: 'Request a quote', 'Book a site visit', 'Talk to an engineer'." |
| ent.cta_pair | Hero has two CTAs: one commitment (/start\|try\|contact\|get\|book\|request\|shop\|register/i) and one low-commitment (/watch\|see\|learn what\|explore\|how/i) | 3/5 (Salesforce, IBM, Siemens) | "Give two choices up top: one for ready buyers ('Request a quote') and one for researchers ('See our work')." |
| ent.you_vs_we | Count of you/your is at least the count of we/our/us in body text | 4/5 (Deloitte 10 vs 32); Siemens passes only as a 10 vs 10 tie with contractions excluded, so 3/5 if "We've" counts | "Your page says 'we' {we} times and 'you' {you} times. Rewrite a few lines around the customer: 'You get a named engineer' instead of 'We assign engineers'." |
| ent.sentence_length | Median sentence length in `<p>` text is 20 words or fewer | 5/5 (12 to 17) | "Your sentences average {n} words. Leading company sites keep them around 12 to 17. Split long sentences at 'and' or 'which'." |
| ent.nav_labels | Top-level nav (first `<nav>` or header `<ul>`, direct links) has 4 to 9 items, each 1 to 3 words | Deloitte 4, Microsoft 9 (approximate: nav partly client-rendered on IBM) | "Your menu has {n} items. Keep 4 to 7 plain labels, like 'Services', 'Industries', 'About', 'Careers', 'Contact'." |
| ent.meta_description | Meta description exists, 110 to 160 characters, and contains a verb | 5/5 (127 to 157 chars) | "Your search-result description is {state}. Write 1 to 2 sentences (about 150 characters) that say what you do and for whom." |
| ent.title_descriptive | `<title>` contains the brand plus 2 or more other words | 3/5 (Microsoft, Salesforce, Deloitte; IBM is 'IBM', Siemens is 'Siemens home \| Siemens') | "Your browser-tab title is just '{title}'. Add what you do: '{brand} \| Commercial HVAC installation in Leeds'." |
| ent.fact_consistency | Extract /(\d+)\+? years/ from meta description and body; flag if the numbers differ | Deloitte about page fails (meta says 175, body says 180) | "Your page says {a} years in one place and {b} in another. Pick one number and use it everywhere. Mismatched facts make buyers doubt the rest." |
| ent.freshness | Body text contains a year equal to the current or previous year, or a date within the last 12 months | 5/5 | "Nothing on your homepage is dated this year. Add a recent project, news item or event so visitors know you are active." |
| ent.segments_named | Page names 3 or more industries or customer types (list items or links under a heading matching /industr\|who we serve\|for /i) | 3/5 (Microsoft 365 page, Salesforce, Deloitte) | "Say who you work with: list 3 to 6 customer types or industries, each with one line on what you do for them." |
| ent.pricing_signal | If the business sells a standard product, a link matching /pricing\|plans/ exists, and prices match /[$£€]\s?\d+[^.]{0,25}(per\|\/)\s?(user\|month\|year\|project)/i | Microsoft and Salesforce pass; IBM, Siemens, Deloitte are quote-led (not applicable) | "If you have standard packages, show a starting price with the unit ('from $450 per month'). If every job is custom, say 'Free quote within 24 hours'." |
| ent.trust_links | Footer has links matching About, Contact, Privacy and Terms | 3/5 in plain-fetch HTML (Microsoft, Salesforce, Deloitte); IBM and Siemens footers are client-rendered, so mark the check "not evaluable" rather than failed when no footer links are in the HTML | "Add footer links to About, Contact, Privacy and Terms. Larger buyers check these before they call." |
| ent.font_families | Non-icon font-family names in linked CSS resolve to 2 or fewer families | 5/5 one primary family (Plex counts as one family) | "Your site uses {n} different fonts. Pick one for text and at most one for headings." |
| ent.accent_restraint | Of saturated hex colours (HSL saturation > 40%) in CSS, the top 10 by frequency fall into 3 or fewer hue buckets of 30 degrees | IBM, Siemens, Deloitte, Salesforce pass; Microsoft store CSS does not | "Your site uses {n} strong colours. Keep one brand colour for buttons and links, and use greys for the rest." |
| ent.img_alt | 90% or more of `<img>` with a non-empty src have non-empty alt (decorative ones with alt="" excluded) | Only IBM passes (hygiene check, not exemplar pattern) | "{missing} of your images have no description. Add short alt text so screen readers and search engines understand them." |

Thresholds for `ent.sentence_length` and `ent.you_vs_we` are approximate: they come from 5 homepages and simple regex tokenising.

## Anti-patterns

Common on weak company sites in this category (stated as patterns to detect; not measured on a sample of weak sites in this pass):

1. Headline is a slogan with no offer ("Excellence in every solution", "Driving the future together").
2. "Welcome to [Company]" or the brand name as the H1.
3. Adjectives instead of numbers: "world-class", "leading", "innovative", "cutting-edge", "best-in-class", "one-stop shop", with no figure nearby.
4. "We / our" in nearly every sentence; the customer never appears.
5. "Solutions" used as a nav label and as a headline without saying solutions to what.
6. Testimonials signed "John D." or "A satisfied client", or with no role or company.
7. Stats with no source or date ("98% satisfaction").
8. "Contact us for pricing" on a product that has standard packages.
9. Only "Learn more" or "Click here" buttons in the hero.
10. Stock photos of handshakes, skylines and people pointing at screens, in place of real staff, sites or work.
11. Stale news section (latest item two or more years old), copyright year out of date.
12. Mismatched facts across pages (years in business, number of staff, office count). Even Deloitte's about page has this (175 vs 180 years).
13. Too many fonts and colours: 3+ typefaces, rainbow buttons, mixed corner radii.
14. Nav with 10+ top-level items or internal jargon labels (department names, acronyms).
15. Missing About, Privacy or Terms links; no physical address or company registration where expected.

## Evidence quotes

Each quote is copied exactly from the fetched page (25 words or fewer, 4 or fewer per site).

**Microsoft**
- "Grow your business with Microsoft Teams" (https://www.microsoft.com/en-us/) — benefit + product headline.
- "Online meetings, chat, real-time collaboration, and shared cloud storage—all in one place." (https://www.microsoft.com/en-us/) — one-line what-it-is.
- "Save up to $1,200 on an eligible Surface Pro or Surface Laptop" (https://www.microsoft.com/en-us/) — specific number in a promo.
- "Discover how Microsoft 365 helps real estate professionals manage property listings, communicate with clients, and streamline contracts" (https://www.microsoft.com/en-us/microsoft-365/business) — persona segmentation with concrete tasks.

**IBM**
- "Your business, always current" (https://www.ibm.com/us-en) — 4-word H1.
- "Bring applications, data and workflows together so work moves faster, like Komatsu Australia did by cutting file integration time by 80%" (https://www.ibm.com/us-en) — outcome tied to a named customer.
- "10x faster infrastructure deployment: from days to hours" (https://www.ibm.com/us-en) — before/after metric.
- "IBM brings together software, consulting and infrastructure to help clients solve the business challenges that matter most." (https://www.ibm.com/about) — plain what-we-do statement.

**Salesforce**
- "Get started with the #1 AI CRM" (https://www.salesforce.com/) — category claim H1.
- "It was so fast and easy to ground our agents in the right data and test as we went." (https://www.salesforce.com/) — testimonial body.
- "Senior Salesforce Administrator, Good360" (https://www.salesforce.com/) — role and company attribution under that testimonial.
- "Source: 2026 Salesforce Success Metrics Global Highlights" (https://www.salesforce.com/) — dated source under a stat.

**Siemens**
- "What if AI could do an engineer’s most tedious work?" (https://www.siemens.com/en-us/) — pain-naming question H1.
- "Now available for more than 600,000 TIA Portal users." (https://www.siemens.com/en-us/) — user-base number in the hero.
- "upgrading 23 stations and 65 track kilometers across Brooklyn and Queens." (https://www.siemens.com/en-us/) — numbers plus places in a news item.
- "From a workshop in a back courtyard in Berlin to a global corporation" (https://www.siemens.com/en-us/company/about/) — concrete origin story.

**Deloitte**
- "Board governance of human capital in the age of AI" (https://www.deloitte.com/us/en.html) — thought-leadership H1.
- "Insights from 800+ leaders in 50+ countries on governing technology and human capital together" (https://www.deloitte.com/us/en.html) — sample size as credibility.
- "Connecting the dots. That’s how progress happens." (https://www.deloitte.com/us/en.html) — brand line, kept to two short sentences.
- "including nearly 90% of the Fortune 500" (https://www.deloitte.com/us/en/about.html) — client-share proof.

## Not verified

- Visual layout, above-the-fold boundaries and photo-versus-illustration judgements come from HTML and CSS only; no screenshots were taken. The "first screen" in checks is approximated as the first 150 words after the H1.
- Navigation counts are approximate: IBM's header navigation is not in the server-rendered HTML, and Microsoft's top bar was read from link order.
- Only the first 5 linked stylesheets per site were analysed; colour and font counts may miss styles loaded later or by JavaScript.
- Deloitte's about-page stat numbers (countries, Fortune Global 500 share, volunteer hours) are filled client-side; only their labels were in the HTML, so the numbers were not read.
- Reading level was judged from sentence-length medians, not a formal Flesch-Kincaid score.
- Anti-patterns are drawn from category knowledge, not from fetching a sample of weak enterprise sites.
- Content was fetched with a US English user agent on 2026-11-16; regional homepages (Siemens global redirected to /en-us/) and seasonal promotions will differ.

## Verification

Independent re-check on 2026-11-16. All 10 URLs were re-fetched with curl (desktop Chrome user agent, no JavaScript) and every returned HTTP 200 (Salesforce appends `?bc=OTH`; Siemens global redirects to /en-us/). Quotes were matched against visible text, with tags, scripts and styles stripped and case, whitespace and punctuation normalised.

Quotes: 20 checked, 20 confirmed verbatim in visible page text. None removed.

Claims confirmed against the fetched HTML: every H1 and its word count (IBM 4, Salesforce 7, Siemens 10, Deloitte 10, Microsoft 365 page 6), titles, meta-description lengths (127 to 157 chars), image alt counts (all five match exactly), Microsoft 365 Business Premium "$32.00 user/month, paid yearly" plus "Annual subscription—auto renews.", the six Microsoft 365 personas, the Pandora VP and Good360 testimonial attributions, Salesforce "34 % increase in employee productivity" with its source line, Logogrid, all hero CTAs listed in content pattern 8, the freshness items (IBM 18 Nov 2026, Ignite 11/17, Siemens Fourth Quarter Results FY 2026, Deloitte 2026 Holiday Retail Survey), the Siemens 60% community-income figure and 600,000 users, Deloitte's four nav labels, Microsoft's 9 top-bar items, IBM's About facts (300,000+, 170+, 2,500+ Partner Plus), Siemens' About facts (90%, 1847), Deloitte's About mismatch (meta 175 years, body 180 years), and the font families and accent hexes in design patterns 1 and 2 (in the first 5 linked stylesheets plus inline CSS).

Corrected:
- IBM product cards. The claim was "eight product cards each carry a percentage and three name the customer" and "every product card ends in a measured outcome tied to a named customer (Komatsu, Riverty, Skechers)". The page shows 6 of 8 cards with a percentage (watsonx Orchestrate and Lightwell have none). Only one card names an outside customer (Komatsu Australia). Riverty, Skechers and Ferrari are in a separate customer-story strip. The Sites table and content pattern 3 were rewritten.
- Footer trust links. The claim was that footers on all five sites carry About, Careers, Privacy, Terms and Contact, and `ent.trust_links` was scored 5/5. In the server HTML only Microsoft, Salesforce and Deloitte have them. IBM's and Siemens' footers are client-rendered, so the app's fetcher would not see them. Content pattern 14 and the exemplar result for `ent.trust_links` were corrected, with a "not evaluable" note. The Microsoft Trust Center link is on the Microsoft 365 business page, not the homepage.
- `ent.you_vs_we`. Re-counting gave Microsoft 23 vs 4, Salesforce about 131 vs 84 and Deloitte 10 vs 34, all close to the stated figures. Siemens' 10 vs 10 tie holds only when contractions are excluded. Counting "We've" and "We're" makes it 10 vs 13, so Siemens fails and the score becomes 3/5. A caveat was added to content pattern 6 and to the check row.

Minor differences left as stated (tokenisation only, conclusions unchanged): Siemens .jpg references (132 found vs 124 stated), generic link texts (Salesforce 63 and Siemens 10 found vs 57 and 12 stated). Salesforce CSS also declares Inter in a few rules. That does not contradict "one sans family for body copy", but it is not fully single-family.

Not re-checked: median and 90th-percentile sentence lengths, corner radii, the `ent.cta_pair` and `ent.subline_present` scores, and the 12+ industry counts for Salesforce and Deloitte.
