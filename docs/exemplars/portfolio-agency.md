# Exemplar playbook: Portfolios, studios and agencies (`portfolio-agency`)

Built offline on 2026-11-16 from plain HTTP fetches (curl, desktop Chrome user agent, no JavaScript execution). This mirrors what the Web Rescue Room fetcher sees, so anything rendered only by client-side JS is absent here too. Metrics marked "heuristic" come from a small script (sentence split, vowel-group syllable count, Flesch-Kincaid formula) and are directional only.

## Sites

| # | Site | Pages fetched (HTTP 200) | Why exemplary |
|---|------|--------------------------|---------------|
| 1 | Pentagram | https://www.pentagram.com, https://www.pentagram.com/about | Most-cited independent design consultancy; homepage is a dense, server-rendered work index where every project has a one-line plain description. |
| 2 | IDEO | https://www.ideo.com (also fetched /about, not analysed) | Defined "human-centered design"; homepage pairs a one-sentence offer with outcome-titled case studies and six named, role-attributed testimonials. |
| 3 | Metalab | https://metalab.com, /work, /what-we-do, /about (/services = 404) | Product-design studio known for Slack's original UI; shortest possible headline plus client-name proof. Much of its UI is JS-rendered, so it doubles as a test of what a server fetch can miss. |
| 4 | Instrument | https://www.instrument.com, https://www.instrument.com/about | Large independent digital agency; uses hard stats (years, headcount, offices), a long client roster and an explicit "Start a Project" path. |
| 5 | Brittany Chiang | https://brittanychiang.com | One of the most-copied personal developer portfolios (its older version is a template with thousands of GitHub forks); a single-person model that a freelancer can actually copy. |

Rejected: workco.com fetched 200 but is a Michigan coworking space, not the agency Work & Co (work.co). Not used.

## Content patterns

1. **The offer fits in one short line, and the role or discipline is named.** Metalab's h1 is 3 words, Brittany Chiang's tagline is 8, Instrument's lead line is 9. IDEO's server-rendered h1 is the single word "Human-centered" (the rest of the phrase is not in the h1 markup), backed by an 18-word sentence that says what they make. Pentagram's offer lives in the title and meta description; its on-page h1 is only the logo name.
2. **Every case study gets a title and a one-sentence plain description** naming the deliverable, the client type and often a place: identity, packaging, signage, industrial design, for whom, where. Pentagram does this for every tile; Metalab and IDEO do the same on their work lists. Nobody uses "Project 1" or image-only tiles in the server HTML.
3. **Outcomes, not adjectives, in case headlines.** IDEO titles its cases by result ("Better sales, less waste", "Accelerating the future of air travel") with the client name as a tag. Metalab states what changed ("over a dozen new features", "conversion and cart performance").
4. **Proof is named.** Clients are named in text (Instrument lists 20+ brands; Metalab names Slack and Google in its meta description; Brittany Chiang names Klaviyo, Apple, Harvard Business School). IDEO's six testimonials each carry a person's name, title and company. No anonymous "Happy client" quotes appear on any of the five.
5. **Concrete numbers anchor credibility:** founding year ("Since 2006"), tenure ("more than 20 years", "Nearly 40 years"), headcount ("350+ Employees"), partners (24 / 23), adoption ("100k+ Installs", "6k+ stars"), research size ("100 of the world's largest companies").
6. **Voice is first person, matching size.** Studios use "we" (IDEO 62 we/our/us vs 3 you; Instrument 23 vs 0). The solo portfolio uses "I". None of them switches to "you"-led marketing copy on the homepage; the reader is addressed mainly in CTAs.
7. **Reading level is high but sentences stay mid-length** (heuristic): 14 to 20 words per sentence on most pages, FK grade 8.4 (Instrument about) to 15.3 (Pentagram about). The headline layer is short and plain even when the body is dense. For a small-business audience, aim for the short end.
8. **Navigation labels are one plain word.** Pentagram: Work, About, News, Contact, Archive. Instrument: Work, Services, About, Careers, Latest, Contact. Brittany Chiang: About, Experience, Projects. No clever labels like "Our Universe" or "Magic".
9. **Work is browsable by discipline and sector.** Pentagram (16 disciplines, 18 sectors), Metalab (Startup, AI, Finance, SaaS and others) and Instrument (brand, marketing, product) all filter the portfolio, which tells a visitor "they have done work like mine".
10. **The contact action is specific and visible.** IDEO "Say hello" (header) and "Ask us for references"; Instrument "Start a Project", plus separate routes for press and jobs; Pentagram publishes a new-business email per office; Metalab exposes contact@ in HTML. The weak point is Brittany Chiang's page, which has social links and a résumé PDF but no email or contact link in the server HTML.
11. **Locations are stated.** Pentagram lists partner cities and office emails; IDEO lists five studios; Instrument says "Portland. New York. Remote."; Metalab lists its team cities.
12. **Freshness is visible.** Dated news items (Pentagram Nov 2026, Instrument "Latest"), current footer years (© 1972 – 2026, © 2026), and a dated writing list (Brittany Chiang 2019 to 2026).
13. **What they avoid:** stock-photo people, pricing tables, countdown banners, "full-service" or "results-driven" lists, and anonymous review stars. Even exemplars slip into template phrasing: Instrument's "where creativity meets technology" is the kind of line the slop detector should still flag.

## Design patterns

Observed from server HTML and the main linked stylesheet of each site. Layout, spacing and above-the-fold composition were not seen (no rendering).

- **One sans-serif family carries the site, sometimes with one serif display for contrast.** Pentagram: Neue Haas with a Helvetica fallback. Metalab: Basis Grotesque Pro (114 declarations) with PP Eiko as display. Instrument: house Instrument Sans plus Instrument Serif and Serif Italic. Brittany Chiang: Inter only. IDEO is the outlier with four or more families (Manrope, Fhoscar, Fhphemister display, Poppins).
- **Colour restraint.** Distinct hex colours in the main CSS: Brittany Chiang 6, Instrument 8, Metalab 28, Pentagram 43, IDEO 77. The visible palettes are near-monochrome with one accent: IDEO uses lime #d9ff00 on dark #151f27, Brittany Chiang uses dark slate #0f172a, and Instrument uses soft pastel tints on white or black.
- **The work is the imagery.** Pentagram's homepage carries 207 images (162 JPG) and 26 videos of real projects. Metalab's work page has 182 images, mostly SVG (likely logos and UI), and IDEO uses 92 WebP images. No filenames reference stock libraries.
- **Density matches the business.** Pentagram is a very dense grid (1.19 MB of HTML). The solo portfolio is a single column of text with 9 images. Both work because every item is labelled.
- **Alt text is uneven even among exemplars.** Non-empty alt on img tags: Brittany Chiang 9/9, Pentagram 150/207, Metalab 81/182, IDEO 1/29, Instrument 0/10 (Instrument may use background images). This is an area where a small studio can beat the leaders.
- **Skip links appear on the more accessible sites:** "Skip to Content" (Brittany Chiang) and "Skip Navigation" (Instrument).

## Detectable checks

Each check runs on fetched HTML, headers and linked CSS only. "Exemplar rate" is how many of the 5 pass. A check with a low exemplar rate is a differentiator, not a baseline.

| id | Check (computed in code) | Exemplar rate | Recommendation template |
|----|--------------------------|---------------|-------------------------|
| offer_line_short | The first h1, or the first sentence of 6+ words in body text, is 12 words or fewer and contains a service or role noun (design, brand, identity, website, product, app, engineer, studio, agency, photography, interiors, and similar). | 4/5 (Pentagram's h1 is its logo) | "Your opening line is {n} words: '{text}'. The studios that win clients say what they do in under 12 words, like 'We make interfaces'. Try: 'We design {service} for {who} in {place}.'" |
| offer_in_title_meta | The title or meta description contains a service or role noun and is not just the business name. | 5/5 | "Search results show your page as '{title}'. Add what you do, for example '{name}: {service} studio in {city}'." |
| case_one_liners | At least 70% of work or project cards (links containing /work/, /project, /case, /portfolio) have a title plus 8 to 30 words of description. | 5/5 | "{k} of your {n} projects have no description. Give each one sentence covering what you made, for whom and where, like Pentagram's 'Visual identity and art direction for a company making … denim … in Aberteifi, Wales.'" |
| outcome_language | At least one case card or case heading contains a numeral or an outcome verb (cut, grew, increased, launched, reduced, boost, saved). | 3/5 (IDEO, Metalab, Instrument) | "Your projects describe what you made but not what changed. Add one result per project, such as 'cut inventory waste' or 'launched in 6 weeks'." |
| named_clients | At least 5 distinct client names appear in text (a "clients include" list, case titles, or logo alt text). | 5/5 | "Visitors can't see who you've worked for. List 5 or more client names in text, not only as logos, so search engines and screen readers can read them too." |
| attributed_testimonial | Every testimonial (blockquote or quoted text of 12+ words) has a person's name and a role or company within 200 characters. Skip this check when no testimonials exist. | 1/1 sites that show quotes (IDEO 6/6) | "Your testimonial from '{snippet}' has no name. A quote signed 'Jim Hackett, Former CEO, Ford Motor Company' persuades. 'Happy client' does not. Ask the client to approve their name and title." |
| hard_numbers | At least 3 numerals in prose that are not dates in the copyright line (years in business, team size, projects, installs). | 5/5 | "Add 2 or 3 facts with numbers, like 'Since 2006', '350+ people' or '120 homes designed', near the top of the page." |
| numbers_consistent | The same labelled stat (partners, years, employees, clients, projects) never shows two different values across the fetched pages. | 4/5 (Pentagram: 24 partners in the meta description, 23 on the About page) | "Your site says {a} on one page and {b} on another. Pick one figure and update every page, because mismatched numbers make careful buyers doubt the rest." |
| contact_path | The homepage has a link to /contact, a mailto: or tel: link, or a link labelled with start, project, enquire, hello or book. | 4/5 (Brittany Chiang: social links only) | "There's no direct way to contact you from your homepage. Add a 'Start a project' or email link in the header and footer." |
| specific_cta | The primary contact link text is not one of: Submit, Click here, Learn more, Read more, More info, Send. | 4/4 sites with a contact link | "Your main button says '{label}'. Name the next step instead: 'Start a project', 'Book a call' or 'Ask for references'." |
| plain_nav | The top navigation has 7 or fewer items, each label 1 to 2 words, drawn from a plain vocabulary (Work, Projects, Services, About, Contact, Journal, News, Careers). | 5/5 (Metalab's nav is JS-only, so the check is unscorable there) | "Visitors look for 'Work' and 'Contact'. Rename '{label}' to a plain word and keep the menu to 7 items or fewer." |
| work_filters | When the site has more than 12 projects, the work index offers a discipline or sector filter (buttons or links with category labels). | 3/3 large studios | "With {n} projects, let visitors filter by type, such as Branding, Web or Packaging, so they quickly find work like theirs." |
| location_stated | A city or region name appears in the body text or footer. | 5/5 | "Say where you are based ('Portland, New York, remote'). Local clients search by city and trust a real address." |
| freshness | Footer copyright year is the current year or the previous one, or the newest dated news or writing item is no more than 12 months old. | 5/5 | "Your site's newest date is {date}. Add a recent project or update the footer year so visitors know you're active." |
| alt_coverage | At least 80% of img tags have non-empty alt text. | 1/5 (only Brittany Chiang). Most big studios miss this | "{k} of {n} images have no description. Add short alt text naming the project, such as 'Packaging for Loka chai maker'. This helps blind visitors and Google, and most big agencies skip it." |
| type_restraint | Main stylesheet declares 3 or fewer distinct named font families, ignoring generic fallbacks and var() references. | 4/5 (IDEO uses 4 or more) | "Your site loads {n} typefaces. The best studios use 1 or 2, like Inter or Helvetica, which looks calmer and loads faster." |
| colour_restraint (low weight) | Main stylesheet has 30 or fewer distinct hex colours. | 3/5 | "Your stylesheet uses {n} colours. Settle on one dark, one light and one accent colour." |
| no_stock_imagery | No img src or srcset filename matches unsplash, shutterstock, istock, pexels, gettyimages, stock or adobestock. | 5/5 | "Some images look like stock photos ({file}). A portfolio sells your own work, so replace them with real project photos." |
| voice_matches_size (low confidence) | If only one person is named and there is no team or about-people section, flag when "we" outnumbers "I" by more than 3 to 1. | n/a | "You appear to work solo but write 'we'. Clients often prefer an honest 'I'. Brittany Chiang's 'I build accessible, pixel-perfect experiences' reads as confident, not small." |
| skip_link | The first focusable link's href starts with # and its text contains "skip". | 2/5 | "Add a 'Skip to content' link so keyboard users can jump past your menu." |

Generic or cliché phrasing ("creativity meets technology", "passionate team", "bring your vision to life") is out of scope here. Hand it to the existing slop detector rather than duplicating that check.

## Anti-patterns

Common on weak portfolio and agency sites. The exemplars show the opposite.

- An image-only grid: thumbnails with no project names or descriptions, which is invisible to search and to the fetcher.
- A headline of pure adjectives ("Creative. Bold. Different.") with no noun saying what is sold.
- An h1 that is only the logo or the business name (even Pentagram does this, but it can rely on its fame).
- Anonymous testimonials ("A happy client"), or star ratings with no source.
- Client logos shown only as images with no alt text, so the proof is invisible to code and search.
- "Full-service, results-driven, cutting-edge" service lists with no examples attached.
- Contact hidden behind a generic form labelled "Submit", or no contact route at all (common on solo portfolios).
- Stale signals: a 3-year-old copyright year, "Latest work" from years ago, a blog that stopped in 2021.
- Numbers that disagree across pages (team size, years, project counts).
- Stock photography of handshakes or laptops instead of the work itself.
- Many typefaces and colours (the "every page is a demo" effect).
- Key content (nav, contact, case text) rendered only by JavaScript, so link previews, search snippets and this tool see an empty page. Metalab's homepage HTML exposes only about 20 words of copy.

## Evidence quotes

Copied exactly from the fetched HTML (whitespace normalised). Each quote is 25 words or fewer, with at most 4 per site.

**Pentagram**
1. "Pentagram is the world’s largest independent design consultancy." (meta description, https://www.pentagram.com)
2. "Visual identity and art direction for a company making beautifully crafted premium denim from its family-run factory in Aberteifi, Wales." (https://www.pentagram.com)
3. "the owners of the business are the creators of the work and serve as the primary contact for every client." (https://www.pentagram.com/about)
4. "Our 23 partners are all practicing designers" (https://www.pentagram.com/about; the meta description of the same page and the homepage both say 24 partners)

**IDEO**
1. "We envision new businesses and brands, and we design the experiences and capabilities that bring them to life." (https://www.ideo.com)
2. "Better sales, less waste" (case heading, client tag H&M, https://www.ideo.com)
3. "Changing how people think is hard. Changing how an organization fundamentally operates is almost unimaginable. IDEO helped us do both." (attributed to Jim Hackett, "Former CEO, Ford Motor Company", https://www.ideo.com)
4. "For the 2026 IDEO IQ, we surveyed leaders from 100 of the world's largest companies about five core behaviors" (https://www.ideo.com)

**Metalab**
1. "We make interfaces" (h1, https://metalab.com)
2. "Since 2006, we’ve helped the most innovative startups and reputable brands design, build, and ship products worth talking about." (https://metalab.com)
3. "Odds are you’ve used a product we’ve built" (h1, https://metalab.com/what-we-do)
4. "Slack came to us in their very early days with a working prototype and a vision to become the new standard for corporate communication." (https://metalab.com/work)

**Instrument**
1. "We’re a digital-first design agency where creativity meets technology." (https://www.instrument.com)
2. "Select clients include: Nike, Google, Oura , ServiceNow, EA, Netflix, Spotify, Pinterest, Microsoft, Patagonia" (https://www.instrument.com, list continues)
3. "We've been doing it for more than 20 years with partners like Google, Spotify, Electronic Arts, ServiceNow, Uber, and ŌURA." (https://www.instrument.com/about)
4. "Designers who code. Developers who design. Strategy and craft in the same room." (https://www.instrument.com/about)

**Brittany Chiang**
1. "I build accessible, pixel-perfect experiences for the web." (https://brittanychiang.com)
2. "Currently, I'm a Senior Frontend Engineer at Klaviyo, where I work on our design system and help build new products, like Composer." (https://brittanychiang.com)
3. "An old portfolio site built with Gatsby with 6k+ stars and 3k+ forks" (https://brittanychiang.com)
4. "for clients including Harvard Business School, Everytown for Gun Safety, Pratt Institute, Koala Health, Vanderbilt University, The 19th News, and more." (https://brittanychiang.com)

UI labels such as nav items and CTA text ("Say hello", "Start a Project", "Ask us for references", "Skip to Content") are recorded above as interface strings, not prose quotes.

## Not verified

- Visual layout, above-the-fold content, spacing and motion were not seen. No screenshots or PageSpeed runs were made, so "first screen" means first in the HTML source.
- Metalab's navigation, case-study detail and most homepage content are JS-rendered and absent from the fetched HTML. Its patterns rest on /work and /what-we-do text.
- https://metalab.com/services returned 404. https://www.ideo.com/about was fetched but not analysed.
- Whether images are photography or renders was inferred from file extensions and counts only. Images were not viewed.
- Reading-level, sentence-length and we/you counts are heuristic. They include case-card fragments and testimonials, and Metalab /work could not be scored (no sentence punctuation in its markup).
- Font and colour counts come from one main stylesheet per site. Other stylesheets, inline styles and Tailwind utility colours (Brittany Chiang) are not counted.
- Which Pentagram figure (23 or 24 partners) is current was not checked.
- The exemplar rates in the checks table were computed by hand from these fetches, not by the production check code. Re-run them once the checks are implemented.

## Verification

Re-fetched on 2026-11-16 with curl (desktop Chrome user agent, no JS). All 9 tagged URLs returned HTTP 200: pentagram.com, pentagram.com/about, ideo.com, metalab.com, metalab.com/what-we-do, metalab.com/work, instrument.com, instrument.com/about, brittanychiang.com.

- Evidence quotes: 20 of 20 confirmed verbatim on their tagged page (whitespace, entity and curly-quote differences only). Pentagram quote 1 sits in the homepage meta description and og:description, as tagged. None removed.
- Pentagram partner count: confirmed. The homepage meta says 24 partners, the /about meta says 24, and /about body text says 23 in two places.
- IDEO: confirmed 6 testimonials with role/company attributes (Jim Hackett, "Former CEO, Ford Motor Company", plus Teal Health, Intercorp, Mars Petcare, Kooth and Omada Health), the H&M tag, "Accelerating the future of air travel", "Nearly 40 years", "Say hello" and "Ask us for references".
- Metalab: confirmed the meta description names Slack and Google, contact@ in HTML, "over a dozen new features" and "conversion and cart performance" on /work, and the h1 "We make interfaces".
- Instrument: confirmed "Start a Project", "Skip Navigation", "350+ Employees", "Portland. New York. Remote." (on /about; the homepage carries it only in a JSON payload), "more than 20 years", and nav items Work, Services, About, Careers, Latest, Contact.
- Brittany Chiang: confirmed "Skip to Content", 9/9 images with non-empty alt, nav About, Experience, Projects, Apple (UI Engineer Co-op), "100k+ Installs", and no mailto: or /contact link in server HTML.
- Pentagram: confirmed nav Work, About, News, Contact, Archive, "1972 – 2026" in the footer, and mailto: links.
- Corrected: Instrument's lead line is 9 words, not 10. IDEO's h1 in server HTML is only "Human-centered", not the 2-word "Human-centered design". The "rotating second word" claim could not be verified without JS, so it was dropped.
- Detectable checks: each rate matches the evidence above. No check contradicts a confirmed fact.
- Not re-checked: font and hex-colour counts, image counts other than Brittany Chiang's, Pentagram's 16 disciplines and 18 sectors, the heuristic reading-level and we/you counts, and the dated news and writing items.
