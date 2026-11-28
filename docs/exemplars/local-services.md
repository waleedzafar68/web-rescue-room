# Exemplar playbook: Local service businesses

Category key: `local-services` (clinics, trades, restaurants, salons/spas, law and accounting firms).
Consumer: the benchmark coach agent. Each check below can be computed in code from fetched HTML and headers. The coach adds the recommendation wording.
Fetched 2026-11-16 with curl (desktop Chrome UA, no JS execution). Everything below comes from those raw HTML responses.

## Sites

| # | Site | Sub-type | Pages fetched (status) | Why exemplary |
|---|------|----------|------------------------|---------------|
| 1 | Tend Dental, https://www.hellotend.com/ | Clinic (multi-city dental studios) | Home (200), /site/studios/flatiron (200) | The headline promises a feeling, and every block under it is concrete: review count, hours, insurers, named reviewers with neighbourhoods. Per-studio pages carry `Dentist` schema with hours. |
| 2 | Heyday, https://www.heydayskincare.com/ | Salon / spa (facial studios) | Home (200), /pages/the-essential-facial (200) | It proves claims with numbers (training hours, facial count, rebooking rate, review share). The service page states duration and steps in plain words. |
| 3 | Parker & Sons, https://www.parkerandsons.com/ | Trades (HVAC, plumbing, electrical, Phoenix) | Home (200), /plumbing/plumbing-repair (200) | Typical home-services trust stack done fully: years in business, review volume, availability, no-surcharge pricing, credentials, warranties, real team photos. |
| 4 | Romano Law, https://www.romanolaw.com/ | Law firm (multi-office) | Home (200), /business/flat-rates/ (200) | It leads with the pricing model (flat rates), which addresses the main fear people have about lawyers. Plain-language purpose and values, named attorneys, office addresses as text. |
| 5 | Zuni Café, https://www.zunicafe.com/ | Restaurant (single location, San Francisco) | Home (200), /history/ (200) | One page answers every visitor question: address, hours, reservation rules, holiday closures, named chefs and dishes, awards with years. Every image alt names a person or a dish. |

Fetch log for candidates I rejected (none of their content is used):
- russanddaughters.com (200): the homepage is mostly navigation, with too little body copy to analyse.
- tartinebakery.com (200) and rudysbarbershop.com (200): their copy is mainly brand mood and product grid, weaker than the chosen five.
- bonneyplumbing.com (200, redirects to bonney.com): the hero is image-only with no H1. Kept only as an anti-pattern observation. [unconfirmed: fetch failed] On re-fetch during verification, bonney.com returned HTTP 520, so none of the Bonney observations below could be rechecked.
- silaservices.com (200): B2B acquirer of trades firms, not a consumer service.
- kruzeconsulting.com (200): startup CPA, national rather than local.
- zingermansdeli.com: 403, Cloudflare challenge page.
- goettl.com: 403.

## Content patterns

1. **The first screen says what, where and how to book.** Tend shows a benefit H1, a one-sentence subhead that names the barrier ("6 months or 6 years"), then `Book Now` and the phone number beside it. Parker's title tag carries service and city ("Air Conditioning Phoenix - HVAC, Plumbing & Electrical"). The Tend studio page title is "Dentist in New York, NY". Every exemplar except Heyday has a `tel:` link. Heyday is booking-led instead (`Book a Facial` and `Manage Appointments` in the header).
2. **Headlines are short. The specifics go in the line below.** H1 lengths: Tend 7 words, Romano 7, Parker 5, Heyday 5 (a promo: "$30 off your first facial"), Zuni no visible H1. The strongest pattern is a short H1 followed by a subhead carrying the number, the barrier or the place. Parker's H1 ("We're Not Your Average Joe!") is the weakest of the five because it does not name the service. Its subhead does.
3. **Proof is a number with a source.** "Over 8,000 five star reviews" (Tend). "477 Google Reviews" with a 4.4 average (Tend Flatiron). "More Than 15,000 People" reviewing on Google (Parker). "92% of reviews are 5 stars" and "80% of returning clients request the same Esthetician" (Heyday). James Beard awards with years (Zuni). Tenure as a year: Parker "Since 1974", Zuni "1979", Romano "©2005 – 2026".
4. **Testimonials carry a name plus a locality or role.** Tend: first name, initial and studio neighbourhood ("Claire C Hells Kitchen"). Parker: "Rene K.". Romano: full names, one with organisation. Zuni has no testimonials and relies on awards and named staff instead.
5. **Real people are named.** Dentists in reviews ("Dr. Johnny Kim"). Chefs and wine director by name on Zuni. Attorneys under "Meet the Team" on Romano. Heyday links "Our Estheticians" in its navigation.
6. **Price or the pricing model is stated, or the fear of price is defused.** Romano: flat rates, "abolish the billable hour". Parker: "No Extra Charge for Nights, Weekends, or Holidays", plus financing and warranties. Heyday: an exact offer and "Pricing varies by studio". Tend: "Most major PPO insurance accepted", "Flexible financing", insurer logos.
7. **Practical facts are given as text.** Street addresses (Romano lists 10 offices, Zuni 1658 Market Street, Parker its service-area cities in schema). Day-by-day hours (Tend studio, Zuni). Booking rules (Zuni: 60-day window, parties of seven or more call).
8. **Voice is "we" plus "you", in plain language.** Approximate counts over homepage paragraph text: Tend we 35 / you 21, Parker 27 / 13, Romano 20 / 17, Heyday 9 / 18, Zuni 22 / 1 (a restaurant describes itself). Estimated Flesch-Kincaid grade: Parker 6.6, Tend 7.8, Heyday 9.0, Romano 11.6, Zuni 12.6. Clinics, trades and salons sit at grade 9 or below. Law and fine dining tolerate about grade 12.
9. **Calls to action are verb plus object.** Examples: "Book Now", "Book a Facial", "Schedule Your Appointment", "BOOK ONLINE", "Call or Schedule Your Service Online!". Weak labels such as "Learn more" appear only on secondary links.
10. **Navigation is labelled in customer words.** Tend: service names, then city names under Locations, then Payment & Financing and Insurance. Heyday: "Facials", "Locations", "Why Heyday", "Membership". Labels are 1 to 3 words and name services or places, not internal jargon. Romano is the outlier, with more than 140 practice-area links in its menu (`SiteNavigationElement` appears 141 times in its schema). That breadth suits SEO, not people.
11. **What exemplars avoid:** unsupported superlatives, stock "solutions" language, and a hero that is only a picture. When Parker says "Voted #1", the claim carries a number ("14 Years in a Row"). Each superlative arrives with a number or a source.

## Design patterns

- **Real photography of the actual staff, premises and work, described in alt text.** Zuni: "Gilbert Pilgram, chef and owner of Zuni Café", "Alej, Zuni Café cook". Romano: "Domenic and Shaliz poses for the 2026 company shoot". Parker: "Tech and customer standing in kitchen", "Parker & Sons Team". Heyday: before/after images whose alt text states treatment count ("after six facials acne has been cleared up").
- **Alt-text coverage on homepages:** Zuni 20/20, Parker 29/29, Tend 34/39, Heyday 36/51, Romano 57/84.
- **Colour restraint where measurable from inline CSS:** Tend 1 distinct hex value, Parker 3. Romano's Divi build carries 177 (a theme-builder artefact). Most colour lives in external stylesheets I did not fetch, so this is a weak signal.
- **Type pairing is small:** Romano uses Playfair Display (serif headings) with IBM Plex Sans and Poppins. Zuni uses Crimson Text serif. Heyday loads Inter from Google Fonts. Tend's fonts sit in external CSS (not inspected).
- **Logos are used as trust strips, not decoration.** Tend shows insurers (Aetna, Anthem) and press (Business Insider). Parker shows awards and BBB. Romano shows Super Lawyers, Martindale-Hubbell, Avvo, BBB and Inc 5000. These sit below the fold, after the offer.
- **Structured data is used for local discovery.** Tend emits `Dentist` with `PostalAddress`, `GeoCoordinates` and `OpeningHoursSpecification` per studio (33 studios). Parker emits `PostalAddress` and `City` areaServed (29 cities). Romano and Zuni emit only generic `WebPage`/`WebSite` schema, a gap even among exemplars.
- **Density:** Zuni and Romano are long single pages of text. Tend and Parker use repeated short blocks (icon + 3-word label lists such as "Evening & Saturday hours", "Same day appointments"). All five keep one primary CTA style repeated throughout.

## Detectable checks

Thresholds are taken from the five exemplars. "First screen" means the first H1 plus the next 60 words of body text in DOM order. `{x}` is a value code fills in.

| id | Check | How code detects it | Recommendation template (owner-facing) |
|----|-------|---------------------|----------------------------------------|
| LS01 | Headline exists as real text and is 12 words or fewer | First `<h1>` text is non-empty and has 12 words or fewer. Fail if missing, empty, or the hero is only `<img>` | "Your top headline is {state}. Put one short line of real text at the top saying what you do, like '{service} in {city}', so customers and Google can read it." |
| LS02 | Service and place named early | `<title>` or first screen contains a service keyword (from a category lexicon) AND a locality (from the page's JSON-LD address, a `PostalAddress`, or a US-state/ZIP or city regex) | "Visitors and search engines can't tell where you work. Add your town to your page title and headline, for example '{service} in {city}'." |
| LS03 | Tap-to-call or book in first screen | An `<a href="tel:">` or a link whose text matches /book\|schedule\|reserve\|appointment/i appears in the header or first screen | "Make the next step one tap: put a clickable phone number ({phone}) or a 'Book now' button at the top of the page." |
| LS04 | CTA labels are verb plus object | Collect `<a>`/`<button>` labels styled as buttons or in the header. Pass if the primary label matches /^(book\|schedule\|call\|reserve\|get\|order)\b/i. Flag "Submit", "Click here", "Learn more" as the primary label | "Your main button says '{label}'. Say what happens instead: 'Book a cleaning', 'Get a free quote', 'Reserve a table'." |
| LS05 | At least one concrete number in the first screen | Regex for digits, $, %, a year, or "24/7" in the first screen | "Add one real number near the top: years in business, number of reviews, response time, or a starting price. Numbers are believed; adjectives are skipped." |
| LS06 | Review volume or rating stated as a number | Regex /\b[\d,]{2,}\+?\s*(five[- ]star\s*)?(google\s*)?reviews\b/i or /\b\d\.\d\s*(average\|stars?\|rating)/i or /\d+%\s*of\s*(our\s*)?reviews/i or /\b(more than\|over)\s+[\d,]{3,}\b[^.]{0,120}\breview/i (the last alternative is needed for Parker's "More than 15,000 of them have taken time out ... to write a review") | "If you have good reviews, show the count and rating ('{n} Google reviews, {r} average') instead of just saying customers love you." |
| LS07 | Testimonials carry a name and a locality or role | Quoted or review blocks (`blockquote`, or `<p>` of 15+ words followed within 2 siblings by a short line matching /^[A-Z][a-z]+ [A-Z]([a-z]+\|\.)?([\s,-]+[A-Z][\w -]*)?$/ or "Name, Role"; this accepts "Claire C Hells Kitchen", "Rene K." and full names such as Romano's "Erin Bauwens") | "Your testimonials have no names. Ask permission to show first name, last initial and neighbourhood or job (for example 'Maria G., Midtown')." |
| LS08 | Superlatives come with proof | Sentences containing /#1\|best\|top-rated\|leading\|unbeatable\|premier\|world-class/i must also contain a digit or a named source (award, publication, platform). Count unsupported ones | "You say '{phrase}' without proof. Back it up ('Voted best plumber by {source}, {year}') or replace it with a fact." |
| LS09 | Address shown as text | Regex for street number + street word (St\|Ave\|Drive\|Blvd\|Road\|Suite) and/or ZIP/postcode in body or footer text, not only in an image or map iframe | "Write your full address as text on the page so people (and Google) can find you. A map alone isn't enough." |
| LS10 | Opening hours shown as text | Regex for day names or ranges (Mon–Fri) adjacent to time patterns (\d{1,2}(:\d\d)?\s*(am\|pm)), or `openingHours`/`OpeningHoursSpecification` in JSON-LD | "List your opening hours on the page ('Mon–Fri 8am–5pm'). It's one of the first things people look for." |
| LS11 | LocalBusiness structured data | JSON-LD `@type` in schema.org LocalBusiness subtypes (Dentist, Restaurant, Plumber, LegalService, HairSalon, AccountingService, MedicalClinic, HVACBusiness…) with `address` and `telephone` | "Add a small 'LocalBusiness' code block with your name, address, phone and hours; it helps you show up in local Google results and maps." |
| LS12 | Credentials or licence stated | Regex /licen[sc]ed\|license\s*#\|certified\|board[- ]certified\|insured\|bonded\|award\|since (19\|20)\d\d\|\d+\+? years/i in body text | "Tell people why they can trust you: licence number, certifications, or how many years you've been serving {city}." |
| LS13 | Pricing signal present | Regex for $ amounts, "flat rate", "free (estimate\|consultation\|quote)", "no extra charge", "financing", "insurance accepted", "pricing varies" | "Price is the question everyone has. Give a starting price, a free-quote promise, or say which insurance and payment plans you take." |
| LS14 | Real people named | Regex /\bDr\.\s[A-Z]\|meet (the\|our) (team\|dentists\|doctors\|attorneys\|stylists\|estheticians\|chef)/i, or img alt containing a capitalised personal name + role word | "Show the people who'll actually serve customers: names, a photo, one line each. People choose people." |
| LS15 | Body copy readable | Flesch-Kincaid grade on deduplicated `<p>` text (sentences 3+ words). Target 9 or below for clinics, trades and salons, 12 or below for law, accounting and fine dining | "Your text reads at grade {g}. Shorter sentences and everyday words ('fix' not 'remediate') will keep more visitors reading." |
| LS16 | Image alt coverage | `img[alt]` non-empty / all `img`. Target 80% or more (exemplar median 87%, range 68–100%) | "{n} of your images have no description. Add a short alt text ('Our technician fixing a water heater'); it helps blind visitors and search." |
| LS17 | Hero offer not baked into an image | No H1 text AND (img alt or filename in the first 5 images matching /\$\d\|% off\|offer\|special\|sale/i) | "Your main message is inside a picture, so phones, screen readers and Google can't read it. Put the offer in real text over or beside the image." |
| LS18 | Navigation labels plain and bounded | Top-level nav items 7 or fewer, each 3 words or fewer. Flag jargon labels (/solutions\|offerings\|synergy\|ecosystem/i). Flag menus over 60 total links | "Name your menu items the way customers ask: '{examples}'. Keep the top menu to about 7 items." |

## Anti-patterns

Common in weak local-service sites. Exemplars show some of them in mild form, as noted.
- **Hero is a banner image or carousel with no text H1.** Observed on bonney.com: offer graphics such as a "$49" furnace tune-up exist only as image alt text, and the H1 is absent. [unconfirmed: fetch failed]
- **A clever headline that does not name the service.** "We're Not Your Average Joe!" (Parker) works only because the subhead and title fix it.
- **Unsupported superlatives:** "#1", "unbeatable service", "top quality", "best in town" with no number or source. The bonney.com meta description reads "your #1 Home Services provider ... with unbeatable service". [unconfirmed: fetch failed]
- **Vague filler copy:** "With so many ways to serve you…the adventure just keeps getting better and better!" (bonney.com H2 copy). [unconfirmed: fetch failed] It says nothing about the services.
- **Testimonials with no name, or star graphics with no count or source.**
- **Phone number as plain text or inside an image, not a `tel:` link.** Hours and address only in a map embed or PDF menu.
- **Promo-first H1 replacing the description of the business** (Heyday's H1 is a discount). This is acceptable for a known brand but risky for an unknown local business.
- **SEO menu sprawl:** hundreds of practice or service links in the main nav (Romano: 141 `SiteNavigationElement` entries).
- **Missing LocalBusiness schema** even on otherwise good sites (Romano, Zuni).
- **Live operational notices left in place.** Bonney shows a phone-outage notice ("We're currently experience problems with our call center phone lines"), with its typo, in the page footer. [unconfirmed: fetch failed]
- **Stock photos of generic smiling people instead of the real team and premises.** Template copy ("We are committed to excellence", "Your trusted partner") belongs to the separate AI-slop detector, which should not double-count it here.

## Evidence quotes

Every quote below was checked as an exact substring of the fetched page text (20 quotes in total, at most 4 per site).

| Site | URL | Quote |
|------|-----|-------|
| Tend | https://www.hellotend.com/ | "Look forward to going to the dentist" |
| Tend | https://www.hellotend.com/ | "Whether it’s been 6 months or 6 years, we make it easy to get back to the dentist with no judgment, ever." |
| Tend | https://www.hellotend.com/ | "Over 8,000 five star reviews" |
| Tend | https://www.hellotend.com/site/studios/flatiron | "477 Google Reviews" |
| Heyday | https://www.heydayskincare.com/ | "Our licensed Estheticians deliver results backed by 100 hours of advanced Heyday training and over 1 million Heyday facials under their belts." |
| Heyday | https://www.heydayskincare.com/ | "92% of reviews are 5 stars, and the transformations speak volumes." |
| Heyday | https://www.heydayskincare.com/ | "Book your first Essential Facial and see what your skin’s been missing. Pricing varies by studio." |
| Heyday | https://www.heydayskincare.com/pages/the-essential-facial | "Each 50-minute treatment starts with a skin analysis" |
| Parker & Sons | https://www.parkerandsons.com/ | "We're Not Your Average Joe!" |
| Parker & Sons | https://www.parkerandsons.com/ | "We show up on time. We fix it right. And we treat your home like it’s our own." |
| Parker & Sons | https://www.parkerandsons.com/ | "What More Than 15,000 People Are Saying" |
| Parker & Sons | https://www.parkerandsons.com/plumbing/plumbing-repair | "No Extra Charge for Nights, Weekends, or Holidays" |
| Romano Law | https://www.romanolaw.com/ | "Premium Legal Services. Proactive Counsel. Flat Rates." (H1; line breaks rendered as spaces) |
| Romano Law | https://www.romanolaw.com/ | "To demystify law. To help our clients find calm. To ignite growth and success by reducing legal stress." |
| Romano Law | https://www.romanolaw.com/ | "We follow up with them, before they follow up with us." |
| Romano Law | https://www.romanolaw.com/business/flat-rates/ | "Romano Law is on a mission to abolish the billable hour." |
| Zuni Café | https://www.zunicafe.com/ | "Zuni Café won the James Beard Foundation Award for ‘Outstanding Restaurant’ in 2003 and ‘Outstanding Service’ in 2018." |
| Zuni Café | https://www.zunicafe.com/ | "Some of our classics include house-cured anchovies, Zuni Caesar salad, and our Zuni roast chicken for two." |
| Zuni Café | https://www.zunicafe.com/ | "We take reservations up to 60-days in advance." |
| Zuni Café | https://zunicafe.com/history/ | "Zuni Café was founded in 1979, by Billy West – “with a huge heart and exactly ten thousand dollars.”" |

## Not verified

- I did not check any design-award gallery or case study. The sites were chosen on the strength of their fetched content alone.
- Nothing was rendered visually: no screenshots and no JS execution. Above-the-fold position is inferred from DOM order. Client-rendered blocks, such as Tend's carousels and Heyday's sections, may appear in a different order on screen.
- External CSS was not fetched, so colour counts and font lists cover inline CSS and font links only. Tend's typefaces are unknown.
- Reading-level grades and we/you counts are rough: a homemade syllable counter run over deduplicated `<p>` text. Customer reviews are included where they sit in `<p>` tags.
- Review counts, awards and "since" years are the sites' own claims, not checked against Google, the James Beard Foundation or licence registries.
- Thresholds (12-word H1, grade 9, 80% alt coverage, 7 nav items) are derived from 5 sites, not from a measured population.
- Bonney observations come from one homepage fetch on 2026-11-16. The outage notice may be temporary.

## Verification

Re-fetched 2026-11-16 with curl (desktop Chrome UA, no JS) by a separate verifier. All 10 exemplar URLs returned 200. bonney.com and bonneyplumbing.com returned 520.

Evidence quotes: 20 checked, 20 confirmed. Each was matched against the fetched HTML after stripping tags and normalising whitespace, quotes and punctuation. None were removed.

Claims confirmed against the fetched HTML:
- H1s: Tend "Look forward to going to the dentist" (7 words). Heyday "$30 off your first facial" (5). Parker "We're Not Your Average Joe!" (5). Romano's 7-word H1. Zuni's `<h1>` is empty.
- Titles: Parker "Parker & Sons – Air Conditioning Phoenix - HVAC, Plumbing & Electrical". Flatiron "Tend Dental Flatiron | Dentist in New York, NY".
- `tel:` links: Tend, Parker, Romano and Zuni have them. Heyday has none.
- Alt coverage: Tend 34/39, Heyday 36/51 (6 images have no alt and 9 have an empty one), Parker 29/29, Romano 57/84, Zuni 20/20. The median of 87% and the 68–100% range hold.
- Schema: Tend has 33 `Dentist` entries. Parker has 29 `City` areaServed entries. Romano has 141 `SiteNavigationElement` entries. Romano and Zuni have no LocalBusiness type of any kind.
- Romano: 10 office addresses with ZIP codes. "Meet the Team" with named attorneys. Full-name testimonials, including "Kelly Watson -DHS- Baltimore City". Trust logos for SuperLawyers, Martindale-Hubbell, Avvo, BBB and Inc 5000. Fonts Playfair Display, IBM Plex Sans and Poppins. "©2005 – 2026". The CTAs "Schedule Your Appointment" and "BOOK ONLINE".
- Parker: "in business since 1974". "Voted #1 by Consumers 14 Years in a Row!". "Rene K.". "Call or Schedule Your Service Online!". The alt texts as quoted.
- Tend: "Most major PPO insurance accepted". "Flexible financing". Aetna, Anthem and Business Insider. "Claire C Hells Kitchen". "4.4 average rating". "Evening & Saturday hours" and "Same day appointments". One inline hex colour.
- Heyday: the "80% ... of returning clients request the same Esthetician" text, split across tags. Nav labels "Our Estheticians", "Why Heyday", "Membership", "Book a Facial" and "Manage Appointments". The before/after alt text.
- Zuni: 1658 Market. Hours by day. "parties of seven or more". The alt texts as quoted. Crimson Text.

Corrections made:
- LS06: the original regexes did not match anything on Parker's homepage, even though pattern 3 cites Parker's review volume as an exemplar. Added the alternative /\b(more than|over)\s+[\d,]{3,}\b[^.]{0,120}\breview/i, which matches Parker's text.
- LS07: the original name regex failed on full names such as "Erin Bauwens", yet pattern 4 credits Romano's full-name testimonials. Widened it to accept a full surname and a trailing role or place. Known side effect: the new regex also matches two-word title-case labels such as "Book Now", so the "short line after a 15+ word paragraph" condition must stay.
- Bonney: the 520 response meant none of it could be rechecked. Its rejected-candidate entry and the four anti-pattern observations that quote it are marked "[unconfirmed: fetch failed]".

Not rechecked:
- The we/you counts and Flesch-Kincaid grades.
- Parker's 3 inline hex colours.
- Heyday's use of the Inter font.
- Tend's position of `Book Now` next to the phone number on screen.
- The number of top-level navigation items on any site.

Known check outcomes on the exemplars themselves, not errors:
- Romano fails LS02, because its title and first screen name no locality.
- Romano and Zuni fail LS11.
- Zuni fails LS01.
- Heyday (71%) and Romano (68%) fall below the 80% LS16 target.
