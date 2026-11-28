# Exemplar playbook: E-commerce and retail stores

Category id: `ecommerce-retail`
Fetched: 2026-11-16 with plain `curl` (desktop Chrome user agent, `Accept-Language: en-US`, no JS). This matches what the Web Rescue Room fetcher sees: server-rendered HTML only.
Consumer: the benchmark coach agent. It gets the detectable checks as code-computed pass/fail facts and uses the evidence quotes as "this is how the best do it" examples.

## Sites

| # | Site | Pages fetched (HTTP 200) | Why exemplary |
|---|------|--------------------------|---------------|
| 1 | Apple | https://www.apple.com/ , https://www.apple.com/iphone/ | Product-name headings, each with one short line and two CTAs ("Learn more" / "Buy"). Every superlative carries a footnote that names the study behind it. The inner page sells the buying service itself: trade-in credit amounts, two-hour delivery, setup help. |
| 2 | IKEA (US) | https://www.ikea.com/us/en/ , https://www.ikea.com/us/en/p/billy-bookcase-white-00263850/ (redirected to https://www.ikea.com/us/en/cat/billy-bookcases-58288/) | The plainest retail offer copy: every deal in the homepage offer list has a percent, a product type and an end date (one generic "Up to 30% off select items" line elsewhere has no date). Product tiles carry price, dimensions, star rating and review count. The listing page ships Product, Offer and AggregateRating JSON-LD for all 24 items. |
| 3 | Allbirds | https://www.allbirds.com/ | A Shopify DTC store, the same platform many small shops use. Shipping threshold in the top bar, prices on the homepage tiles, and the sustainability claim is backed by naming the actual materials (wool, tree fiber, sugarcane). |
| 4 | Glossier | https://www.glossier.com/ | A small, flat category nav (Fragrance, Makeup, Skincare, Balms, Body). Bundle offers have a hard price and a deadline ("3 Balms for $30", "Today only"). Sale prices are shown against the regular price. A one-line brand ethos ("Skin First. Makeup Second.") sits in place of an About essay. |
| 5 | Everlane | https://www.everlane.com/ , https://www.everlane.com/pages/about | Proof by specifics: "Starting at $48", "11 stores", and certifications described as "verified, traceable, and third-party backed". The About page puts its whole pitch (true cost, ethical factories) in under 300 words. |

Swapped out:
- **Patagonia** (suggested) was replaced by Everlane. Both `curl` and WebFetch got a maintenance page ("We’re working on it. System maintenance is in progress.") on https://www.patagonia.com/home/ , https://www.patagonia.com/ and /core-values/. The Web Rescue Room fetcher would get the same page, so Patagonia can't serve as a benchmark.
- Warby Parker (403) and Bombas (429) were also tried and blocked.

## Content patterns

1. **Short hero headline, often in two parallel beats.** Allbirds H1: "Our biggest sale. Your comfiest season." (6 words). Apple subheads: "Stunning picture. Stunningly simple." and "Love it. Lease it. Upgrade it." Glossier: "Get 3 Balms for $30!" Hero lines run 2 to 8 words. The explanation goes in one following sentence, not in the headline.
2. **The offer is a number with a condition and a deadline.** "Up to 30% off select sofas and sectionals thru 11/24" (IKEA, five offers in a row with the same pattern). "Get 3 Balms for $30! Today only." (Glossier). "Up to 70% off select styles" (Allbirds). Each one states the amount, which items, and until when. None says just "Big savings" or "Sale now on".
3. **The shipping and returns promise sits in the top bar, as a threshold.** Allbirds: "Free ground shipping on orders over $100". Glossier: "Free standard shipping on orders $40+". Everlane: "Enjoy free shipping on U.S orders over $75" plus "30-Day Easy Returns" in the cart. IKEA: "Standard delivery starting at $19 for IKEA Family members*". 4/5 put a delivery cost or threshold in the first lines of the page. Apple's homepage has none.
4. **Prices are visible before the product page.** IKEA, Allbirds, Glossier and Everlane print prices on homepage tiles (22 to 116 price strings each). Glossier and Allbirds show the sale price next to the struck regular price ("Sale price $65 Regular price $105"; "$52.50 $75"). Apple is the exception on its homepage (0 prices). Its iPhone page then gives exact credit amounts ("AT&T: up to $1200").
5. **Product names are specific and carry the spec.** IKEA: "BILLY Bookcase, white, 31 1/2x11x79 1/2". Allbirds: "Women's Canvas Cruiser Slip On". Glossier pairs name and one-line job: "Balm Dotcom" / "Nourishing lip balm". Each tile tells the shopper what the thing is, for whom, and what size, without a click.
6. **Proof is ratings with counts, real-customer photos, and footnotes, not anonymous quotes.** IKEA tiles: "Review: 4.7 out of 5 stars. Total reviews: (1677)". Everlane lists customer Instagram handles. IKEA invites "#MyIKEAUSA" photos ("See how our products look in real homes!"). Apple footnotes "The most accurate heart rate sensing in a wearable" to "an Apple-conducted study ... during July and August 2026". None of the 5 homepages uses a named-testimonial block. In retail the proof is review volume and user photos, so a testimonial-name check belongs to other categories.
7. **Sustainability or values claims name the specifics.** Allbirds names the materials ("wool, tree fiber, and sugarcane"). Everlane: "Materials, factories, certifications—all verified, traceable, and third-party backed." Everlane About: "We reveal the true costs behind all of our products". Where a site makes an eco claim, it attaches a material, a number or a verification method. Counterexample within the set: Allbirds' meta tagline "The World’s Most Comfortable Shoes" is an unsupported superlative.
8. **Short sentences at a low reading level.** On hand-picked marketing paragraphs: Everlane averages 7.0 words per sentence (Flesch-Kincaid grade 5.3), Apple 7.3 (5.5), IKEA 10.1 (7.5), Allbirds 11.0 (9.1), Glossier 12.3 (6.4). Fragments are normal ("Full stop.", "Pro further.", "Every saving helps.").
9. **Voice is mixed but warm. "You" leads on the persuasive lines.** Glossier ends on "you look good". Everlane: "experience it for yourself". IKEA: "we’ll even bring it to your car!" Apple product copy uses neither person and lets the product be the subject. "We" appears mainly in values copy (Allbirds "We replace petroleum-based synthetics...", Everlane "We get specific.").
10. **CTAs are verb + object, 1 to 3 words, and split by shopper.** "Shop Men" / "Shop Women" (Allbirds, Everlane), "Buy" plus "Learn more" (Apple, on every tile), "Shop gifts", "Add to bag", "Quick add", "Choose set", "Find a store", "Shop all offers". There's no "Submit" and no "Click here". "Learn more" never appears alone: it always sits next to a buy action.
11. **Navigation labels are the merchandise itself.** Apple: Store, Mac, iPad, iPhone, Watch, Vision, AirPods... IKEA: Products, Rooms, Deals, Design & ideas, Services. Glossier: Fragrance, Makeup, Skincare, Balms, Body, Glossier Goods, Save with Sets, Shop All. Allbirds and Everlane split first by Men / Women. "Sale" or "Deals" is a top-level item on 4/5 (not Apple). Top level runs 5 to 11 items.
12. **The buying service counts as copy too.** Apple's iPhone page has a whole section, "Why Apple is the best place to shop iPhone.", covering trade-in, two-hour delivery, Personal Setup and Guided Shopping. IKEA explains Click & collect, delivery and Buyback & Resell in one sentence each. Everlane: "Visit one of our 11 stores". Contact is concrete: Apple "1-800-MY-APPLE (1-800-692-7753)", Allbirds "help@allbirds.com".
13. **What they avoid.** No "Welcome to our online store" paragraphs. IKEA's H1 "Welcome to IKEA USA" is the one exception, and its visible hero is the deal list. No vague "quality products at great prices" lines. Prices always appear in place of "Contact for price". No discount appears without a scope ("select styles") or a date.

## Design patterns

Observed from the fetched HTML and, where noted, the first linked stylesheet. No rendered screenshot was inspected.

1. **One brand typeface each.** Apple: `SF Pro Text` (globalheader.css). IKEA: `Noto IKEA` (fonts.css). Allbirds: `Geograph` (theme.css). Glossier: `Apercu` (inline, 25 mentions). Everlane: `Maison Neue` in weights Book/Demi (57 mentions, with `font-display: swap`). None mixes display families.
2. **Neutral palette with few accents.** Inline hex counts are low: Apple 9, Allbirds 10, Everlane 16, Glossier 17, IKEA 0 inline. The most frequent are near-black and light grey (Allbirds `#1a1a1a` ×33, `#e3e3e3` ×30; Everlane `#ffffff`, `#000000`, `#f3f3f3`; Glossier `#000000`, `#ffffff`). Colour comes from product photography, not the UI.
3. **Photography is responsive and plentiful.** Apple homepage: 102 `<picture>` elements, 187 `srcset`. IKEA: 62 `srcset`, 72 `loading="lazy"`. IKEA BILLY listing: 129 lazy images. Tiles are product shots. Whether they are photos or renders was not checked visually.
4. **Alt text is uneven, even among the best.** The big retailers cover nearly all: Apple iPhone 66/69, IKEA BILLY 133/137, IKEA home 80/118. The DTC stores are weaker (non-empty alt): Allbirds 29/42 (the other 13 are `alt=""`), Glossier 6/56 (50 are `alt=""`, including product shots), Everlane 11/45 (20 have no alt attribute, and 10 of the 11 say "Everlane pic description", a placeholder). The coach should not cite Glossier or Everlane as alt-text models.
5. **Structured data separates the big retailers from DTC.** The IKEA listing ships `Product` ×24, `Offer` ×24, `AggregateRating` ×24 JSON-LD. The Allbirds and Glossier homepages ship no JSON-LD at all. Apple and Everlane ship only site-level types (`Organization`, `WebSite`, `SearchAction`, plus `WebPage` and `ContactPoint` on Apple), no `Product`. (Product pages for Allbirds and Glossier were not fetched; see Not verified.)
6. **H1 discipline is weak on homepages.** Glossier has no H1. Everlane's H1 wraps the logo text. Apple's H1 is "Apple". IKEA's is "Welcome to IKEA USA". Only Allbirds has a message H1. Big brands get away with this because the brand is the message, but a small shop can't. The H1 check below therefore falls back to the first H2 and is phrased for small owners.
7. **Repeating tile rhythm.** Apple: heading, one line, two CTAs, repeated about 8 times. Glossier/Allbirds: name, one-line job, price, then "Add to bag" / "Quick add". Every tile has the same parts, so density stays even and the page scans as a grid.
8. **Accessibility affordances.** "Skip to Content" (Allbirds), "Skip to main content" plus repeated "Skip listing" links between carousels (IKEA), "Skip To Main" (Glossier), "Play Slideshow Pause Slideshow" control on Glossier's carousel.

## Detectable checks

All of these are computable from fetched HTML. "Exemplar result" shows how the 5 sites scored, to justify each threshold.

| id | Check (code) | Exemplar result | Recommendation template (owner-facing) |
|----|--------------|-----------------|------------------------------------------|
| retail.hero_headline_length | First message headline (H1, or the first H2 if the H1 is missing, logo-only, brand-only or starts with "Welcome") has 2 to 10 words | 5/5 (2 to 8 words) | "Your main headline is {n} words long. Top stores keep it to 2 to 8 words, like 'Our biggest sale. Your comfiest season.' Say the offer and save the detail for the line below." |
| retail.h1_not_brand_only | H1 exists and is not just the store name, a logo or "Welcome to ..." | 1/5 (big brands rely on recognition; scored for small shops only) | "Your headline says '{h1}'. Shoppers can already see your name in the logo. Use the headline to say what you sell or what's on offer right now." |
| retail.offer_has_number | First 600 characters of visible body text (after nav) contain a price, percent or count: /[$£€]\s?\d\|\d+\s?%\|\b\d+\s+(for\|stores?\|days?)\b/i | 4/5 (Apple's numbers are below its first tiles) | "Your first screen has no concrete number. Leading stores lead with one: '20% off rugs thru 11/24', '3 for $30', 'Starting at $48'." |
| retail.promo_scoped_dated | Every discount phrase (/\d+%\s?off\|save \$\d+\|sale/i) has a scope word (select, on, all) and a deadline within 60 chars (/thru\|until\|ends\|today only\|this weekend\|\d{1,2}\/\d{1,2}/i) | IKEA, Glossier pass; Allbirds scope only | "Your offer '{promo}' doesn't say what it covers or when it ends. Write it as 'X% off [items] until [date]', the way IKEA does." |
| retail.shipping_threshold | Visible text matches /free (standard \|ground \|express )?(shipping\|delivery)[^.]{0,30}[$£€]\s?\d+\|delivery start(s\|ing) at [$£€]\d+/i | 3/5 as written: IKEA, Allbirds, Glossier pass. Apple has no threshold. Everlane's "free shipping on U.S orders over $75" fails only because the period in "U.S" breaks `[^.]{0,30}` | "Shoppers look for delivery cost first. Add a top bar line such as 'Free shipping on orders over $50'." |
| retail.returns_visible | Text matches /\d+[- ]day (easy )?returns?\|return policy\|returns? ?(&\|\/\|and) ?exchanges/i or a footer link to returns | 4/5 (Apple's homepage and iPhone page have no returns text or returns link) | "Make returns easy to find. Put '30-day returns' near the price or in the top bar, and link a Returns page in the footer." |
| retail.prices_on_home | Homepage visible text has 3 or more currency amounts (not counting the top bar) | 4/5 (Apple 0, but its product page lists amounts) | "Your homepage shows no prices. Leading stores print the price on every product tile so shoppers don't have to click to find out." |
| retail.sale_anchor | Where a sale is announced, at least one tile shows two prices together (/[$£€]\d[\d.,]*\s+[$£€]\d/ or "Regular price") | Allbirds, Glossier, IKEA pass | "If something is on sale, show the old price next to the new one ('$52.50 $75') so the saving is obvious." |
| retail.review_count_shown | Text matches /\d(\.\d)? out of 5\|\d(\.\d)? stars?/i with a count nearby (/\(\d[\d,]*\)\|\d[\d,]* reviews/i), or JSON-LD `AggregateRating` with `reviewCount` | IKEA passes (homepage and listing); DTC homepages not shown in HTML | "Show star ratings with the number of reviews on each product ('4.7 out of 5, 1,677 reviews'). The count is what makes a rating believable." |
| retail.product_schema | Product or listing page has JSON-LD `Product` with an `Offer` (price, priceCurrency) | IKEA listing 24/24; others not fetched | "Add product schema (most store platforms have an app or setting for it) so Google can show your price and stars in search results." |
| retail.cta_verb_object | 80% or more of button and link CTAs in the main content are 1 to 3 words starting with Shop/Buy/Add/Choose/Find/Get/Explore/Discover/Learn; none is "Submit"/"Click here" | 5/5 | "Buttons like '{cta}' don't say what happens next. Use verb + thing: 'Shop women', 'Add to bag', 'Find a store'." |
| retail.learn_more_paired | Every "Learn more"/"Read more" CTA has a buy/shop/add CTA in the same block | Apple passes (paired on every tile) | "Your 'Learn more' buttons stand alone. Put a 'Buy' or 'Shop now' next to each so ready shoppers can act at once." |
| retail.nav_concrete | Top-level nav has 4 to 12 items, each 3 words or fewer, and at least half are product or shopper nouns (not About, Our Story, Explore, Collections, Discover) | 5/5 (5 to 11) | "Your top menu says '{labels}'. Shoppers scan for what they want to buy. Name your product groups ('Rings', 'Candles', 'Gifts under $50') and put 'Sale' at the top level." |
| retail.product_name_specific | 70% or more of product tile titles contain a type noun plus at least one attribute (colour, size, material or audience) | IKEA, Allbirds, Glossier pass | "Product names like '{name}' don't say what it is. Use 'Name + type + key detail', for example 'Juniper Candle, 8 oz, soy wax'." |
| retail.sentence_length | Mean sentence length of non-legal paragraphs on the homepage is 14 words or fewer | 5/5 (7.0 to 12.3) | "Your sentences average {n} words. Leading stores write in short lines of 7 to 12 words. Cut each sentence to one idea." |
| retail.reading_grade | Flesch-Kincaid grade of non-legal paragraphs is 9 or lower | 5/5 (5.3 to 9.1) | "Your copy reads at grade {g}. Top stores write at grade 5 to 9. Swap long words for everyday ones." |
| retail.superlative_backed | Each /best\|most\|#1\|world's\|ultimate\|perfect/i claim in a heading or hero has a number, a footnote marker (sup, ¹, digit suffix) or a source link within 120 chars | Apple passes (footnoted); Allbirds meta fails | "You say '{claim}'. Back it up with a number, an award or a source, or replace it with a specific fact ('rated 4.8 by 900 customers')." |
| retail.eco_claim_specific | If text matches /sustainab\|eco[- ]friendly\|green\|planet\|ethical\|natural/i, the same block also contains a material name, a certification (/certified\|B Corp\|FSC\|GOTS\|Fair Trade/i) or a number | Allbirds, Everlane pass | "You say your products are '{claim}'. Leading brands say exactly why: the material, the certification or the number. Vague eco claims can also break advertising rules." |
| retail.contact_concrete | Footer or body has a phone number, a mailto: email or a store locator link | 5/5 | "Show shoppers a real person behind the store: add a phone number or support email to your footer." |
| retail.img_alt_coverage | 80% or more of `<img>` tags have a non-empty alt, or `alt=""` for decorative ones | As written (any alt attribute counts): Apple iPhone, IKEA BILLY, Allbirds (42/42), Glossier (56/56) pass; Everlane fails (25/45); IKEA home fails (80/118). Counting non-empty alt only: Apple iPhone, IKEA BILLY pass, Allbirds 69%, Glossier 11%. Code cannot tell decorative `alt=""` from a product shot left blank, so this rule passes Glossier. | "{missing} of your product images have no description. Add alt text (for example 'Blue linen apron, front view'). It helps blind shoppers and image search." |
| retail.responsive_images | Images in the hero and tiles use `srcset` or `<picture>` | Apple, IKEA pass; DTC low (in HTML) | "Your images are one size for every screen, which slows phones down. Turn on responsive images in your store theme or image settings." |
| retail.type_restraint | 2 or fewer distinct font families across inline CSS and `<link>`ed Google Fonts | 5/5 (1 brand family) | "Your page uses {n} fonts. Top stores use one font in two or three weights. Pick one and use it everywhere." |
| retail.colour_restraint | 20 or fewer distinct hex colours in inline CSS and style attributes | 5/5 (0 to 17) | "Your page uses {n} different colours. Leading stores keep the page black, white and grey and let the product photos supply the colour." |
| retail.skip_link | A link whose text matches /skip to (main\|content)/i appears in the first 20 links | Allbirds, IKEA, Glossier pass | "Add a 'Skip to content' link at the top so keyboard and screen-reader shoppers can jump past the menu." |

## Anti-patterns

Patterns that weak small-store sites commonly show. These come from the contrast with the exemplars above, not from fetched weak sites (none were fetched in this pass).

1. Hero is a full-width image with no text in the HTML, or a slider of 3 to 5 slides with no pause control. The fetcher sees no headline at all.
2. H1 is the shop name, "Home" or "Welcome to our online store".
3. "Sale!" or "Big savings" with no amount, no scope and no end date, or a countdown timer that resets.
4. No prices on the homepage, or "Contact for price" on standard goods.
5. Shipping cost and returns only discoverable at checkout.
6. Product names that are internal codes or just a name ("The Aurora") with no type, size or material.
7. Testimonials as unattributed quotes ("Love it! — Sarah") with no review count, no stars and no photos.
8. Unbacked superlatives ("best quality", "premium", "world-class") and eco words ("sustainable", "eco-friendly") with no material, certification or number.
9. Template theme copy left in place ("Talk about your brand", "Image with text", "Collection title", "Your content goes here"). Hand these to the AI slop detector as a hard signal.
10. Menu labels like "Shop", "Collections", "Explore" and "Our World" that hide what's actually sold. "Sale" buried in a dropdown.
11. CTAs that say "Submit", "Click here" or a lone "Learn more" with no buy action nearby.
12. Many fonts and bright UI colours competing with the product photos. Images with no alt text and no responsive sizes.

## Evidence quotes

Copied exactly from the fetched HTML (whitespace collapsed). At most 4 per site, 25 words or fewer each.

**Apple**
1. "Love it. Lease it. Upgrade it." (https://www.apple.com/)
2. "The most accurate heart rate sensing in a wearable." (https://www.apple.com/), footnoted on the page to "an Apple-conducted study of heart rate accuracy"
3. "Get up to $1200 in credit on a new iPhone after trade‑in." (https://www.apple.com/iphone/)
4. "Choose two‑hour delivery from an Apple Store, free delivery, or easy pickup options." (https://www.apple.com/iphone/)

**IKEA**
1. "Up to 30% off select sofas and sectionals thru 11/24" (https://www.ikea.com/us/en/)
2. "Review: 4.7 out of 5 stars. Total reviews: (1677)" (https://www.ikea.com/us/en/, BILLY bookcase tile)
3. "Order online and pick up at your local store." (https://www.ikea.com/us/en/)
4. "Run, don't walk: This white BILLY bookcase is an IKEA classic and it's available in-store now for less." (https://www.ikea.com/us/en/cat/billy-bookcases-58288/)

**Allbirds**
1. "Our biggest sale. Your comfiest season." (https://www.allbirds.com/, H1)
2. "Free ground shipping on orders over $100" (https://www.allbirds.com/)
3. "We replace petroleum-based synthetics with natural alternatives wherever we can. Like using wool, tree fiber, and sugarcane." (https://www.allbirds.com/)
4. "Our standard return policy is 30 days." (https://www.allbirds.com/, refund policy modal)

**Glossier**
1. "Get 3 Balms for $30! Today only." (https://www.glossier.com/)
2. "Free standard shipping on orders $40+" (https://www.glossier.com/)
3. "Sale price $65 Regular price $105" (https://www.glossier.com/, The Glossier Icons tile)
4. "At Glossier, we make products inspired by real life, embracing the ethos of Skin First. Makeup Second™." (https://www.glossier.com/)

**Everlane**
1. "Three responsibly crafted styles at prices that make sense. Starting at $48." (https://www.everlane.com/)
2. "We get specific. Materials, factories, certifications—all verified, traceable, and third-party backed. Because secrets aren't sustainable." (https://www.everlane.com/)
3. "Visit one of our 11 stores and experience it for yourself." (https://www.everlane.com/)
4. "We reveal the true costs behind all of our products—from materials to labor to transportation" (https://www.everlane.com/pages/about)

## Not verified

- **Patagonia**: every fetch (curl and WebFetch, /home/, / and /core-values/) returned a maintenance page. Its real content was not analysed.
- **Product pages**: https://www.allbirds.com/products/mens-tree-runners and https://www.glossier.com/products/balm-dotcom returned HTTP 429 on 4 attempts over about 3 minutes (Shopify rate limit, Retry-After 60). PDP copy, review widgets and Product JSON-LD for the DTC stores are unknown. The IKEA product URL redirected to the BILLY category page, so no single IKEA product page was read either.
- **Warby Parker** (403) and **Bombas** (429) were not analysed.
- **Visuals**: whether imagery is real photography or 3D renders, the true above-the-fold position, and colours set in external CSS were not seen. No screenshot was inspected. Font names come from inline CSS or the first linked stylesheet only.
- **Reading level and sentence length** were computed on hand-picked marketing paragraphs per site with a rough syllable counter, not on full page text.
- **Reviews on DTC homepages** may load by JavaScript (for example a third-party widget) and not appear in the HTML. "Not shown in HTML" does not mean the site has no reviews.
- The time-bound copy (Black Friday early access, 11/24 deadlines, holiday gift guides) reflects mid-November 2026. The pattern is stable but the exact quotes will change.

## Verification

Checked 2026-11-16 by a separate verifier pass. All 8 tagged URLs were re-fetched with `curl` (desktop Chrome UA, `Accept-Language: en-US`, no JS) and returned HTTP 200. Quotes were matched against tag-stripped, entity-decoded HTML with whitespace, punctuation, dashes, curly quotes and non-breaking hyphens normalised.

**Evidence quotes: 21 of 21 confirmed** on the tagged page, including the Apple footnote fragment "an Apple-conducted study of heart rate accuracy". None removed.

**Supporting claims confirmed on the fetched HTML:** Apple "Stunning picture. Stunningly simple.", "July and August 2026" footnote, "Why Apple is the best place to shop iPhone", "AT&T: up to $1200", Personal Setup, Guided Shopping, "1-800-MY-APPLE (1-800-692-7753)", 102 `<picture>` / 187 `srcset`, alt 66/69 on the iPhone page, H1 "Apple". IKEA H1 "Welcome to IKEA USA", "delivery starting at $19 for IKEA Family members", the "thru 11/24" offer list, #MyIKEAUSA, "we'll even bring it to your car!", 62 `srcset` / 72 lazy (home), 129 lazy (BILLY), alt 80/118 and 133/137, BILLY listing JSON-LD `Product`/`Offer`/`AggregateRating` ×24, product name "BILLY Bookcase, white, 31 1/2x11x79 1/2" (on the BILLY listing page, not the homepage). Allbirds H1, "Up to 70% off select styles", "$52.50 $75", "Women's Canvas Cruiser Slip On", help@allbirds.com, "World’s Most Comfortable Shoes" meta, no JSON-LD, `#1a1a1a` ×33 / `#e3e3e3` ×30. Glossier no H1, no JSON-LD, "Balm Dotcom" / "Nourishing lip balm", Play/Pause Slideshow, "Skip To Main", Apercu ×25, store-locations and help links. Everlane logo-only H1, "Enjoy free shipping on U.S orders over $75", "30-Day Easy Returns", customer Instagram handles, Maison Neue ×57, support@everlane.com, About page main text 281 words. Distinct 6-digit hex counts per file match the stated 9/10/16/17.

**Corrected (refuted by the fetched HTML):**
- Design pattern 4: Allbirds alt coverage was stated as 2/42. The page has 42 `<img>`, all with an alt attribute, 29 non-empty. Glossier 6/56 and Everlane 11/45 were confirmed; added that 10 of Everlane's 11 are the placeholder "Everlane pic description".
- `retail.img_alt_coverage` exemplar result said "DTC 3 fail". Under the rule as written (`alt=""` counts), Allbirds and Glossier pass and only Everlane fails among the DTC sites; IKEA home (80/118, 68%) also fails. Result rewritten, with a note that the rule cannot tell decorative from blank product images.
- Content pattern 3 said 5/5 sites show a delivery cost or threshold up top. Apple's homepage shows none; changed to 4/5.
- `retail.shipping_threshold` said 5/5. Running its regex gives 3/5: Apple has no threshold, and Everlane's "U.S orders" period breaks `[^.]{0,30}`. Result corrected; the regex itself was left unchanged.
- `retail.returns_visible` said 5/5. Neither Apple page has returns text or a returns link; changed to 4/5.
- Design pattern 5: Apple's JSON-LD also has `WebPage`, `ContactPoint` and `SearchAction`, not only `Organization` / `WebSite`. Reworded; the point (no `Product`) stands.
- Sites table, IKEA: "every deal has ... an end date" narrowed to the homepage offer list, since an "Up to 30% off select items" line has no date.

**Not re-verified:** reading-grade and sentence-length figures (hand-picked paragraphs), CTA and nav share figures, the "22 to 116 price strings" range (this pass counted 20 to 40 currency amounts in script-stripped text, a different method), font names from external stylesheets, and anything listed under Not verified above.
