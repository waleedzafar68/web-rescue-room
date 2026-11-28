# Exemplar playbook: Government and public-sector services

Category id: `government-public-sector`
Fetched: 2026-11-16, plain HTTP GET with a desktop browser User-Agent and no JavaScript, the same as the app's fetcher.
Metrics below were computed in code from the `<h1>`, `<p>` and `<a>` text of each fetched page. They are not estimates.

## Sites

| # | Site | Pages fetched | Fetch | Why it is exemplary |
|---|------|---------------|-------|---------------------|
| 1 | GOV.UK | https://www.gov.uk/ , https://www.gov.uk/apply-renew-passport | both 200, fully server-rendered | The reference standard for government content design: plain words, one task per page, a single "Start now" action. |
| 2 | USA.gov | https://www.usa.gov/ , https://www.usa.gov/passport | both 200, server-rendered | Built on the US Web Design System. Shows the "official website" trust banner pattern and task-first "How do I ..." links. |
| 3 | Canada.ca | https://www.canada.ca/en.html , https://www.canada.ca/en/services/benefits/ei.html | both 200, server-rendered | Built on the Canada.ca design system. Topic cards use keyword lists and "Apply if you..." eligibility lines, and pages carry a dated "Page details" stamp. |
| 4 | Service NSW (Australia) | https://www.service.nsw.gov.au/ | 200, server-rendered | Replaces australia.gov.au, which now redirects to my.gov.au/en/services. That page is a client-rendered shell: the h1 plus navigation came back, with no body copy. Service NSW is Australia's best-known transactional service site and puts exact fees and caps in plain copy. |
| 5 | gov.sg (Singapore) | https://www.gov.sg/ , https://www.gov.sg/explainers | both 200, server-rendered (Isomer / Next.js) | The best example of anti-scam trust copy, plus dated explainers that answer questions directly. www.life.gov.sg returned a 2.6 KB empty shell, so it is not used. |

Considered but not used: NHS.uk (fetched with a 200 response but not analysed, to keep the set to 5 and favour broader service portals) and my.gov.au (client-rendered).

## Content patterns

1. **The H1 names the job or the service, not the organisation.** On service pages the H1 is the task, from 2 to 6 words: "Apply online for a UK passport" (6), "U.S. passports" (2), "Employment Insurance benefits" (3). The GOV.UK and USA.gov homepage H1s run 6 to 9 words and state the site's purpose ("Making government services easier to find"). Three exemplars break this: Canada.ca uses its own name, Service NSW uses "Welcome to Service NSW", and gov.sg's homepage H1 was a news feature ("National Day Rally 2026") on the fetch date. On Canada.ca and Service NSW the next element is a task list ("Most requested", "Popular pages"), and that list does the work instead.
2. **A one-sentence summary follows the H1 and starts with a verb or names the user's benefit.** Examples: "Use this service to...", "USA.gov helps you locate and understand...", "Find out how to apply for or renew a passport...".
3. **Short sentences.** The average sentence length measured in `<p>` text was 7.6 to 15.0 words across all 9 pages. The longest sentence on any page was 33 words (gov.sg explainers). GOV.UK's homepage averages 7.6.
4. **Second person, and "we" is rare.** The ratio of "you/your" to "we/our/us" was GOV.UK passport 20:4, Canada EI 15:0, Service NSW 27:5 and USA.gov passport 14:3. gov.sg is the exception (1:3). It is a communications site rather than a service site.
5. **Link labels are verbs plus objects, about 3 words long.** The average link label was 2.9 to 4.4 words on every page. Examples: "Get or renew a passport", "Submit your EI report", "Renew rego", "Check your State Pension forecast". There are no "Learn more" or "Click here" labels in the primary task lists.
6. **The most-requested tasks come first.** Every portal has a named block near the top: GOV.UK "Popular on GOV.UK", Canada.ca "Most requested", USA.gov "How do I ...", Service NSW "Popular pages".
7. **Topic cards carry a keyword strap.** Each category link has a one-line list of what is inside, in the words users search with. Examples: "Includes vehicle tax, MOT and driving licences" and "EI, family and sickness leave, pensions, housing, student aid, disabilities".
8. **Eligibility is written as a condition.** Canada starts each benefit line with "Apply if you...". This lets a reader rule themselves in or out in one line.
9. **Specific money, time and contact facts appear in body copy.** Examples: GOV.UK "£13.50 cheaper", Service NSW "$50 a week" and the full fishing-licence fee table, gov.sg "24/7 ScamShield Helpline at 1799", USA.gov "1-844-USAGOV1" in the header.
10. **Warnings are direct imperatives.** "Do not book travel until...", "you must report it to the State Department right away". These sites do not soften warnings.
11. **Trust comes from verifiable signals, not testimonials.** No exemplar uses testimonials, star ratings or logo walls. Trust is shown through:
    - an official-site banner explaining the domain and HTTPS (USA.gov, gov.sg)
    - an anti-scam promise (gov.sg)
    - a visible date: "Page details 2026-11-13" (Canada), "Last published: 22 October 2026" (Service NSW), "last updated on 9 November 2026" (gov.sg)
    - a named owning department: "From: Employment and Social Development Canada"
    - a page-level feedback prompt: "Is this page useful?" (GOV.UK) and "Did you find the information you were looking for?" (Service NSW).
12. **What they avoid:** marketing adjectives, exclamation marks, "Welcome" paragraphs, mission statements above the fold, acronyms without expansion on first use (Canada writes "Social Insurance Number (SIN)", gov.sg writes "(INIR)" after the full name), and bare "Learn more" style link text. (Exceptions seen: Service NSW's "Welcome" H1, and gov.sg's "Read more about NDR 2026" link, which at least names its object.)

## Design patterns

Observed from the fetched HTML and CSS only.

- **One typeface family (two at most) and a dark near-black text colour.**
  - GOV.UK: "GDS Transport", arial, sans-serif (196 declarations). The most used colour is #0b0c0c (359 uses), with #1d70b8 blue for links and #ffdd00 yellow for the focus state.
  - USA.gov: Source Sans Pro for the body and Merriweather for headings. The top colour is #1b1b1b, with #1a4480 navy.
  - Canada.ca: Lato for headings and Helvetica/Arial for body text. In theme.min.css the most used hex is #6f6f6f grey (70 uses), followed by #26374a navy (36) and #2572b4 link blue (24).
  - Service NSW: one font, "Public Sans", self-hosted.
- **Colour restraint.** The palette is one brand colour, one link blue, greys and white. GOV.UK's 401 KB stylesheet has 68 distinct hex colours, but usage is dominated by 2 or 3 of them.
- **Few images, and they are decorative.** The homepages had 4 to 14 `<img>` tags in total. Almost all feature-card images carry `alt=""`, which marks them as decorative, and the meaning lives in the text. Service NSW uses real photographs ("Small Business Advisory - people in a cafe"). Icons are inline SVG (GOV.UK 13, gov.sg 53).
- **Exactly one `<h1>` per page**, on all 5 homepages. `lang` is set on `<html>` everywhere.
- **"Skip to main content" is the first focusable link** on GOV.UK, USA.gov, Canada.ca and gov.sg. (On GOV.UK the first `<a>` in source order is "change your cookie settings", inside a cookie banner marked `hidden`, so the skip link is the first one a keyboard user reaches.) A Service NSW skip link was not found in the static HTML; its first link is "Listen".
- **Dense but scannable link grids.** Homepages carry 63 to 107 `<a>` elements in the static HTML, grouped under H2/H3 headings, with each link plus its one-line strap acting as a card.
- **Consistency across pages.** The same header, footer and breadcrumb appear on the inner page of every site that was fetched twice. GOV.UK and Canada.ca repeat the full topic list in the footer.
- **No hero carousel and no autoplay video** in any fetched homepage HTML.

## Detectable checks

Every check runs on the fetched HTML, PageSpeed results or headers, with no browser required. Thresholds come from the exemplar metrics above. The recommendation templates are written for a small public body or council, a service provider or a small-business owner whose site serves the public.

| id | Check | How code detects it | Recommendation template |
|----|-------|---------------------|-------------------------|
| gov-h1-task | H1 names a task or service, at most 9 words, and does not start with "Welcome" | Count `<h1>` elements (must be exactly 1). Split the text into words (≤9). Test with the regex `^(welcome|home)\b`. | Your main heading says "{h1}". The best public-service sites use the heading to name what people came to do, for example "Apply for a parking permit". Rewrite it in 9 words or fewer, starting with the service or the task. |
| gov-summary-line | A one-sentence summary of 25 words or fewer directly after the H1 | The first `<p>` after `<h1>` in document order. Check its word count and that it has at most 1 sentence terminator. | Add one plain sentence under your heading saying what this page lets people do, for example "Use this service to renew your licence and pay online." |
| gov-top-tasks | A named block of the most-requested tasks, with at least 4 links, near the top | Find an H2/H3, or a tab `<button>`/`[role=tab]` label (Service NSW's "Popular pages" is a tab button, not a heading), matching `/popular|most requested|how do i|top tasks|quick links/i` that is followed by a list of at least 4 links, within the first 40% of the body text. | Visitors come for a handful of tasks. Add a "Most requested" list near the top with your 4 to 6 most common jobs, for example "{example_task}". |
| gov-link-labels | No vague link text; average link label of 5 words or fewer | Test each `<a>` text against `^(click here|here|learn more|read more|more|find out more)$`. Report the count and the average word count. | {n} links say "{label}". Screen-reader users and skimmers can't tell where they go. Name the destination instead, for example "Check your bin collection day". |
| gov-sentence-length | Average sentence of 15 words or fewer, with no sentence over 35 words | Split `<p>` text on `[.!?]`, then compute the average and maximum. | Your sentences average {avg} words. Leading government sites average 8 to 15. Split long sentences and put one idea in each. |
| gov-you-voice | Copy talks to the reader | Ratio of `you|your` to `we|our|us` in `<p>`/`<a>` text, at least 1.5 (exemplar service pages: 4.7 to 5.4, and 15:0 on Canada EI). | Your copy says "we" {we} times and "you" {you} times. Turn sentences around to the visitor, for example change "We offer permits" to "You can apply for a permit". |
| gov-concrete-facts | At least one concrete fee, time, phone number or date in the body text | Regex `[$£€]\s?\d|\b\d+\s?(days?|weeks?|hours?|minutes?)\b|\b\d{3,4}[\s-]?\d{3,4}\b|tel:` in visible text, plus `href^="tel:"`. The phone part needs 6 to 8 digits, so it misses short codes such as gov.sg's "1799" and vanity numbers such as "1-844-USAGOV1"; the money and date parts still catch those pages. | People want to know the cost, how long it takes and who to call. State at least one of these plainly, for example "It costs $35 and takes 5 working days." |
| gov-freshness | The page shows a last-updated or published date | Regex `/(last updated|last published|page details|updated on|reviewed)\W+.{0,20}\d{4}/i` in visible text, or `<time datetime>`. The date found must be within 12 months. | Add a "Last updated" date at the bottom of key pages so people can trust the information is current. |
| gov-feedback | A page-level feedback prompt | Regex `/(is this page useful|did you find|was this (page )?helpful|report a problem)/i` | Add a one-line "Was this page useful? Yes / No" at the bottom. It costs little and shows you what is confusing people. |
| gov-official-trust | An official/contact identity signal: a domain or HTTPS explainer, a named owning body, or a contact link in the footer | Regex `/(official website|here's how you know|from:|contact us)/i` plus the footer containing a `contact` link. HTTPS is checked from the final URL. | Make it obvious who runs this site and how to reach you. Add your organisation name and a "Contact us" link in the footer, and make sure every page loads over https. |
| gov-acronyms | Acronyms are expanded on first use | Find `\b[A-Z]{2,6}\b` tokens. For the first occurrence of each, check whether a `(ACRONYM)` parenthesis follows a longer phrase, or whether an `<abbr title>` wraps it. | "{acronym}" appears without an explanation. Write it out in full the first time, for example "Development Application (DA)". |
| gov-skip-link | A skip link is present | The first focusable `<a>` in the body (skip links inside an element with the `hidden` attribute, as GOV.UK's cookie banner is) has an `href` starting with `#` and text matching `/skip/i`. | Add a "Skip to main content" link as the first item on the page so keyboard users can jump past the menu. |
| gov-lang-h1 | `<html lang>` is set and there is exactly one `<h1>` | DOM attributes and an element count. | Set the page language and use one main heading. Screen readers and search engines both rely on this. |
| gov-no-hype | No marketing hype words or exclamation marks in headings or summaries | Regex `/(world[- ]class|cutting[- ]edge|seamless|innovative|best-in-class|one-stop|!)/i` on H1/H2 and the first `<p>`. Feed hits to the existing AI slop detector rather than duplicating it. | Phrases like "{phrase}" sound like advertising, and people trust them less on a public service. Say plainly what you do. |
| gov-type-colour | Restrained type and colour | Count distinct `font-family` stacks (≤2 families) and the top hex colours in inline/linked CSS. Body text colour contrast ≥4.5:1 comes from the PageSpeed accessibility audit `color-contrast`. | Your site uses {n} fonts and low-contrast text in {places}. Use one readable font and dark text on white, as the most trusted public sites do. |
| gov-no-carousel | No auto-rotating carousel or autoplay video above the fold | Find `class` matching `/carousel|slider|swiper|slick/`, or `<video autoplay>`. | Replace the rotating banner with one clear heading and your top tasks. Most people never see slides 2 and 3. |

## Anti-patterns

These are common on weak public-sector and council sites. Each was derived from the inverse of the exemplar patterns; none of them was observed on a specific fetched weak site.

- A "Welcome to the official website of..." H1 or a mission statement as the first content.
- A rotating hero carousel of news or events, with tasks pushed below the fold.
- Navigation organised by internal department names instead of user tasks ("Directorate of Planning Services" rather than "Planning and building").
- Unexpanded acronyms and legal names ("Submit your DA under s4.55").
- PDF-only forms and information with no HTML summary of cost, time or eligibility.
- "Click here", "Read more" and "Learn more" links.
- No date on the page, so stale information cannot be told apart from current.
- Long passive sentences ("Applications are required to be submitted by...").
- Cost and processing time hidden or missing.
- No visible contact route, or contact only through a generic form.
- Stock photos of handshakes or skylines, with meaningful images missing alt text.
- Many brand colours and decorative fonts, and low-contrast grey body text.

## Evidence quotes

Each quote below was checked in code as an exact substring of the fetched page text. The Canada.ca meta-description quote is the exception: it was checked in the `<meta name="description">` attribute.

**GOV.UK**
- "The best place to find government services and information" (H1, https://www.gov.uk/)
- "Use this service to apply for, renew, replace or update your passport and pay for it online." (https://www.gov.uk/apply-renew-passport)
- "It’s £13.50 cheaper to apply for a passport online than by post." (https://www.gov.uk/apply-renew-passport)
- "Do not book travel until you have a valid passport - your new passport will not have the same number as your old one." (https://www.gov.uk/apply-renew-passport)

**USA.gov**
- "USA.gov helps you locate and understand government benefits, programs, and information." (https://www.usa.gov/)
- "A .gov website belongs to an official government organization in the United States." (trust banner, https://www.usa.gov/)
- "Discover government benefits that you may be eligible for and learn how to apply." (https://www.usa.gov/)
- "If your passport is lost or stolen you must report it to the State Department right away." (https://www.usa.gov/passport)

**Canada.ca**
- "Apply if you have lost your job through no fault of your own." (https://www.canada.ca/en/services/benefits/ei.html)
- "Apply if you’re unable to work due to illness, injury or quarantine." (https://www.canada.ca/en/services/benefits/ei.html)
- "Find a job, training, hiring programs, work permits, Social Insurance Number (SIN)" (topic strap, https://www.canada.ca/en.html)
- "Get quick, easy access to all Government of Canada services and information." (meta description, https://www.canada.ca/en.html)

**Service NSW**
- "Toll cap has changed to $50 a week. Toll administration fees have been scrapped." (https://www.service.nsw.gov.au/)
- "Pay one fee, do the test as many times as you need." (https://www.service.nsw.gov.au/)
- "For new licences, regulated fees are: $7 for 3 days, $14 for 1 month, $35 for 1 year and $85 for 3 years." (https://www.service.nsw.gov.au/)
- "Welcome to Service NSW" (H1: the one weak spot in an exemplar, https://www.service.nsw.gov.au/)

**gov.sg**
- "Government officials will never ask you to transfer money or disclose bank log-in details over a phone call." (trust banner, https://www.gov.sg/)
- "Call the 24/7 ScamShield Helpline at 1799 if you are unsure if something is a scam." (https://www.gov.sg/)
- "Singapore has not decided to adopt nuclear energy; it is currently studying the option through the Integrated Nuclear Infrastructure Review (INIR)." (https://www.gov.sg/explainers)
- "last updated on 9 November 2026" (footer, https://www.gov.sg/)

## Not verified

- Rendered visual layout: what actually appears in the first screen at mobile or desktop width. No screenshot was taken. The pipeline's PageSpeed screenshot would supply this at runtime.
- Reading-grade scores (for example Flesch-Kincaid). Only sentence and word lengths were computed.
- Colour contrast ratios. Colours were counted from the CSS, but contrast was not measured.
- Service NSW's skip link and the gov.sg colour palette. Both may be injected by JavaScript or come from CSS that was not fetched (gov.sg's linked CSS totalled 1.8 KB, so its styles are likely bundled elsewhere).
- The content of my.gov.au and life.gov.sg. Both are client-rendered shells, and no body copy was fetched.
- The anti-patterns list. It was not observed on a sample of weak sites.
- Content changes over time. Dated items such as Budget 2026 and the toll cap are as of the fetch date.

## Verification

Re-checked on 2026-11-16 by a separate verifier. All 9 pages were re-fetched with curl (desktop User-Agent, no JavaScript), and each returned 200. Quotes were matched in code after normalising case, whitespace, punctuation and curly quotes.

**Evidence quotes: 20 of 20 confirmed.** 19 were found in the visible page text. The Canada.ca meta-description quote was found in the raw HTML (`<meta name="description">`), as the section says. No quote was removed.

**Inline examples confirmed:** every H1 quoted in pattern 1; the top-task block names ("Popular on GOV.UK", "Most requested", "How do I ...", "Popular pages"); the topic straps; "Is this page useful", "Did you find the information you were looking for", "From: Employment and Social Development Canada", "Page details 2026-11-13" (Canada.ca homepage; the EI page shows 2026-10-09), "Last published: 22 October 2026", "1-844-USAGOV1", the link labels "Get or renew a passport" (USA.gov), "Submit your EI report" (Canada EI page), "Renew rego" and "Check your State Pension forecast"; the Service NSW "Listen" first link; the gov.sg agency banner ("A Singapore Government Agency Website", "How to identify"); USWDS on USA.gov; Isomer/Next.js on gov.sg; australia.gov.au redirecting to my.gov.au/en/services; life.gov.sg returning about 2.6 KB.

**Design claims confirmed:** exactly one `<h1>` and `lang` on `<html>` on every fetched page; 4 to 14 `<img>` per homepage; inline SVG counts of 13 (GOV.UK) and 53 (gov.sg); no carousel/slider class and no autoplay video; no exclamation marks in visible text. GOV.UK CSS (407 KB re-fetched) has 68 distinct 6-digit hex colours, #0b0c0c used 359 times, and "GDS Transport", arial, sans-serif in about 198 declarations. USA.gov CSS has Source Sans Pro and Merriweather as the top stacks and #1b1b1b and #1a4480 as the top colours.

**Corrected:**
- Pattern 1: gov.sg's homepage H1 was "National Day Rally 2026", so it also breaks the "homepage H1 states the site's purpose" claim. The claim now covers GOV.UK and USA.gov only.
- Pattern 12: added the two observed exceptions (Service NSW "Welcome" H1, gov.sg "Read more about NDR 2026" link).
- Canada.ca colours: the most used hex in theme.min.css is #6f6f6f grey, not #26374a. Navy and link blue are the next two.
- Link counts: re-measured at 63 to 107 `<a>` elements per homepage, not 37 to 106.
- Skip link: on GOV.UK the first `<a>` in source order is a link inside the hidden cookie banner. The claim now says "first focusable link", and the gov-skip-link check now skips `hidden` subtrees. Without that, the check fails on GOV.UK itself.
- gov-top-tasks: Service NSW's "Popular pages" is a tab `<button>`, not an H2/H3, so the check as written missed one of its own exemplars. The check now also matches tab labels.
- gov-you-voice: "3.75 to 15" did not follow from the ratios in pattern 4 (20:4 = 5, 27:5 = 5.4, 14:3 = 4.7, 15:0 has no finite ratio). Replaced with the actual figures. The 1.5 threshold stands.
- gov-concrete-facts: noted that the phone regex cannot match "1799" or "1-844-USAGOV1", the phone examples cited in pattern 9.

**Not reproduced (left as stated, method-dependent):** the sentence-length figures (7.6 to 15.0 average, 33-word maximum) and the exact you:we counts. A rough re-count that split `<p>` text on `[.!?]` gave different numbers, because decimals such as "£13.50" and unpunctuated lists change the split. The direction held: "you" outnumbers "we" on every service page, and gov.sg explainers is the exception. The #1d70b8 and #ffdd00 roles in GOV.UK CSS and the Service NSW font were not re-checked.
