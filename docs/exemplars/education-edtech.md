# Exemplar playbook: Education and edtech

Category id: `education-edtech`. Covers universities, schools, tutoring and learning platforms.
Fetched 2026-11-16 with plain `curl` (desktop Chrome user agent, no JavaScript), the same view the Web Rescue Room fetcher gets.

Two sub-types behave differently and checks below say which they apply to:
- **platform**: learning apps, course marketplaces, tutoring businesses, language and coding schools. They sell a product to an individual.
- **institution**: universities, colleges, K-12 schools. They recruit applicants and serve many audiences.

## Sites

| # | Site | Sub-type | Pages fetched (all HTTP 200) | Why exemplary |
|---|------|----------|------------------------------|---------------|
| 1 | Duolingo | platform | https://www.duolingo.com/ (JS shell, 10 chars of text), https://www.duolingo.com/nojs/splash (full text) | Most-used language app; the whole offer fits in a seven-word headline plus one hard proof number. |
| 2 | Coursera | platform | https://www.coursera.org/, https://www.coursera.org/courseraplus | Largest course marketplace; shows price, trial terms, partner names and an outcome stat on the first two screens. |
| 3 | Brilliant | platform | https://brilliant.org/ | Swapped in for Khan Academy (blocked, see Not verified). Plain-language tutoring pitch with accreditation, review count and role-tagged testimonials up top. |
| 4 | MIT | institution | https://www.mit.edu/, https://mitadmissions.org/ | Homepage leads with dated, specific research stories; admissions site leads with deadlines and student-written blogs. |
| 5 | Stanford | institution | https://www.stanford.edu/, https://www.stanford.edu/admission/ (redirects to /admissions-aid) | States cost of attendance in hard numbers on the homepage and uses audience-labelled navigation. |

Also fetched for context, not used as exemplars: edx.org, codecademy.com, harvard.edu, khanmigo.ai, blog.khanacademy.org (all 200); ox.ac.uk (403); babbel.com (307, empty).

## Content patterns

1. **Headline names the job, not the organisation (platforms).** H1s are 3 to 7 words and say what you get: Duolingo "Learn a language for free. Forever." (7), Brilliant "Your personal tutor for math and coding" (7), Coursera "Learn without limits" (3, the weakest of the three because it names no subject). Institutions use their own name as H1 and put the offer in the first section heading ("Research and Education that Matter", "Advancing the Frontier").
2. **One hard proof number near the top.** Duolingo: 34 hours equals a university semester, attributed to "an independent study". Coursera: "91%" positive career outcome with a footnote to a "2025 Learner Outcomes Report" on the pricing page. Brilliant: "100,000+" five-star reviews and "more than 5,000 schools". Stanford: "36 varsity programs", "more than 70 countries", "150 degree programs".
3. **Price and terms stated plainly, including the catch.** Coursera Plus shows the struck-through and current price, the per-month equivalent, the trial length, the refund window and the auto-renew price in the offer terms. Stanford states income thresholds for free tuition ($150,000 and $100,000). Universities answer "can I afford this" on the homepage instead of hiding it behind a PDF.
4. **"You" voice for platforms, "we/our" sparingly for institutions.** Counted on body copy: Coursera Plus 54 "you" vs 8 "we/our"; Brilliant 26 vs 0; Duolingo 9 vs 3. MIT and Stanford homepages are third person about people and research ("Stanford scholars are developing...").
5. **Reading level matches audience.** Heuristic Flesch-Kincaid grade on lines of 8+ words: Brilliant 7.1, Duolingo 8.4, Coursera Plus 10.1. University homepages sit at 13 to 15 (MIT 14.5, Stanford 14.4) because they address adults and researchers. Average sentence length: Brilliant 13.2 words, Duolingo 15.0, Coursera Plus 16.9, Stanford 21.3, MIT 21.5.
6. **Testimonials carry a name plus a role that matches the buyer.** Brilliant tags every quote with first name and role ("7th grader", "Algebra teacher", "Parent of 16 year old", "Marketing manager"), covering learner, parent and teacher. Coursera uses first name plus last initial ("Abigail P.") and puts a concrete life detail inside the quote ("full-time job and 3 kids"). MIT admissions bylines student bloggers with class year ("Joy X. '29").
7. **Trust is shown as named third parties, not adjectives.** Brilliant names its accreditor (ACS WASC) and child-privacy certification (kidSAFE, COPPA). Coursera lists partner names (Google, IBM, Stanford, University of Michigan) under "350+ leading universities and companies". MIT and Stanford name the individual researcher or student in each story.
8. **Audience routing on the first screen.** Coursera's top bar: "For Individuals / For Businesses / For Universities / For Governments". Brilliant's hero offers "I'm a learner" and "I'm a parent or teacher". Stanford repeats "Information for: Applicants / Faculty & Staff / Families / Alumni" under each menu. MIT admissions nav is five verbs: Discover, Apply, Afford, Visit, Help.
9. **Dates and deadlines are explicit and current.** MIT admissions lists "November 30" (aid documents) and "January 4" (Regular Action). MIT homepage spotlight is dated Nov 15, 2026; Stanford news items are dated Nov 6 to Nov 11, 2026, each with a read time.
10. **CTAs are verb plus outcome.** "Save now", "Start 7-day free trial!", "Join for Free", "Get started", "Explore programs", "Find your AI Series", "Download the App". MIT and Stanford use "Full story" and "Learn more on the academics page" for content links; neither puts an "Apply" button in the homepage hero.
11. **FAQ answers the money and legitimacy questions.** Coursera's homepage FAQ opens with "Is Coursera accredited...?" and "Is a Coursera certificate worth it?"; the pricing page FAQ covers trial, refund, employer reimbursement and cancellation.
12. **What they avoid.** No "Welcome to our website" H1, no "world-class" or "nurturing" adjectives in hero copy (Stanford uses "world-class" twice, in the health and athletics menu blurbs), no anonymous testimonials. Stock imagery is rare: the only stock filename across all fetched pages is one Getty image (gettyimages-1798464788) illustrating an abstract Stanford news story, while every people photo shows named staff or students. Brilliant pre-empts the parent's fear directly: "not a cheating machine".
13. **Weak spots even in exemplars (do not copy).** Coursera's hero is a seasonal promo carousel rather than a stable offer. Stanford's meta description is a 364-character abstract paragraph ("intellectual expansiveness, wide-ranging perspectives"). MIT's homepage has no meta description at all. MIT admissions' H1 is "Home". Duolingo's real homepage ships almost no text without JavaScript.

## Design patterns

Observed from fetched HTML and linked CSS only (nothing rendered).

- **One or two type families.** MIT: Neue Haas Grotesk Display and Text. Stanford: Source Sans 3 plus a serif ("edict", Georgia fallback) for display. Coursera: Source Sans Pro (OpenSans fallback). MIT admissions: MessinaSans plus Cooper. Brilliant uses a custom family behind CSS variables plus KaTeX fonts for maths.
- **Colour restraint at institutions.** Stanford homepage inline styles use 6 distinct hex values, mostly black, white, greys and a dark red (#7a0000). Coursera centres on one brand blue (#0056d2, most frequent inline hex) with a pale blue tint (#f0f6ff). Framework CSS inflates raw counts (Brilliant 195 hex in CSS), so count inline and hero styles, not whole bundles.
- **Real photography of named people at institutions.** Stanford alt text describes person and action ("Ravi Vakil poses beside a chalkboard filled with geometric diagrams."). MIT alt text names subjects ("Voelsing and MIT Killian Court columns"). Stanford 22 of 25 images are raster photos; MIT 7 of 7.
- **Product illustration at platforms.** Brilliant uses 41 images, most decorative (27 with empty alt) or UI illustrations, with headline text as alt; Duolingo's no-JS page is 9 inline SVGs and no photos. Coursera mixes partner logos and course thumbnails (35 raster images, 21 empty alt).
- **Density by sub-type.** Platforms run long single pages with repeated CTAs and an FAQ (Coursera homepage 239 text lines, Brilliant 340). Institution homepages are news-led card grids with short blurbs (MIT 74 lines).
- **Consistent repeated structure.** Stanford repeats the same "Information for" block under every menu; Coursera repeats "Save now" in hero, mid-page and footer; Brilliant repeats the same testimonial card format for every quote.
- **Server-rendered text.** Coursera, Brilliant, MIT and Stanford deliver full copy in the initial HTML. Duolingo and Khan Academy do not, so a no-JS fetcher sees nothing.

## Detectable checks

Each check is computable from fetched HTML, headers or PageSpeed data. "Hero" means the H1 plus the first 150 visible words after the nav, by source order (no rendering).

| id | Applies to | Check | How code detects it | Exemplar baseline |
|----|-----------|-------|---------------------|-------------------|
| hero-offer-words | platform | H1 exists, is 3 to 12 words, and is not generic | First `<h1>` text; word count; fail if it matches welcome/home/homepage/untitled or equals site name only | Duolingo 7, Brilliant 7, Coursera 3 |
| hero-names-subject | all | Hero says what is taught or who it is for | Hero text contains a subject or level term (language, math, coding, course, degree, tutoring, grade, school, class, programme) or an audience term (students, parents, adults, kids) | 4 of 5 by source order (MIT fails: its H1 is followed by nav links with none of the listed terms) |
| hero-number | all | At least one concrete number in the hero | Regex for digits, %, $, or "+" counts in hero text, excluding years in copyright | Duolingo "34 hours", Brilliant "100,000+", Coursera "$239" |
| price-visible | platform | A price or "free" with its period is shown on home or one linked pricing page | Currency regex with /month, /year, per, or the word "free"; follow first nav link matching pricing, plans, fees, tuition | Coursera $239/year, Duolingo "free" |
| cost-answer | institution | Tuition, fees or aid is stated in numbers, or linked from main nav | Regex for currency near tuition/fees/aid/scholarship, or nav label containing Afford, Tuition, Fees, Financial Aid | Stanford $150,000 / $100,000; MIT nav "Afford" |
| outcome-stat-sourced | all | An outcome or reach stat is attributed | Percentage or count near learners/students/graduates/schools, plus a source cue within 300 chars (study, report, survey, footnote superscript, "source") | Coursera 91% with report footnote; Duolingo "independent study" |
| testimonial-name-role | all | Testimonials have a name and a role | Quote-like blocks (blockquote, or text in quotes over 8 words) followed within 2 lines by a name pattern and a role pattern (grade, parent of, teacher, student, job title, class year 'NN) | Brilliant 10 of 10 with role |
| trust-named | all | Accreditation, certification or partner names present | Keyword list: accredited, accreditation, COPPA, kidSAFE, WASC, Ofsted, ISI, regional accreditor names, "partner", plus logo images with alt text | Brilliant ACS WASC + kidSAFE; Coursera named partners |
| audience-paths | all | Visitors are routed by who they are | Nav or hero links whose text matches For X / I'm a / parents / teachers / applicants / families / students / alumni / businesses | Coursera 4 audiences, Brilliant 2, Stanford 4 |
| cta-specific | all | Primary CTAs are verb plus object, not generic | First 3 buttons or button-styled links; fail on click here, submit, learn more, read more, more, go | "Start 7-day free trial!", "Get started", "Join for Free" |
| dates-current | institution | Newest dated item or deadline is recent | Parse dates in visible text; newest within 90 days of fetch; deadlines with apply/enrol/deadline keyword | MIT Nov 15 2026, Stanford Nov 11 2026 |
| reading-level | platform | Body copy reads at grade 9 or below | Flesch-Kincaid on lines of 8+ words, excluding FAQ and legal | Brilliant 7.1, Duolingo 8.4 |
| sentence-length | all | Average sentence 20 words or fewer | Words / sentences on the same text | Brilliant 13.2, Duolingo 15.0 |
| you-over-we | platform | Copy talks to the visitor | Count of you/your vs we/our/us; pass when you >= we | Coursera Plus 54:8, Brilliant 26:0 |
| faq-money | platform | FAQ covers price, refund or accreditation | H2/H3 ending "?" containing cost, price, free, refund, cancel, accredited, worth | Coursera 7 and 8 FAQ items |
| alt-descriptive | all | Content photos have descriptive alt | Share of non-empty alt with 4+ words and no filename pattern; decorative empty alt allowed | Stanford alts name person and action |
| stock-photo-hint | all | Stock images are a minority, and never the hero or people shots | Image src or alt containing shutterstock, istock, gettyimages, adobestock, stock-photo, pexels, unsplash; flag when the hero image or over 30% of images match | 1 Getty file on Stanford (news illustration), 0 on the other 4 |
| font-count | all | Three or fewer type families | Distinct first font-family names in inline CSS and first-party stylesheets, ignoring icon and math fonts | MIT 2 names (neue-haas-grotesk-display and -text, one superfamily), Stanford 2 (Source Sans 3, edict), Coursera 2 (Source Sans Pro, OpenSans) |
| text-without-js | all | Offer is readable without JavaScript | Visible text length in raw HTML over 500 chars and contains the H1 | Coursera, Brilliant, MIT, Stanford pass; Duolingo home fails |
| meta-description | all | Meta description exists, 70 to 160 chars, names the offer | `<meta name="description">` length and subject keyword | Brilliant 154 chars names subjects; Stanford 364 chars (too long); MIT home missing |
| contact-address | institution | Physical address or postcode in footer | Street/postcode regex in last 15% of text | MIT "77 Massachusetts Avenue", Stanford "94305" |

Recommendation templates (one per check, for a small school or tutoring owner):

- **hero-offer-words**: "Your main headline is '{h1}'. Say what a parent or learner gets in under 12 words, like 'One-to-one maths tutoring for ages 8 to 16'. Duolingo does it in seven: 'Learn a language for free. Forever.'"
- **hero-names-subject**: "A visitor cannot tell from your first screen what you teach or who it is for. Name the subject and the age or level in the headline or the line under it."
- **hero-number**: "Your first screen has no numbers. Add one fact people can check: years teaching, students taught, average grade improvement or class size. Duolingo leads with '34 hours' of study equalling a university semester."
- **price-visible**: "We could not find a price on your homepage or a pricing page. State what a lesson or term costs, or 'from £X', plus any free trial. Coursera shows the price, the per-month figure and the refund window together."
- **cost-answer**: "Families look for fees first. Put tuition and any bursary or scholarship thresholds in plain numbers, or link 'Fees and funding' from your main menu. Stanford states exact income levels for free tuition on its homepage."
- **outcome-stat-sourced**: "You mention results but not where they come from. Say who measured it, such as '2025 parent survey, 112 replies' or 'exam board results 2025'. Coursera footnotes its 91% figure to a named report."
- **testimonial-name-role**: "{n} of your testimonials have no name or role. Add first name and who they are, like 'Priya, parent of a Year 9 student'. Brilliant labels every quote with the person's grade or job."
- **trust-named**: "Name your accreditation, inspection grade, safeguarding check or exam centre number, and link to it. Brilliant names its accreditor and its child-privacy certification beside the headline."
- **audience-paths**: "Students, parents and teachers want different things. Add two or three clear starting buttons, such as 'For parents' and 'For students'. Brilliant offers 'I'm a learner' and 'I'm a parent or teacher'."
- **cta-specific**: "Your main button says '{cta}'. Say what happens next: 'Book a free trial lesson', 'See term dates', 'Check fees'."
- **dates-current**: "The newest date on your homepage is {date}. Post upcoming term dates, open days or application deadlines so visitors know you are active. MIT admissions lists each deadline by date."
- **reading-level**: "Your copy reads at about grade {grade}. Aim for grade 8 or 9 so parents and younger learners can skim it. Use shorter words and one idea per sentence."
- **sentence-length**: "Your sentences average {n} words. Cut to under 20 by splitting long ones at 'and', 'which' and commas."
- **you-over-we**: "Your page says 'we' {we} times and 'you' {you} times. Rewrite around the learner: 'You'll get weekly feedback' instead of 'We provide feedback'."
- **faq-money**: "Add a short FAQ answering cost, refunds or cancellation, and whether your qualification is recognised. These are the first questions Coursera answers."
- **alt-descriptive**: "{n} photos have missing or filename-style descriptions. Describe who is shown and what they are doing, for screen readers and search."
- **stock-photo-hint**: "Some images look like stock photos ({src}). Replace them with real photos of your classrooms, tutors and students (with permission). Exemplar sites in this category show named people."
- **font-count**: "Your page uses {n} different fonts. Pick one for headings and one for body text for a calmer, more trustworthy look."
- **text-without-js**: "Your page text only appears after scripts run, so search engines and link previews may see a blank page. Ask your web builder to render the headline and key text in the HTML."
- **meta-description**: "Your search-result description is {state}. Write 70 to 160 characters saying what you teach, to whom and where."
- **contact-address**: "Add your address or area and a phone number in the footer. Parents check that a school or tutor is real and local."

## Anti-patterns

Common on weak sites in this category (from experience reviewing such sites; not measured in this run):

- H1 is "Welcome to [School Name]" or just the logo, with the offer buried below a slideshow.
- Mission-statement copy ("nurturing", "holistic", "world-class", "excellence", "inspiring the leaders of tomorrow") with no numbers, subjects or ages.
- No fees, no "from" price, or fees only inside a downloadable PDF prospectus.
- Anonymous testimonials ("- A happy parent") or testimonials with no role.
- Stock photos of generic smiling students, or photos with filename alt text.
- Rotating hero carousels where each slide carries a different message.
- Out-of-date news or events (last post more than a year old, last year's term dates).
- Twenty or more top-level nav items, or labels written in internal jargon (department codes, "Portal", "VLE").
- Generic CTAs ("Learn more", "Click here", "Submit") and no single obvious next step (book a trial, visit, apply).
- Accreditation, inspection or safeguarding status claimed vaguely or not at all.
- JavaScript-only page builders that ship an empty HTML shell, so the fetcher, search engines and link previews see nothing.
- Missing or default meta description.

## Evidence quotes

Each quote is copied exactly from the fetched page (verified with `grep -F`), 25 words or fewer.

**Duolingo** (https://www.duolingo.com/nojs/splash)
1. "Learn a language for free. Forever."
2. "An independent study has shown that 34 hours of Duolingo are equivalent to a full university semester of language courses."
3. "Make your breaks and commutes more productive with our iPhone and Android apps."

**Coursera**
1. "Learn without limits" (https://www.coursera.org/)
2. "91% of learners achieved a positive career outcome" (https://www.coursera.org/)
3. "Coursera Plus Annual now $399 $239 (less than $20 per month, billed annually)" (https://www.coursera.org/courseraplus)
4. "I have a full-time job and 3 kids. I needed the flexibility offered by Coursera Plus in order to achieve my goals." Abigail P. (https://www.coursera.org/courseraplus)

**Brilliant** (https://brilliant.org/)
1. "Your personal tutor for math and coding" (H1, split across two lines in markup)
2. "He gets you to the answer without giving it to you."
3. "I wasn’t getting the slope unit in class, but it finally clicked after 20 minutes talking to Koji!" Eliza, 7th grader
4. "100,000+ five-star app reviews"

**MIT**
1. "Research and Education that Matter" (https://www.mit.edu/)
2. "Founded by MIT alumni, Fabri uses 3D printing and software to eliminate many of the steps that slow down traditional metal casting." (https://www.mit.edu/)
3. "Our Regular Action deadline for first-year applications is January 4." (https://mitadmissions.org/)
4. "MIT is not known for its polish or ease." Janet G. '27, blog excerpt (https://mitadmissions.org/)

**Stanford**
1. "Tuition is free for undergrads with family incomes under $150,000 and typical assets." (https://www.stanford.edu/)
2. "Stanford meets the full financial need of every undergrad who qualifies, providing assistance to more than 70% of admitted students." (https://www.stanford.edu/)
3. "The Stanford campus has a unique pulse, fueled by optimism and irreverence. Sun helps." (https://www.stanford.edu/)
4. "Stanford students come from every U.S. state and more than 70 countries." (https://www.stanford.edu/admissions-aid)

## Not verified

- Khan Academy: homepage and /about returned a 3 KB "Client Challenge" bot page, so no content was analysed. Replaced by Brilliant.
- Duolingo's live homepage returns 10 characters of text without JavaScript. Analysis uses /nojs/splash, the page its meta-refresh sends no-JS clients to; it may be older copy than the JS homepage. /abc and /math were JS-only too (meta descriptions only).
- Nothing was rendered. "First screen" and "hero" are approximated by source order, not viewport position. Carousel order and visibility are not known.
- Colours and fonts come from inline styles and linked CSS, which include unused rules. Brilliant's font names sit behind CSS variables and were not resolved.
- "Real photography" is inferred from raster file types and alt text, not by viewing images.
- Reading grades are a heuristic Flesch-Kincaid on extracted lines; Coursera's homepage figure (14.7) is inflated by its FAQ and MIT admissions (13.1) by blog excerpts.
- Coursera prices ($239/year, offer ends November 30, 2026) are a time-limited promotion and will change.
- Anti-patterns are not measured against a sample of weak sites in this run.
- ox.ac.uk returned 403; babbel.com returned 307 with no body.

## Verification

Re-fetched 2026-11-16 with curl (desktop Chrome UA, no JavaScript). All 8 tagged URLs returned 200; /admission/ redirected to /admissions-aid as stated. Quotes were matched after stripping tags, decoding entities and normalising punctuation and whitespace.

Quotes: 19 checked, 19 confirmed verbatim on their tagged page, including the attributions (Abigail P., Eliza / 7th grader, Janet G.). None removed.

Claims confirmed against the fetched HTML or linked CSS:
- H1s: Duolingo, Brilliant and Coursera as stated; MIT "Massachusetts Institute of Technology", Stanford "Stanford University", MIT admissions "Home".
- Stanford: "Advancing the Frontier", "36 varsity", "$100,000", "Information for", "world-class" (2 in text), "Learn more on the academics page", "Stanford scholars are developing", "94305", Ravi Vakil alt text, a single Getty file (gettyimages-1798464788), #7A0000, a 364-character meta description. "150 degree programs" and "more than 70 countries" are on /admissions-aid, not the homepage.
- MIT: "Voelsing" alt, "Nov 15, 2026", "Full story", "77 Massachusetts Avenue", no meta description. MIT admissions: "November 30", "January 4", Discover/Afford nav, "Joy X." and '29 bylines.
- Coursera: four "For ..." audience links, "350+", both FAQ questions, the CTAs, partner names, and #0056d2 and #f0f6ff as the most frequent hex values. The "Learner Outcomes Report" footnote and refund/reimburse terms are on /courseraplus.
- Brilliant: ACS WASC, kidSAFE, COPPA, "5,000 schools", "not a cheating machine", both "I'm a ..." buttons, 10 distinct testimonials all tagged with a role, KaTeX in its CSS, a 154-character meta description.
- Fonts in the linked CSS: neue-haas-grotesk-display/-text (MIT), MessinaSans and Cooper (MIT admissions), Source Sans 3 and edict (Stanford), Source Sans Pro and OpenSans (Coursera).
- Image counts: Coursera 35 img with 21 empty alt; Brilliant 41 img with 27 empty alt; MIT 7 of 7 raster; Duolingo no-JS page has 0 img and 9 inline SVG. No stock-photo hits on Duolingo, Coursera, Brilliant or MIT.
- Hero numbers in the first 150 words after the H1: Duolingo "34", Coursera "$239", Brilliant "100,000+".

Corrected:
- Stanford's newest news date was Nov 11, 2026 ("Big Game Week 2026"), not Nov 10. Fixed in content pattern 9 and in the dates-current baseline.
- hero-names-subject baseline said "5 of 5". Applying the check as written (H1 plus 150 words in source order), MIT's hero is nav text with none of the listed terms. Changed to 4 of 5.
- font-count passed on "two or three" families but listed MIT and Coursera at 1, so the exemplars failed their own check. Applying the stated method (distinct first font-family names) gives 2 for each of MIT, Stanford and Coursera. Changed the check to "three or fewer" and corrected the baselines.

Approximate but not refuted (heuristic method, left unchanged): you/we counts (re-count on all visible text: Coursera Plus 58:8, Brilliant 31:2, Duolingo 9:3; the playbook counted body copy only, and the direction holds); Stanford hex count (8 distinct strings in the HTML, 7 after merging #000 and #000000, vs the stated 6 inline); Stanford raster count (24 of 25 img by file extension vs the stated 22 photos). Reading-level grades, average sentence lengths, text-line counts and the Coursera FAQ item counts were not re-computed.
