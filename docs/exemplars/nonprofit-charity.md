# Exemplar playbook: Nonprofits and charities (`nonprofit-charity`)

Built offline on 2026-11-16 from plain HTTP fetches (curl, desktop Chrome user agent, no JavaScript executed). The page text below is what a server-rendered fetch returns, which is the same view the Web Rescue Room fetcher gets. Numbers drawn in by JavaScript counters are missing from these fetches. Where that matters, it is noted.

## Sites

| # | Site | Pages fetched (HTTP status) | Why exemplary |
|---|------|------------------------------|---------------|
| 1 | charity: water | https://www.charitywater.org/ (200), https://www.charitywater.org/donate (200) | The standard example of a mission headline plus proof. It explains its 100% model in one line, maps a gift to an outcome ("$20 a month ... six people"), and shows four rating seals. |
| 2 | Doctors Without Borders (MSF USA) | https://www.doctorswithoutborders.org/ (200), https://give.doctorswithoutborders.org/campaign/675296/donate (200, redirected from donate.doctorswithoutborders.org) | Leads with a dated field story and a principled mission line. Photos are credited to named photographers. The donate page answers donor FAQs and gives a phone number. |
| 3 | Wikimedia Foundation | https://wikimediafoundation.org/ (200), https://wikimediafoundation.org/about/ (200) | Says who it is in seven words ("the nonprofit that hosts Wikipedia"). Scale is shown with plain numbers, and volunteers are profiled by name and country. |
| 4 | GiveDirectly | https://www.givedirectly.org/ (200), https://www.givedirectly.org/about/ (200) | Puts the donation form in the hero with preset amounts. Each claim has one statistic (85%, 48%, 90%, 2.5x). Beneficiary stories carry a name, a country and dollar figures, and press quotes are attributed. |
| 5 | WWF (UK site, WWF-UK) | https://www.wwf.org.uk/ (200), https://www.wwf.org.uk/about (200, redirected from /who-we-are) | A large federated charity. Its homepage runs on a seasonal product offer ("Adopt a penguin") and shows "About WWF" facts (founded 1961, nearly 100 countries, 1.4 million UK supporters). It is useful as a contrast case where the commerce hero displaces the mission. |

Swaps: WWF US (worldwildlife.org) returned 403 to every fetch, so it was replaced with WWF-UK. That keeps the suggested organisation, but on a site that can be fetched. Save the Children US also returned 403 and was not used. MSF inner pages /who-we-are and /what-we-do returned 403, so the donate page was used as MSF's inner page.

## Content patterns

1. **The headline is the mission, written as a verb phrase about the beneficiary.** charity: water: "Bring clean and safe water to every person on the planet" (11 words). GiveDirectly: "Send money directly to people who need it most." (9 words). Both are imperative or infinitive, name the good thing (water, money) and name who receives it. Neither starts with "Welcome" or with the charity's own name.
2. **A plain "who we are" line in the first screen.** Wikimedia: "We are the nonprofit that hosts Wikipedia." MSF puts a one-sentence mission ("independent, impartial medical humanitarian assistance") directly under its story hero. WWF-UK states "We are WWF, the leading global environmental charity", but only in the second section, below a product offer.
3. **Numbers do the persuading.** Every exemplar has an impact block with scale numbers: charity: water (218,691 projects, 29 countries, 22,051,391 people), Wikimedia (15 billion views a month, 265,000 volunteers, 67 million articles, 300+ languages), MSF (17,071,300 consultations, 1,772,100 patients admitted), GiveDirectly (2,275,381 people reached, $1B+ delivered, 160,000+ donors, 24 academic studies). WWF-UK's homepage uses three facts and no impact counter.
4. **A gift amount tied to a concrete outcome.** charity: water: $20 a month brings water to "six people — an entire family". GiveDirectly's stories give the transfer amounts ($120, $70, $150, $600). Wikimedia gives the average gift (about $10). The amount becomes an outcome the reader can picture.
5. **They say where the money goes, as a figure.** charity: water says 100% of public donations fund projects (stated three times: hero area, donate page, footer). GiveDirectly says 85% of funds are delivered directly (elsewhere on the page ">87% ... through our flagship program"). MSF has a "How we use funds" tab and says "90% of our funding comes from individual donors".
6. **Proof is shown three ways at once: named people, third-party ratings, attributed press.**
   - Named people: GiveDirectly (Didier in Kenya, Francoise in Rwanda, Denis in Uganda, each with a first-person quote and dollar amounts). Wikimedia (13+ volunteers, each with a name, country and a specific accomplishment, for example "all of New Zealand's 1,800 endemic moth species").
   - Ratings: charity: water shows Charity Navigator, CharityWatch, Candid and BBB seals as images with alt text. MSF's donate page shows Charity Navigator, GuideStar and CharityWatch seals (no BBB seal in the fetched HTML). GiveDirectly shows the Charity Navigator score (99%) and a CharityWatch "A".
   - Press: GiveDirectly quotes The New York Times, The Economist, Fast Company, Forbes and the Financial Times, each with a "Read more" link.
7. **Legal identity in the footer.** charity: water shows its EIN, 501(c)(3) status and its UK charity number. MSF shows its EIN and 501(c)(3) on the donate page. Wikimedia says "United States 501(c)(3) tax-exempt organization" on About. Small charities usually leave this out.
8. **Calls to action are short verbs, and there are several kinds.** "GIVE TODAY", "Join Today", "Sponsor Now", "Get Started", "Browse Fundraisers" (charity: water); "Donate Now", "Give Monthly", "More Ways to Give" (MSF); "Give now", "Make a major gift" (GiveDirectly); "Adopt as a gift" (WWF-UK). There is one primary verb (give or donate), and secondary paths (monthly, fundraise, legacy, in honour) get their own labelled cards. Monthly giving is offered on all five sites (on WWF-UK only on the linked donate page, support.wwf.org.uk/donate: "Prefer a monthly amount?"; the WWF-UK homepage and About page do not mention it).
9. **Voice: "we" for the work, "you" for the donor's part.** The prose leans on "we" (we/our/us against you/your: charity: water 29 to 15, MSF 21 to 7, WWF-UK 22 to 4). The CTAs and donate copy switch to "your donation", "your gift" and "your support".
10. **Sentences of 15 to 23 words, reading grade about 10 to 13.** Computed from the fetched paragraph text: charity: water averages 15.5 words per sentence (Flesch-Kincaid grade about 10.0), WWF-UK 16.8 (about 9.6), Wikimedia 17.9 (about 13.4), GiveDirectly 23.0 (about 13.5), MSF 23.4 (about 13.4). Short punchy lines carry the key claims ("Give water. Get proof. Every single time.").
11. **Recency is visible.** MSF shows an "[URGENT]" banner and news items dated within the past week (Nov 12 and 13, 2026). Wikimedia lists current policy news. GiveDirectly promotes a dated live event. The homepage reads as maintained.
12. **Donor anxieties are answered before anyone asks.** MSF's donate page has an FAQ ("Is my donation secure?", "Do I get a receipt?", "How will my gifts be used?") and a Donor Services phone line with opening hours. charity: water lists check, stock, crypto and wire options with the address.
13. **Navigation labels are plain nouns.** About, Our Work, What We Do, Where We Work, Financials, Ways to Give, Get Involved, Donate. MSF and charity: water both name finances in their navigation ("Finances, Reporting & Accountability", "See Our Financials").
14. **What they avoid.** No "Welcome to our website". No unexplained acronym as the hero (MSF expands "Doctors Without Borders/Médecins Sans Frontières (MSF)" at first use). No "make a difference" sentence standing alone: where generic phrases appear ("change lives", "Together, we can"), a number or a named person sits right next to them. GiveDirectly answers the obvious objection head on ("And no, they don't just blow it on booze.").

Weak spots inside the exemplars (useful as "even the best slip" notes):
- charity: water's homepage has four `<h1>` elements: the mission line plus each of its three impact counters (218,691, 29, 22,051,391).
- Wikimedia's homepage has no `<h1>` element. The hero is an `<h2>` with a rotating-word carousel ("We support protect fund open human knowledge" as plain text).
- GiveDirectly's About page has the H1 "Recent press" while the real headline sits in an H2.
- Some stats conflict within one page. MSF says "90% of our funding comes from individual donors" and, in the navigation, "Individuals like you provide 95% of our funding". Wikimedia says "nearly 265,000 volunteers every month" and "nearly 250,000 volunteers". GiveDirectly says "85% Funds directly delivered" and ">87% of funds".
- WWF-UK's first screen is a seasonal adoption product. The mission line comes later, and the homepage has no impact numbers.

## Design patterns

Observed from the fetched HTML and inline CSS only. External stylesheets were not fetched, so colour counts are a lower bound.

1. **Real documentary photography, not illustration.** Every hero and story card uses photos of identifiable people or wildlife with descriptive alt text. Examples: "Young boy with a green short-sleeve shirt holds a glass of water and smiles." (charity: water), "Patient sits in a chair reading" (MSF), "Esther in Rwanda" (GiveDirectly). Illustration is kept to small extras (a newsletter envelope on charity: water).
2. **Photo credits sit on the image.** MSF captions photos with place, year and photographer ("Bangladesh 2026 © Fatima Tuj Johora/MSF"). WWF-UK credits "© WWF-UK" and "© Shutterstock / MarcelClemens / WWF". This doubles as authenticity proof.
3. **Restrained palette: one brand colour and one action colour.** charity: water's inline CSS is dominated by near-black #222520, white, navy #003366 and its signature yellow #ffca0a/#ffd53b. GiveDirectly uses deep green #095845 (58 uses) with near-black #262626 and greys. The one saturated colour is kept for brand and action.
4. **One or two typefaces.** GiveDirectly: Inter (plus aktiv-grotesk). Wikimedia: Inter plus Montserrat as the display face. MSF: Avenir with Bitter and Oswald (Google Fonts). WWF-UK: Open Sans. charity: water: Roboto in inline CSS. No exemplar mixes more than three families in the CSS that was visible.
5. **Big numerals as a design element.** Impact numbers are set in their own block with a short label under each (charity: water's "the details" explainers, Wikimedia's "By the numbers", GiveDirectly's stat buttons). Numbers break up the text and are scannable.
6. **A donate button in the header on every page.** MSF, Wikimedia, GiveDirectly and WWF-UK have Donate/Give inside the server-rendered `<header>`. charity: water's `<nav>` is empty in the fetched HTML (filled by JavaScript), so its header button could not be confirmed; its first "Give" link in the HTML is in the footer. GiveDirectly and Wikimedia also put an amount picker with once/monthly toggles in the page body.
7. **Repeated card grids for ways to give.** charity: water has eight cards, each with an image, a one-sentence benefit and a verb CTA. WWF-UK uses three action cards with an image, a heading and a CTA. The layout stays the same from card to card.
8. **Trust seals in a strip.** Seal logos are grouped in one band (charity: water footer and donate page, MSF donate page, GiveDirectly mid-page), never scattered.
9. **Medium density, long scroll.** Homepages run long (GiveDirectly about 250 extracted lines, MSF about 350), split into clearly headed sections: mission, proof, stories, ways to give, news, footer. Each section has one heading and one CTA.

## Detectable checks

Each check runs on code-computed facts from the fetched HTML (plus the PageSpeed screenshot only where noted). The thresholds come from the exemplar range above.

| id | Check (what code computes) | Pass condition | Recommendation template (for a small charity) |
|----|----------------------------|----------------|-----------------------------------------------|
| np-01 | Mission headline: text of the first `<h1>` (or the first heading if there is no H1) | 1 H1; 5 to 14 words; contains a verb; does not start with "Welcome" or with the org name alone | Your main headline reads "{h1}". The best charities open with what they do and for whom, in under 14 words, like "Send money directly to people who need it most." Try "{verb} {what} for {who} in {where}." |
| np-02 | Single H1 present | count(h1) == 1. Note: this is a best-practice rule, not the exemplar range. Only 3 of 5 exemplar homepages pass it (charity: water has 4 H1s, Wikimedia has 0). | Your page has {n} main headings (H1). Use exactly one, and make it your mission line, so search engines and screen readers know what you do. |
| np-03 | "Who we are" sentence in first 150 words of visible text | regex `\b(we are|we're)\b` or `{org} is (a|an|the)` followed by nonprofit/charity/organi[sz]ation | Within the first screen, say plainly what you are: "We are a {type} charity that {does what} in {place}." Wikimedia does it in seven words. |
| np-04 | Concrete number in hero (first 150 words) | at least 1 number with a unit (people, families, meals, countries, %, $) | Visitors trust numbers more than adjectives. Add one real figure near your headline, such as "{n} families helped since {year}". |
| np-05 | Impact block | at least 2 numbers of 3+ digits, or 2 numbers each followed by an impact noun, within one section | Add a short "our impact" strip with 2 or 3 numbers (people served, projects, years). Every top charity in this category has one. |
| np-06 | Gift-to-outcome sentence | regex: a currency amount within 12 words of provide/bring/feed/give/fund/enough/buys/covers | Tell donors what their gift does: "${amount} a month {provides outcome}." charity: water writes "$20 a month is enough to bring six people ... clean water each year." |
| np-07 | Where the money goes | regex `\d{1,3}\s?%` within 8 words of donation/funds/program/directly, or a link matching financ\|annual report\|accountab | Say how much of each gift reaches the work, and link your accounts or annual report. Donors look for this before giving. |
| np-08 | Donate CTA in header or nav | `<header>`/`<nav>` contains a link or button matching donate\|give. If the `<nav>` is empty in the fetched HTML (client-rendered, as on charity: water), report unknown rather than fail | Put a "Donate" button in the top bar of every page, not only at the bottom. |
| np-09 | CTA label quality | donate-type CTA texts are 1 to 4 words and start with a verb; no primary CTA is just "Learn more", "Click here", "Submit" or "Read more" | Your buttons say "{label}". Use a verb that names the action, such as "Donate now", "Give monthly" or "Sponsor a family". |
| np-10 | Monthly giving offered | "monthly" appears on the homepage or the linked donate page | Offer a monthly option ("Give monthly"). All five exemplars do, because regular gifts let a charity plan ahead. |
| np-11 | Preset amounts on donate form | 2+ buttons/radios whose label matches `^\$?£?€?\d+` on the donate page | Give 3 or 4 suggested amounts on your donate form, each tied to an outcome, instead of an empty box. |
| np-12 | Third-party trust marks | img alt/src or text matches Charity Navigator\|CharityWatch\|Candid\|GuideStar\|BBB\|Fundraising Regulator\|Charity Commission\|ACNC\|ANBI | If you are registered or rated, show it. Add your charity registration and any rating badge in one strip near the donate button. |
| np-13 | Legal identity | regex EIN\|501\(c\)\(3\)\|registered charity\|charity (number\|no\.?)\|ABN in the footer or on the donate page | Add your registration number (for example your EIN or charity number) to the footer. It is a quick trust signal and many donors check it. |
| np-14 | Named stories | at least 1 quote or testimonial with a capitalised first name plus "in\|from" plus a place, or name plus role | Your stories don't say who they are about. With consent, use a first name, a place and one specific detail: "Mirriam in Malawi paid her daughter's school fees." |
| np-15 | Real, described photography | 60% or more of content `<img>` (excluding logos and icons) have an alt of 4+ words; hero is a raster photo (jpg/webp/avif), not svg; optional PSI screenshot check | Use real photos of your work and the people you serve, and describe them in the alt text ("Volunteer handing a food parcel to a family in {town}"). Avoid stock or illustration in the hero. |
| np-16 | Sentence length and reading grade | homepage paragraph text averages 25 words or fewer per sentence and Flesch-Kincaid grade 14 or below | Your average sentence is {asl} words. Aim for about 15 to 20 words. Split long sentences, and keep each key claim to one short line. |
| np-17 | Specifics vs filler | ratio of generic phrases (make a difference, change lives, empower, together we can, passionate, dedicated to, join us, vital, transform) to concrete tokens (numbers, place names, proper names); flag when there are more generic phrases than concrete tokens in the hero plus the first two sections | Phrases like "{phrase}" appear without a fact beside them. Pair each with a number, a place or a name, or cut it. |
| np-18 | Consistent statistics | the same metric pattern (for example "% of our funding", "volunteers", "% of funds") appears with different values on one page | Your page gives two different numbers for {metric} ({a} and {b}). Pick the current figure and use it everywhere. |
| np-19 | Freshness | newest date found in visible text (news, events) within 180 days; copyright year equals the current year | Your newest update is dated {date}. Add a recent story or news item. A homepage that looks current tells donors you are active. |
| np-20 | Plain navigation | 7 or fewer top-level nav items; labels from plain set (About, Our work, What we do, Where we work, Get involved, Ways to give, Donate, Financials, News, Contact); flag vague labels (Explore, Discover, Resources, Solutions) | Rename "{label}" to a plain label like "Our work" or "Get involved", and keep the top menu to 7 items or fewer. |
| np-21 | Donor support on donate page | donate page contains a phone number or email and a FAQ/receipt/secure statement | Add a short FAQ under your donate form (Is it secure? Will I get a receipt? How is my gift used?) and a contact email or phone for donation questions. |
| np-22 | Colour and type restraint | distinct font families in fetched CSS 3 or fewer; dominant saturated hex colours 4 or fewer | Use one brand colour plus one action colour for buttons, and one or two typefaces, so your donate button stands out. |

## Anti-patterns

General observations about weak sites in this category. These were not measured on a fetched sample of weak sites.

- A headline that is the org name or "Welcome to {Org}", with no statement of the cause.
- Mission statements built from abstract nouns ("empowering communities through sustainable holistic solutions") with no who, what or where.
- No numbers anywhere, or numbers with no date or unit ("thousands helped").
- The donate button only in the footer, or linking off to a third-party form with no context.
- A donate form with an empty amount box, no monthly option and no outcome per amount.
- Stock photos of smiling strangers, or clip-art hands and hearts, instead of the charity's own work. Photos without alt text.
- "Our Story" pages about the founder's feelings, with nothing on outcomes.
- No registration number, no financials and no annual report link.
- A stale homepage: the latest news is years old, an event has already passed, or the copyright year is out of date.
- Generic phrases standing alone: "make a difference", "change lives", "together we can", "your support is vital".
- Vague navigation (Explore, Discover, Resources) and too many top-level items.
- Contradictory figures for the same metric (seen even in exemplars; see the weak spots above).
- Guilt-heavy or "poverty porn" imagery without consent. GiveDirectly explicitly addresses consent in its stories, which is a positive model.
- Long paragraphs (30+ words per sentence) and reading grade 15 or higher.

## Evidence quotes

All quotes are copied exactly from the fetched page text. Each is 25 words or fewer, with at most 4 per site.

**charity: water**
1. "Bring clean and safe water to every person on the planet" (homepage H1). https://www.charitywater.org/
2. "Give water. Get proof. Every single time." https://www.charitywater.org/
3. "A gift of just $20 a month is enough to bring six people — an entire family — clean water each year." https://www.charitywater.org/
4. "you can trust 100% of your donation will go directly to water solutions, every cent, every time." https://www.charitywater.org/donate

**Doctors Without Borders (MSF USA)**
1. "How MSF is bringing diabetes care to Rohingya refugees in Bangladesh" (homepage H1). https://www.doctorswithoutborders.org/
2. "We provide independent, impartial medical humanitarian assistance to the people who need it most." https://www.doctorswithoutborders.org/
3. "Bangladesh 2026 © Fatima Tuj Johora/MSF" (photo credit). https://www.doctorswithoutborders.org/
4. "If you would like assistance with your donation, please contact Donor Services at (888) 392-0392" https://give.doctorswithoutborders.org/campaign/675296/donate

**Wikimedia Foundation**
1. "We are the nonprofit that hosts Wikipedia. We support the people, technology, and policies that enable reliable information to be shared with the world." https://wikimediafoundation.org/
2. "Wikipedia is the only website among the top 10 most visited that is hosted by a nonprofit organization." https://wikimediafoundation.org/
3. "Siobhan expands English Wikipedia with knowledge about notable women in biodiversity and natural history." https://wikimediafoundation.org/
4. "The majority of our funding comes from readers, with the average single donation being around $10 [USD]." https://wikimediafoundation.org/about/

**GiveDirectly**
1. "Send money directly to people who need it most." (homepage H1). https://www.givedirectly.org/
2. "There's no middlemen. Your donation goes directly to someone in need, efficiently delivered via mobile money." https://www.givedirectly.org/
3. "I got my first transfer of $120 in September 2022, I saved it and waited for the second transfer" (Denis in Uganda). https://www.givedirectly.org/
4. "And no, they don't just blow it on booze." https://www.givedirectly.org/about/

**WWF-UK**
1. "Adopt a penguin" (homepage H1). https://www.wwf.org.uk/
2. "Over 1.4 million UK supporters" https://www.wwf.org.uk/
3. "Nature is in crisis. Wildlife is declining, habitats are disappearing, and climate change is reshaping the planet." https://www.wwf.org.uk/
4. "And you have been with us every step of the way. Thank you." https://www.wwf.org.uk/about

## Not verified

- worldwildlife.org (WWF US), savethechildren.org, and MSF's /who-we-are and /what-we-do pages returned HTTP 403 to curl. Their content is not described here.
- Some numbers are rendered by JavaScript and were missing from the fetched HTML (MSF's country count and fund-use percentages, Wikimedia's edits-per-minute figure, and several WWF-UK about-page percentages). The checks should not penalise a site only because a counter is client-rendered. Use the PSI screenshot or treat it as unknown.
- Colour and font findings come from inline CSS and Google Fonts links only. External stylesheets were not fetched, so actual palettes may include more colours.
- Reading grade and sentence length are approximate. They were computed with a simple syllable heuristic over `<p>` text, which includes captions and footer copy.
- The homepage hero content is campaign-driven and changes often (WWF-UK's seasonal adoption, MSF's story of the week). The quotes reflect the 2026-11-16 fetch.
- The anti-patterns list is general category knowledge and was not measured on a fetched sample of weak charity sites.
- The PSI screenshot and visual layout (above-the-fold extent, button contrast) were not checked. "First screen" is approximated as the first 150 words of visible text.

## Verification

Checked on 2026-11-16 by re-fetching all ten tagged pages with curl (desktop Chrome user agent, all returned HTTP 200), plus https://support.wwf.org.uk/donate (200) to settle the WWF-UK monthly-giving claim. Quotes were matched against the visible text (scripts and styles removed, tags stripped), ignoring case, whitespace and punctuation.

Quotes: 20 checked, 20 found verbatim on their tagged URL. The "(homepage H1)" labels were confirmed against the `<h1>` elements for charity: water, MSF, GiveDirectly and WWF-UK. None removed.

Claims spot-checked and confirmed: impact numbers for all five sites; the 100% statements on charity: water (homepage and donate page); EIN, 501(c)(3) and UK charity number on charity: water; the MSF FAQ items, Donor Services phone line and opening hours; the MSF 90% and 95% conflict; Wikimedia's 265,000 and 250,000 conflict; the GiveDirectly 85% and >87% conflict; Wikimedia's zero H1s and the carousel H2 hero; the GiveDirectly About H1 "Recent press"; 14 named Wikimedia volunteer profiles with a country each; GiveDirectly's story names and places (Didier in Kenya, Francoise in Rwanda, Mirriam in Malawi, Denis in Uganda, Rabeca in Mozambique) and amounts ($70, $120, $150, $600); the press logos as image alt text with "Read more" links; the 99% Charity Navigator and "A" CharityWatch ratings; GiveDirectly's consent section; the dated GiveDirectly event (Wed, Dec 16); MSF's [URGENT] banner and Nov 12 and 13 news; the photo credits and alt texts quoted in the design section; the hex colours #222520, #003366, #ffca0a, #ffd53b and #095845 (58 uses); and the font families for MSF, GiveDirectly, WWF-UK and charity: water.

Corrected:
- Ratings: MSF does not show a BBB seal in the fetched donate page. Its seals are Charity Navigator, GuideStar and CharityWatch. The claim now splits charity: water from MSF.
- Fonts: Wikimedia's display face is Montserrat (a sans-serif, from `--wp--preset--font-family--display`), not a serif.
- Header donate button: charity: water's `<nav>` is empty in server HTML, so "all five" was not supported by the fetch. Now four confirmed, one unknown. Check np-08 now reports unknown for an empty, client-rendered nav.
- Monthly giving: WWF-UK offers it only on its linked donate page, not on the homepage or About page. This is now stated.
- Added a weak spot: charity: water has four H1 elements, because its impact counters are H1s.

Checks that do not follow from the exemplar range:
- np-02 (exactly one H1) fails 2 of 5 exemplars (charity: water with 4, Wikimedia with 0). It is kept as a best-practice rule and now labelled as such.

Not re-verified: the we/you word ratios, the sentence-length and reading-grade figures, the card counts (charity: water's eight ways-to-give cards, WWF-UK's three action cards), the "about 250 / 350 extracted lines" page-length figures, and the URL redirects named in the Sites table.
