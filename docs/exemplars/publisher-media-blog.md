# Exemplar playbook: Publishers, news, media and blogs

Category id: `publisher-media-blog`. Fetched 2026-11-16 with plain `curl` (desktop Chrome user agent, no JS), matching what the app's fetcher sees. Quotes are copied from the fetched HTML text. Numbers marked "measured" were computed from that HTML.

## Sites

| # | Site | URL fetched | Why it is an exemplar |
|---|------|-------------|-----------------------|
| 1 | The Guardian | https://www.theguardian.com/uk | A large news site whose headlines carry a section label ("kicker") and a specific claim, and whose reader-funding ask names exact amounts. |
| 2 | BBC News | https://www.bbc.com/news | The plainest news writing of the five: short headlines in sentence case, a one-line summary under each story, and visible signs of verification such as "BBC Verify" and right-of-reply lines. |
| 3 | The New York Times | https://www.nytimes.com/ | Its homepage tells readers what is free, gives a reading time per story and builds its type around two main families (Cheltenham and Franklin). |
| 4 | Smashing Magazine | https://www.smashingmagazine.com/ | An independent specialist publisher. Every article card shows the author, a summary, the date and topic tags, and the newsletter sign-up shows real subscriber numbers. |
| 5 | Wait But Why | https://waitbutwhy.com/ | A one-author long-form blog. It shows that a strong personal voice and a hand-drawn identity can be the brand, with comment counts as social proof. |

### Fetch log

| Page | URL | Result |
|------|-----|--------|
| Guardian homepage | https://www.theguardian.com/uk | OK, 200, server-rendered |
| Guardian about | https://www.theguardian.com/about | OK, 200 |
| Guardian article | https://www.theguardian.com/lifeandstyle/2026/nov/15/gout-is-on-the-rise-and-excruciating-why-are-sufferers-still-judged-for-it | OK, 200 |
| Guardian contribute | https://support.theguardian.com/uk/contribute | Page returned 200 but the content is rendered in the browser ("Loading…" only). No content used. |
| BBC News homepage | https://www.bbc.com/news | OK, 200 |
| BBC about | https://www.bbc.co.uk/aboutthebbc | OK, 200 |
| BBC article | https://www.bbc.com/news/articles/c6m25zg88k45o | OK, 200 |
| NYT homepage | https://www.nytimes.com/ | OK, 200, headlines server-rendered |
| NYT subscription | https://www.nytimes.com/subscription | Failed: returned "An error occurred, please try again." No content used. |
| NYT company about | https://www.nytco.com/company/ (redirected to /about-us/) | OK, 200 |
| NYT ethics handbook | https://www.nytimes.com/editorial-standards/ethical-journalism.html | OK, 200 (table of contents only used) |
| Smashing homepage | https://www.smashingmagazine.com/ | OK, 200 |
| Smashing about | https://www.smashingmagazine.com/about/ | OK, 200 |
| Smashing article | (relative link not resolved; fetch returned the homepage) | Not fetched. Article-page patterns for Smashing are unverified. |
| WBW homepage | https://waitbutwhy.com/ | OK, 200 |
| WBW about | https://waitbutwhy.com/about | OK, 200 (team names only, little text) |
| WBW article | https://waitbutwhy.com/2020/09/universe.html | OK, 200 |

## Content patterns

1. **The headline states the news or the payoff. It does not tease.** BBC headlines name who did what: "Thousands of US flights still cancelled or delayed two days after grounding of planes nationwide". The Guardian puts a 1–2 word kicker (Ukraine, Health, Money) in front of a headline that makes a full claim. Headlines that are questions are rare: 5 of 37 BBC headlines, 1 of about 30 NYT headlines, 0 of 11 Wait But Why titles (measured).
2. **Headline length depends on the publication type.** Median words per headline (measured): BBC 11, NYT 9, Guardian about 12 (the 14 measured includes the kicker), Smashing 7, Wait But Why 6. News sites run 8–14 words. Specialist and personal blogs run 5–8 words with a curiosity hook. None of them uses empty one- or two-word headlines on the main story cards.
3. **Specificity: numbers, names and places.** About half of NYT homepage headlines contain a digit (15 of 30 measured), and so do news summaries ("1.6 million people in the UK"). Named people and places appear in nearly every news headline. The blog exemplars use numbers in titles too ("10 Thoughts from the Fourth Trimester", "40 Hours in the Vision Pro").
4. **A one-sentence summary under the headline.** BBC (a `<p>` under each card), NYT, Smashing and the Guardian's article opening ("standfirst") each add one sentence that gives new information rather than repeating the headline. Smashing's summaries say what the reader gains ("This practical audit helps product teams decide…").
5. **The voice fits the genre.** News is written in the third person, past or present tense, with attribution ("says", "Zelensky said"). Institutional pages switch to "we" ("We're reader funded", "We don't care about trends"). Wait But Why uses first person and talks to the reader as "you" ("I have a surprise for you."). None of the five switches voice in the middle of a page.
6. **Reading level and sentence length.** News summaries are one sentence of roughly 15–25 words in plain vocabulary. Blog prose uses much shorter sentences and one-line paragraphs ("It was delightful.").
7. **Trust is shown on the page, not claimed.** The patterns are: named bylines (in the article JSON-LD, `author` is a Person with a profile URL on the Guardian and BBC), a visible date or "3 hrs ago", right-of-reply lines ("has asked … for comment"), named verification desks ("BBC Verify"), and governance and ownership pages (the Scott Trust, the BBC Royal Charter and Ofcom regulation, the NYT ethics handbook with chapters on corrections and AI tools). Smashing names its expert review panel and states its audience numbers.
8. **Calls to action are specific and low-pressure, and they say what you get.** Smashing: "Useful front-end & UX tips, delivered once a week." The Guardian gives an exact entry amount ("from just £1"). NYT tells readers what they can read without paying ("These top stories are free to read."). Clickable labels name their destination ("See all newsletters", "View all Opinion", "Continue reading"). None of the five uses vague labels such as "Learn more" for its main asks.
9. **The first screen states what the site is.** Each site says what it does once, in the page title or meta description, and lets the headlines do the rest: the Guardian "the world's leading liberal voice", Smashing "For Web Designers And Developers", Wait But Why "A popular long-form, stick-figure-illustrated blog about almost everything." The news sites have no mission-statement hero.
10. **Navigation labels are single nouns that readers already know.** News, Opinion, Sport, Culture, Lifestyle (Guardian). Home, News, Sport, Business (BBC). Articles, Books, Events, Membership, Newsletter, Write for us (Smashing). Wait But Why keeps lowercase labels with personality ("the shed", "dinner table") but still has plain about, faq, contact and archive links.
11. **Reading cost and engagement are shown.** NYT shows "6 min read" and comment counts. Wait But Why shows a comment count on every post. Smashing shows the date and topic tags. These give readers a signal about how long a piece is and how much discussion it drew.
12. **What they avoid.** Exclamation marks in headlines, all-caps headlines (NYT uses Title Case, the others sentence case), headlines that are only clickbait questions, unattributed claims, and stock "welcome to our blog" intros.

## Design patterns

1. **Custom or carefully chosen type, two main families.** The Guardian uses Guardian Headline and Text Egyptian (serif) with Guardian Text Sans. BBC uses Reith Serif with Reith Sans. NYT uses Cheltenham (serif headlines) with Franklin (sans labels); Karnak and Imperial also appear in its inline CSS, but in one rule each. Smashing uses Mija and Elena. Wait But Why uses its own "waitButWhy" font. The pattern is a serif for reading and headlines and a sans for labels and navigation.
2. **Few colours: near-black text, greys, one brand accent.** BBC News uses 13 distinct hex colours on its homepage (measured), mostly greys, plus a BBC red `#b80000`. NYT uses 20, almost all greys, with one blue. Smashing uses red `#d33a2c` as its single accent. The Guardian uses more colours (94 measured) but they are systematic: navy `#052962` for brand, red `#c70000` for news, magenta `#bb3b80` for lifestyle, i.e. one colour per section.
3. **Real photography with credits on news. One consistent drawing style on the blog.** Guardian and NYT use `<picture>` responsive images (134 and 66 measured), and NYT shows photo credits ("Itai Ron/Reuters"). Wait But Why uses only its own stick-figure drawings, never stock photos.
4. **Dense but ordered.** The homepages are grids of headline cards grouped under labelled sections (h2: News, In focus, Opinion, Most read, Sport). Story cards keep the same anatomy on every card (kicker or tag, headline, summary, time, section).
5. **Structured data and machine-readable metadata.** Articles carry NewsArticle JSON-LD with `datePublished`, `dateModified` and Person `author` (Guardian, BBC). All five sites have `og:` or `twitter:card` tags, four of the five homepages have a canonical link (Smashing's does not), and RSS links appear on Guardian, NYT, Smashing and Wait But Why (measured).
6. **Accessibility basics.** Every homepage except Wait But Why starts with "Skip to content" or "Skip to main content" links. BBC sets `lang="en-GB"`. Smashing has no empty alt text in its HTML (measured), while Wait But Why leaves most images without alt text (55 of 65 in the first fetch, 59 of 69 on re-fetch), so it is an exemplar for voice, not for accessibility.

## Detectable checks

Each check is computed from the fetched HTML. The template wording is for a small blog or local-news owner.

| # | Check | How code detects it | Recommendation template |
|---|-------|---------------------|-------------------------|
| 1 | Main story headlines are 6–14 words | Collect text of h1/h2/h3 inside `<article>`, card links, or repeated heading lists; median word count; flag below 5 or above 16. | "Your headlines average {median} words. Strong publishers use about 6 to 14 words that say what happened or what the reader will learn. Rewrite '{example}' to name who, what or how many." |
| 2 | Headlines contain specifics | Share of headlines with a digit, a capitalised proper noun not at sentence start, or a currency or unit; flag below 25%. | "Only {pct}% of your headlines include a number, name or place. Add one concrete detail, e.g. a count, a date or a town, so readers know exactly what the story is about." |
| 3 | Few teaser-only headlines | Share of headlines ending in "?" or matching clickbait phrases (you won't believe, this one trick, what happened next, shocking); flag above 20%. | "{pct}% of your headlines are questions or teasers. The best sites state the answer in the headline. Try turning '{example}' into a statement of the finding." |
| 4 | Each story card has a one-line summary | For each headline link, check for a sibling or nearby `<p>` of 8–35 words that does not repeat more than 60% of the headline's words. | "Add one sentence under each headline that gives a new fact, not a repeat of the title. This tells readers why the piece is worth their time." |
| 5 | Visible byline | Article JSON-LD `author.name`, `meta[name=author]`, `rel=author`, or an element whose class contains byline or author; on homepage, author text near cards. | "Put a real author name on every article and link it to a short profile. Named writers are one of the strongest trust signals for readers and search engines." |
| 6 | Visible, machine-readable date | `<time datetime>` or JSON-LD `datePublished` present; flag if missing, or if the newest date is over 180 days old. | "Readers cannot see when this was published. Show the date (and an 'updated' date when you change a story) and add it to your page data. Your newest post is {age} old. Post regularly or label older pieces as archive." |
| 7 | Article structured data | JSON-LD with `@type` Article, NewsArticle or BlogPosting including headline, datePublished, author. | "Add article structured data (headline, author, date) so Google and social apps show your stories correctly. Most blog platforms have a plugin that does this." |
| 8 | Site says what it is in title and meta description | `<title>` and `meta description` present; description 70–160 chars and contains a topic noun, not only the brand name or "Home". | "Your page title is '{title}'. Say in one line what you cover and for whom, like 'Smashing Magazine — For Web Designers And Developers'." |
| 9 | About, contact and standards pages are reachable | Nav or footer links matching about, contact, team, corrections, ethics, editorial, policy. | "Add an About page that says who runs the site, how it is funded and how to contact you. If you report news, add a short corrections policy." |
| 10 | Newsletter or subscribe CTA states the benefit | Find forms with an email input or links containing subscribe or newsletter; check nearby text for a frequency word (daily, weekly, once a week) or a concrete benefit; flag "Subscribe" or "Sign up" with nothing else. | "Your sign-up says only '{cta}'. Tell people what they get and how often, e.g. 'Useful tips, delivered once a week.' If you have a real subscriber count, show it." |
| 11 | No vague link labels | Count anchors whose full text is click here, read more, learn more, more, here; flag above 3 or above 10% of content links. | "{n} links just say '{label}'. Name the destination instead, like 'Continue reading: {headline}' or 'See all newsletters'. This also helps screen-reader users." |
| 12 | Type restraint | Count distinct font-family stacks in CSS/inline styles (by first family, ignoring families used in only one or two rules); flag above 3 families. | "Your site uses {n} different fonts. Leading publishers use one serif for reading and one sans for labels. Pick two and apply them everywhere." |
| 13 | Colour restraint | Distinct hex colours in inline/linked CSS; flag above 40 without section-colour structure, or more than 4 saturated accents. | "Your pages use {n} colours. Keep text near-black, use greys for structure and one brand colour for links and highlights." |
| 14 | Images have alt text and responsive sources | Share of `<img>` with non-empty alt (excluding decorative role); presence of `srcset` or `<picture>`; PSI image audits. | "{pct}% of your images have no description. Add short alt text that says what the photo shows, and credit the photographer when it is not yours." |
| 15 | Skip link and language set | First focusable anchor text matches skip to content or main; `<html lang>` present. | "Add a 'Skip to content' link and set your page language. It takes minutes and helps keyboard and screen-reader readers." |
| 16 | Reading cost shown | Text matching `\d+ min(ute)? read` or a word count near article titles. | "Show an estimated reading time (e.g. '6 min read') on long pieces so readers know what they are committing to." |
| 17 | Stock-photo or AI-image hero | Image filenames or alt text matching shutterstock, istock, getty (without a credit line), unsplash default names, or generic alt like "image", "banner", "hero". | "Your top image looks like a generic stock photo. Use your own photography or a credited news image. Readers trust real, specific pictures more." |

## Anti-patterns

Weak sites in this category commonly show these:

- A homepage hero that says "Welcome to my blog", or a mission statement with no stories visible on the first screen.
- Headlines in ALL CAPS, with exclamation marks, or written as curiosity gaps ("You won't believe…", "This changes everything").
- Generic or template copy such as "Stay informed with the latest news and insights", "Your trusted source for…", "In today's fast-paced world". This overlaps with the existing AI slop detector; let that step report it and use this playbook only to point at the exemplar alternative.
- No author names, or "Admin" or "Staff" as the byline. No dates, or dates hidden so the reader cannot tell whether a post is stale.
- The newest post is months or years old while the homepage still says "latest".
- "Subscribe" pop-ups that appear before any content and do not say what readers will get or how often.
- "Read more" or "Click here" on every link.
- More than three fonts, rainbow category colours with no system, or stock photos of handshakes and laptops.
- Ad or affiliate blocks that cannot be told apart from editorial cards, with no "Sponsored" or "Paid content" label (the Guardian labels it: "Paid content is paid for and controlled by an advertiser…").
- Missing About, contact or corrections pages, so readers cannot tell who is behind the site.
- No article structured data, no canonical link, no `og:image`, so shared links show a blank card.

## Evidence quotes

All copied exactly from the fetched pages (at most 25 words, at most 4 per site).

**The Guardian**
- "Gout is on the rise – and excruciating. Why are sufferers still judged for it?" (https://www.theguardian.com/lifeandstyle/2026/nov/15/gout-is-on-the-rise-and-excruciating-why-are-sufferers-still-judged-for-it)
- "About 1.6 million people in the UK have this agonising condition" (same article, standfirst)
- "The Guardian has over 1 million recurring digital supporters from more than 180 countries around the world." (https://www.theguardian.com/about)
- "Choose to give once from just £1, or set up a recurring amount to power our reporting every month or year." (https://www.theguardian.com/about)

**BBC News**
- "Thousands of US flights still cancelled or delayed two days after grounding of planes nationwide" (https://www.bbc.com/news)
- "The US transport secretary says that normal air-traffic operations may not be restored until Monday." (https://www.bbc.com/news)
- "The BBC has asked the White House and Starlink for comment." (https://www.bbc.com/news/articles/c6m25zg88k45o)
- "The BBC is the world’s leading public service broadcaster" (https://www.bbc.co.uk/aboutthebbc)

**The New York Times**
- "These top stories are free to read." (https://www.nytimes.com/)
- "Jensen Huang Carried a Secret for More Than a Year. It Led to His Downfall." (https://www.nytimes.com/)
- "The biggest stories of our time, in 20 minutes a day." (https://www.nytimes.com/, newsletter/podcast menu)
- "Live news, investigations, opinion, photos and video by the journalists of The New York Times from more than 150 countries around the world." (https://www.nytimes.com/, meta description)

**Smashing Magazine**
- "Useful front-end & UX tips, delivered once a week." (https://www.smashingmagazine.com/)
- "On front-end & UX. Trusted by 182,000+ folks." (https://www.smashingmagazine.com/)
- "An AI feature can save users time on a task, only for them to spend it checking the results." (https://www.smashingmagazine.com/, article card summary)
- "Before an article is published, it’s reviewed by independent reviewers" (https://www.smashingmagazine.com/about/)

**Wait But Why**
- "A popular long-form, stick-figure-illustrated blog about almost everything." (https://waitbutwhy.com/, meta description)
- "How to Pick a Career (That Actually Fits You)" (https://waitbutwhy.com/)
- "I have a surprise for you." (https://waitbutwhy.com/2020/09/universe.html)
- "Thousands of human hours later, the app is done. 250 objects, 30,000+ words of explanations and fun facts" (https://waitbutwhy.com/2020/09/universe.html)

## Not verified

- NYT subscription page content (fetch returned an error page) and the Guardian contribute page (rendered in the browser), so the pricing and paywall copy on both is not analysed.
- Smashing Magazine article-page patterns (bylines, author bios, reading time on the article itself). The article fetch did not resolve.
- Reading-level scores (for example Flesch) were not computed. Item 6 under Content patterns rests on sentence samples only.
- Colour and font counts come from the HTML and inline CSS only. External stylesheets were not fetched, so the real palettes may be larger.
- Visual layout, above-the-fold position and image subject matter were not checked against screenshots. The "first screen" claims rest on document order, not rendering.
- Homepage headlines change hourly. The quoted headlines are a 2026-11-16 snapshot and will not be live later. Check thresholds 1–3 are drawn from one snapshot per site and should be treated as starting points.
- The Guardian `/uk` edition was fetched. Other editions may differ.

## Verification

Re-checked 2026-11-16 by a separate verifier. Every tagged URL was re-fetched with `curl`, and each quote was matched against the page text after tags and entities were stripped. Matching ignored only whitespace, punctuation and quote-mark style.

- Quotes: 20 checked, 20 confirmed verbatim, none removed. The Guardian "from just £1" quote is in the HTML as "from just <!-- -->£<!-- -->1", so a naive substring match misses it. Wait But Why returns a 403 "Checking your browser" page to a Chrome user agent but serves the real page to a curl user agent, so the fetcher's user agent matters for that site.
- Claims spot-checked and confirmed in the fetched HTML: "BBC Verify" on the BBC homepage, "Zelensky said" in the BBC article, the Scott Trust on the Guardian about page, Royal Charter and Ofcom on the BBC about page, corrections and AI chapters in the NYT ethics handbook, Smashing's Experts Panel, "6 min read", "Itai Ron/Reuters", "See all newsletters" and "View all Opinion", the Guardian "the world's leading liberal voice" description, the Smashing and Wait But Why meta descriptions, the Wait But Why nav labels and comment counts, the accent hex colours (#b80000, #d33a2c, #052962, #c70000, #bb3b80), Mija and Elena on Smashing, skip links on four homepages and none on Wait But Why, `lang="en-GB"` on BBC, 0 Smashing images without alt, no canonical on Smashing, and `<picture>` counts of 134 (Guardian) and 66 (NYT).
- Corrected: the NYT was described as a "strict two-family type system" and design pattern 1 said "two families at most". NYT inline CSS also declares nyt-karnak and nyt-imperial (one rule each), so both now say "two main families". Check 12 as first written would have flagged the NYT exemplar itself (4 first-family stacks), so it now ignores families used in only one or two rules.
- Updated: the Wait But Why alt-text count was 55 of 65 at first fetch and 59 of 69 on re-fetch. The homepage changes, so the text now says "most images" and gives both counts.
- Not re-measured: headline word-count medians, question-headline counts, digit shares and the colour totals (13, 20, 94). These come from a homepage snapshot that changes hourly.
