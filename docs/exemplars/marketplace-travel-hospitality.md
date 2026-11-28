# Exemplar playbook: Marketplaces, travel and hospitality

Category id: `marketplace-travel-hospitality`
Fetched: 2026-11-16, plain HTTP GET (curl, desktop Chrome user agent, `Accept-Language: en-US`), no JavaScript run. This matches what the Web Rescue Room fetcher sees.
Consumer: the benchmark coach agent. Each check below is meant to be computed in code first; the agent only words the recommendation.

## Sites

| Site | Pages fetched (OK) | Why exemplary |
|---|---|---|
| Airbnb | https://www.airbnb.com/ (200), https://www.airbnb.com/host/homes (200), https://www.airbnb.com/aircover -> /help/article/3218 (200) | The best-known two-sided travel marketplace. It states the offer with hard numbers and spells out the limits of its guarantees. |
| Hipcamp | https://www.hipcamp.com/ (200), https://www.hipcamp.com/en-US/host (200) | A niche marketplace that names real places and real hosts, and puts a plain-English guarantee on the homepage. Most of its text is server-rendered. |
| KAYAK | https://www.kayak.com/ (200) | A travel search brand whose homepage leads with a search box, shows "from" prices on every deal link and answers the obvious questions in an FAQ. |
| Hostelworld | https://www.hostelworld.com/ (200), https://www.hostelworld.com/hostels/europe/spain/barcelona/ (200) | A hospitality marketplace for a defined audience. Every listing shows a rating, a review count, the distance and a "from" price. |
| Etsy | https://www.etsy.com/about (200). Homepage https://www.etsy.com/ returned 403 | The best-known marketplace for small makers. Its About page shows how a marketplace proves its scale and its mission in one screen. |

Swapped out: Booking.com (202 bot challenge on / and /index.en-us.html) and Marriott (403 on / and /default.mi). Also blocked, so not used: Tripadvisor, Expedia (429), Vrbo (429), Hilton, Hyatt, IHG, Four Seasons, GetYourGuide, Viator, Klook, Turo, Rover, eBay (403), Skyscanner (captcha) and Agoda (200 but an empty JS shell). Major hotel chains could not be fetched at all. The hotel voice is therefore inferred from marketplace listing pages, not from a hotel's own site.

## Content patterns

1. **The search box is the hero.** On Airbnb, Hipcamp, KAYAK and Hostelworld, the first interactive element is a Where / When / Who search ("Where to?", "Add dates", "2 campers", "Dates Guests"). The words around it are short and secondary.
2. **Headlines name the offer, and many name a place.** Examples are "Hostels in Barcelona", "Find the right flight from 100s of sites" and "Your home could make money on Airbnb". Hipcamp's H1 runs 14 words; the others run 5 to 11. Airbnb's homepage H1 is a visually hidden label, so its visible offer lives in the search box and the meta description.
3. **Numbers do the persuading.** Inventory counts appear in the meta description or first screen: Airbnb has 8 million rentals in 220+ countries, Hipcamp 500k campsites and 120,000 exclusive sites, KAYAK 41,000,000+ searches this week, and Etsy 45 million items, 1.9 million sellers and 31.7 million buyers. Adjectives such as "amazing" or "world-class" were not used in place of a number.
4. **Prices appear early, framed as "from".** KAYAK puts "$19+" on hotel links and "$117+" on route links. Hostelworld shows "From €18.25", with dorms and privates priced separately. Airbnb's listing data carries a total with its qualifier, such as "$876 for 2 nights" (the amounts change between fetches). The title tag can carry a price too ("Best Hostels in Barcelona from €14.00 | 2026").
5. **Ratings carry a count and a label.** Hostelworld uses score, word and count ("9.1 Superb (8608)"). Airbnb uses "4.97 out of 5 average rating" and a "Guest favorite" badge. A bare star graphic with no count does not appear.
6. **Places are named specifically.** Examples are "Yosemite California", "Marshall, North Carolina", "0.85km from city centre", "Siargao Island, Philippines" and "Flight Oakland - Portland (OAK - PDX)". Airbnb's section titles, held in the page's embedded data, are place-and-time based ("Stay in Richmond", "Available in Wintergreen next weekend").
7. **Guarantees are plain-English promises with the limits stated next to them.** Hipcamp's Weather Guarantee, Airbnb's AirCover and Hostelworld's "Free Cancellation & Flexible Booking" are each one sentence. Airbnb and Hipcamp state the exclusions right beside the promise ("It's not insurance", "subject to eligibility... and exclusions", "broken toaster").
8. **Testimonials are named and placed.** The Hipcamp host page pairs each quote with first names, property type and town ("Rick and Catherine... Marshall, North Carolina", "— Margaret & Dean, Hosts since 2016"). No anonymous "— Happy customer" quotes were seen.
9. **Voice is second person.** "You/your" outnumbers "we/our/us" on the homepages: Airbnb host page 58 to 7, KAYAK 46 to 7, Hipcamp 19 to 5. Etsy's About page is the exception (26 to 35), which suits an About page.
10. **Short, imperative or fragment copy.** Examples are "Meet your people. Book your bed. Join the chat. Make plans." and "More deals. More sites. One search." Paragraphs run 1 to 3 sentences. KAYAK puts its longer explanations into an FAQ at the bottom of the page.
11. **The CTA names the action.** Examples are "Become a host", "List your property", "Book now", "View list", "Ask about hosting" and "Join the Barcelona chat". Every exemplar with a supply side has a second-audience CTA ("Become a host", "List your property", "Hotel owners").
12. **Navigation labels are one or two words, and they are inventory nouns.** Airbnb uses Homes / Hotels / Experiences / Services. KAYAK uses Flights / Stays / Cars / Packages / Cruises. Etsy uses Shop / Sell / About / Help.
13. **Time-bound and seasonal hooks.** Examples are "Available tonight", "Available this weekend", "Cozy campsites prime for fall foliage", "Black Friday", and events with dates such as "19-22 Nov, 2026". All of these dates were current on the fetch date.
14. **What they avoid:** "Welcome to our website" headlines, unsourced superlatives, prices hidden behind "contact us", and anonymous reviews. Hipcamp's "#1 camping app" is the one bare superlative seen.

## Design patterns

Observed from the raw HTML and inline CSS only (no rendering):

- **One brand typeface.** Airbnb declares only "Airbnb Cereal VF" (system stack fallback). Hipcamp declares only "Calibre". Hostelworld pairs two faces (Poppins for display, Inter for text). KAYAK names "TT Hoves Variable" inline.
- **Neutral base and one accent.** Airbnb's most frequent inline colours are #000000, #ffffff and #222222, with a pink-red family as accent. KAYAK uses a near-black #192024 with an orange accent #ff690f. Hostelworld uses #121417 with a purple accent #7f32cd. Hipcamp uses earth tones (orange #ec5017, greens #4b7a70 and #3e543b, off-white #f3f2ef). Etsy About uses 4 distinct hex values in total.
- **Real photography, with descriptive alt text.** Hipcamp references jpg 194 times, and all 31 of its img tags carry alt text ("Tent pitched beneath a sprawling oak tree", "Host feeding hay to a llama"). Hostelworld's 94 img tags all carry alt text, usually the property name. Etsy's About page uses an illustration, so illustration works on mission pages, not on inventory.
- **Consistent corner radius.** Airbnb uses 8px 73 times. Hipcamp uses pill buttons (24px and 42px). Hostelworld uses a rem scale (1rem, 1.5rem, 2rem).
- **Dense but structured.** KAYAK and Hipcamp end with long link lists grouped under headings (states, parks, cities, airports). This serves SEO, and it sits below the fold under clear H2 or H3 labels.
- **Server-rendered first screen.** Hipcamp, Hostelworld and KAYAK ship their headings in the HTML. Airbnb ships only the nav, the search box and the meta description; its listings arrive as embedded JSON. A small business site whose hero is injected by JavaScript will look empty to crawlers and to this app.

## Detectable checks

Each check runs on the fetched HTML of the submitted site, or on the PSI screenshot where noted. "Hero" means the title, the meta description, the first H1, and the first ~150 words of body text in DOM order.

| # | Check | How code detects it | Recommendation template (small business owner) |
|---|---|---|---|
| 1 | Hero headline names the offer in 15 words or fewer | First visible H1 (fall back to the first H2 if the H1 is hidden or missing) has 15 words or fewer and contains an offer noun from a category lexicon (stay, room, suite, cabin, camp, tour, rental, hostel, hotel, book, rent, sell, shop) or a place name found in the page's schema.org address | Your top headline says "{h1}". Best-in-class sites say what you offer and where in one line, like "Hostels in Barcelona". Try: "{offer} in {town}". |
| 2 | Location stated in the first screen | schema.org `addressLocality` or `addressRegion`, or a town found in the footer address, also appears in the title, the meta description or the H1 | Guests search by place. Put "{town}" in your page title and top headline so they know at a glance that you are where they are going. |
| 3 | Booking or search action in the first screen | A form, input or button within the first ~25% of DOM whose label or placeholder matches /check.?in\|dates?\|guests?\|where\|book\|reserve\|availability/i | The best travel sites put "check dates" right at the top. Add a "Check availability" button above the fold that goes straight to your booking page, not to a contact form. |
| 4 | At least one visible price with a unit | Regex currency+number with a unit or qualifier: /(from\|\+\|per night\|\/night\|for \d+ nights?)/i near /[$€£]\s?\d/ | Leading sites show a "from" price everywhere (for example "From €18.25"). Add "Rooms from {currency}{n} per night" to your homepage so visitors don't leave to find out. |
| 5 | Two or more concrete numbers in the hero or meta description | Count of number tokens (digits, "k", "million", "+", "%") in the hero text is 2 or more, excluding phone numbers, years and prices | Swap adjectives for facts: "{n} rooms, {n} minutes from {landmark}, rated {score} by {n} guests" persuades more than "luxury" or "unforgettable". |
| 6 | Rating shown with a review count | Regex /\d(\.\d)?\s*(\/\s*(5\|10)\|out of (5\|10)\|stars?\|superb\|excellent)/i within 60 characters of /\(?\d[\d,]*\)?\s*(reviews?\|ratings?)?/; or schema.org `aggregateRating` with `reviewCount` | Show your score with its count, like "9.1 Superb (8,608 reviews)". A star graphic with no number reads as decoration. If you have Google or booking-site reviews, quote the score and count. |
| 7 | Testimonials carry a name and a place or date | For each block in quotation marks of 8 words or more, a capitalised name, "—" attribution or schema.org `Review.author` within 120 characters; flag author strings such as "Guest", "Customer", "Anonymous" or initials only | Your reviews are anonymous. Add the guest's first name and home town or stay month, like "Rick and Catherine, Marshall, North Carolina". Ask permission first. |
| 8 | Cancellation or guarantee stated in plain words | Text matches /free cancellation\|cancel(lation)? policy\|refund\|guarantee\|flexible booking/i on the homepage, or a homepage link whose text matches it | Hesitant bookers look for an exit. Add one line near your booking button, such as "Free cancellation up to {n} days before arrival", with a link to the full policy. |
| 9 | Guarantee limits stated nearby | If check 8 matches, look for /not (insurance\|included)\|subject to\|exclusions\|terms apply\|doesn.t (cover\|include)/i within 300 characters or on the linked page | Pair your promise with its limits in one sentence, as Airbnb does ("It's not insurance..."). Honest limits make the promise more believable. |
| 10 | Primary CTAs name the action | Share of button and link labels in the hero that match a generic list (/^(submit\|click here\|learn more\|read more\|more\|go\|enter)$/i) is 0. At least one label contains a verb from {book, reserve, check, search, find, list, become, join, shop} | Your main button says "{label}". Name what happens next: "Check dates", "Book your room", "See availability". |
| 11 | Second-audience path (marketplaces only) | If the site is classified as a multi-vendor marketplace, a link or button matches /list your\|become a (host\|seller\|partner)\|sell on\|for (hosts\|owners\|partners)/i | Marketplaces win on supply. Add a clearly labelled "List your property" or "Become a host" link in the header, with an earnings estimate on its landing page. |
| 12 | Short inventory-noun navigation | Top-level nav (header `nav a` or `header a`, deduplicated) has 8 items or fewer, average 2 words or fewer, and no labels from {"Home", "Info", "Misc", "Page"} used alone | Keep your menu to what guests book: "Rooms", "Dining", "Events", "Location", "Book". Exemplars like KAYAK use one-word labels: Flights, Stays, Cars. |
| 13 | Second-person voice | In visible body text, count of /\byou(r\|'re\|'ll)?\b/i is at least the count of /\b(we\|our\|us)\b/i (homepage only; skip About pages) | Your copy talks about "we" {we_count} times and "you" {you_count} times. Rewrite the top sections around the guest: "You wake up to..." rather than "We offer...". |
| 14 | Seasonal or dated promos are current | Find dates and years in visible text and alt text (/(20\d\d)\|(jan\|feb\|...\|dec)[a-z]*\s+\d{1,2}/i) attached to offer words (offer, deal, special, season, event, award); flag any with a year or date before the fetch date. Also flag badge alt text such as "Certificate of Excellence 2019" | Your page still shows "{stale_text}". Out-of-date offers make a business look closed. Remove it, or replace it with this season's offer and its end date. |
| 15 | Images are real photos with descriptive alt text | Raster (jpg/webp/avif or srcset) share of content img tags is 60% or more. Share with meaningful alt text (4+ characters, not a filename pattern such as /^(img\|dsc\|image\|photo)[-_]?\d+/i, not "logo" or "banner") is 80% or more | Exemplars describe every photo ("Tent pitched beneath a sprawling oak tree"). Replace stock images with your own rooms and views, and describe each one in its alt text. That helps search engines and screen-reader users. |
| 16 | Hero text is in the HTML (not JS-only) | Visible text of server HTML (scripts and styles stripped) has 80 words or more and contains an H1 | Your homepage text loads only after scripts run, so search engines and link previews see a blank page. Ask your web builder to enable server rendering or static generation for the homepage. |
| 17 | Meta description sells with facts | Meta description exists, is 70 to 160 characters, and contains at least one number or place name | Your Google snippet is the first thing travellers read. Write one line with a fact and a place, like "{n} sea-view rooms in {town}, from {price} a night, free cancellation." |
| 18 | Type and colour restraint | Distinct non-generic font-family names across inline CSS and Google Fonts links number 2 or fewer. (A distinct-hex-colour cap was dropped: Airbnb's inline CSS holds 112 distinct hex values, so a raw count does not separate exemplars from weak sites.) | The best sites use one or two typefaces and one accent colour. Pick one heading font and one body font, and use your accent colour only on booking buttons. |

## Anti-patterns

These were not measured on a sample of weak sites in this run. They are the inverse of the exemplar patterns above, and each maps to a check.

- The headline is a greeting or a slogan ("Welcome to our website", "Experience paradise") with no offer and no place (checks 1, 2).
- No prices anywhere, or only "contact us for rates" (check 4).
- "Book now" opens a generic contact form or email link, or a third-party iframe that shows nothing on the first screen (checks 3, 10).
- Adjective stacks such as "luxury", "unforgettable" and "world-class" with no number, distance or rating (check 5).
- Anonymous or initials-only reviews, or a star graphic with no count (checks 6, 7).
- No cancellation policy, or the policy is buried in a PDF (check 8).
- Expired offers, last season's events, and old award badges (check 14).
- Stock or illustrated hero images for rooms and views, with filenames as alt text (check 15).
- Bloated navigation with 10+ items and vague labels ("Info", "Misc") (check 12).
- "We / our" voice throughout ("We are a family-run hotel established...") (check 13).
- A JavaScript-only builder that leaves the raw HTML empty (check 16).
- Several decorative fonts and many competing colours (check 18).

## Evidence quotes

All quotes are exact text from the fetched HTML (entities decoded), 25 words or fewer, and 4 or fewer per site.

Airbnb
- "Get an Airbnb for every kind of trip → 8 million vacation rentals → 2 million Guest Favorites → 220+ countries and regions worldwide" (meta description, https://www.airbnb.com/)
- "Your home could make money on Airbnb" (H1, https://www.airbnb.com/host/homes)
- "Host Damage Protection reimburses for certain guest damages during Airbnb stays. It’s not insurance and may apply if guests don’t pay." (https://www.airbnb.com/host/homes)
- "AirCover for guests doesn’t include more minor inconveniences, like a broken toaster." (https://www.airbnb.com/help/article/3218)

Hipcamp
- "Explore all your favorite campsites in one place, from national parks to blueberry farms." (H1, https://www.hipcamp.com/)
- "If it rains on your trip, we’ll automatically reimburse you for your trip cost." (https://www.hipcamp.com/)
- "Explore our collection of over 120,000 sites you won’t find anywhere else." (https://www.hipcamp.com/)
- "Rick and Catherine host campers to help keep the farm thriving. "When we made our first $1,000, we just paid for a ton of feed."" (https://www.hipcamp.com/en-US/host)

KAYAK
- "Find the right flight from 100s of sites" (H2, https://www.kayak.com/)
- "More deals. More sites. One search." (https://www.kayak.com/)
- "Plus, there’s no extra fee from KAYAK." (FAQ, https://www.kayak.com/)
- "Flight Oakland - Portland (OAK - PDX) $117+" (deal link, https://www.kayak.com/)

Hostelworld
- "Meet your people. Book your bed. Join the chat. Make plans." (H1, https://www.hostelworld.com/)
- "Free Cancellation & Flexible Booking available" (https://www.hostelworld.com/)
- "Rock Palace 9.1 Superb (8608) 0.85km from city centre" (listing card, https://www.hostelworld.com/hostels/europe/spain/barcelona/)
- "64% travelling solo" (https://www.hostelworld.com/hostels/europe/spain/barcelona/)

Etsy
- "Keep Commerce Human" (H1, https://www.etsy.com/about)
- "1.9 million active sellers" (H3, https://www.etsy.com/about)
- "it's the only place where you can find the perfect wedding gift and a cape for your bearded lizard while you're at it." (https://www.etsy.com/about)
- "All it takes is 20 cents to get started." (https://www.etsy.com/about)

## Not verified

- Etsy homepage, Booking.com and Marriott could not be fetched (403 or 202 bot challenge). No content is claimed for them.
- KAYAK, Airbnb and Hostelworld personalise by fetcher location and date. Portland deals, Richmond and Wintergreen section titles, Black Friday and November events will differ for other visitors.
- Reading level and average sentence length were not computed reliably. Link lists inflate sentence-split metrics, so only you/we counts are reported.
- Design observations come from inline CSS and HTML only. External stylesheets (KAYAK loads 51) were not parsed, and nothing was rendered, so the accent colours and the first-screen layout are not confirmed visually.
- Rendering in a browser might show different text: the exemplar H1 and H2 order, and whether the Airbnb listing JSON is visible text.
- The anti-patterns come from inverting the exemplar patterns. They were not measured on a sample of weak sites.
- The check thresholds (15 words, 60% raster, 40 colours and so on) are starting heuristics. They have not been calibrated against a labelled set of good and bad sites.

## Verification

Re-fetched 2026-11-16 with curl (desktop Chrome user agent, `Accept-Language: en-US`, redirects followed). All nine tagged URLs returned 200, including the AirCover redirect to /help/article/3218.

What was checked:

- All 20 evidence quotes, matched against the fetched HTML with entities decoded and only whitespace and punctuation ignored. All 20 were confirmed. Nineteen appear in visible text. The Airbnb meta description appears in the `<meta name="description">` attribute, as tagged.
- Heading tags on the quotes: Airbnb host H1, Hipcamp H1, KAYAK H2, Hostelworld H1, Etsy H1 and H3 all match. Airbnb's homepage H1 reads "Airbnb homepage", which supports the claim that it is a hidden label. KAYAK's actual H1 is "Search Flights, Hotels & Rental Cars". The quoted line is its H2, as tagged.
- Supporting strings in the content patterns: 500k, 120,000, 41,000,000+, $19+, "From €18.25", the €14.00 title tag, "4.97 out of 5 average rating", "Guest favorite", "Stay in Richmond", "Available in Wintergreen next weekend", "Yosemite California", "Marshall, North Carolina", "Siargao Island, Philippines", "Margaret & Dean, Hosts since 2016", "Available tonight", "Available this weekend", the fall-foliage line, "Black Friday", "19-22 Nov, 2026", "Become a host", "List your property", "Book now", "View list", "Ask about hosting", "Join the Barcelona chat", "Hotel owners", "#1 camping app", "subject to eligibility" (Hipcamp host page), and the Etsy 45 million / 31.7 million figures. All were found on the stated sites.
- Design claims: the fonts (Airbnb Cereal VF, Calibre, Poppins and Inter, TT Hoves Variable), the top colours (#000000, #ffffff, #222222; #192024 and #ff690f; #121417 and #7f32cd; #ec5017 and #f3f2ef), Hipcamp's 31 of 31 img tags with alt text and 194 jpg references, Hostelworld's 94 of 94 img tags with alt text, KAYAK's 51 stylesheet links, and Etsy About's 4 distinct hex values. All reproduced.
- You/we counts: re-counting gave Airbnb host 51:7, KAYAK 44:7, Hipcamp 20:7 and Etsy About 26:37. The exact numbers depend on the counting method, but the direction of each ratio holds.

What was changed and why:

- Pattern 4: "$153 for 2 nights" was not on the re-fetched Airbnb page, and no "$153" appeared anywhere. The format is real: the page carries "$876 for 2 nights" and "$483 for 2 nights". The example was replaced with one from the re-fetch, and a note was added that the amounts vary.
- Pattern 11: "Let's go!" was removed. It was not found on any fetched page. The closest text is KAYAK's "Let's go places".
- Check 12: "Services" was removed from the list of vague labels, and the matching anti-pattern example was changed to "Misc". Airbnb's own nav uses "Services" alone, and pattern 12 cites it as an inventory noun, so the check would have flagged an exemplar.
- Check 18: the cap of 40 distinct hex colours was removed. Airbnb's inline CSS holds 112 distinct hex values, so the threshold contradicted the evidence it was built from. The font-count half of the check stays.

Not confirmed: the claims that each guarantee is "one sentence" and that KAYAK shows a "from" price on "every" deal link were judged plausible but not counted.
