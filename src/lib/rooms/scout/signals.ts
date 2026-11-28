// Scout's rule table (PLAN step 1). Each signal is a plain-language observation about the page that
// points at one site type. collect records which signals fired (ids only); interpret sums the
// weights. The closed type list is this project's own (the ten playbook categories plus "other").
// Signal rows for saas, local services, e-commerce, publishers and agencies are adapted from
// claude-seo skills/seo/SKILL.md and geo-seo-claude skills/geo-audit/SKILL.md (both MIT); the
// marketplace, enterprise, nonprofit, government and education rows are hand-written from the
// step 10 playbook seeds and are untested heuristics. Era: 2026-11. Review with the playbooks.

import type { SiteSubtype, SiteType } from "@/lib/contracts";

export interface SignalInput {
  host: string;
  text: string; // lower-case visible text
  hrefs: string[]; // lower-case absolute link URLs
  linkLabels: string[]; // lower-case link and button labels
  schemaTypes: string[]; // lower-case schema.org types
  platforms: string[];
  ogType: string;
  hasTel: boolean;
  hasMapEmbed: boolean;
  hasRss: boolean;
  timeCount: number;
  hasAuthorMeta: boolean;
}

export interface Signal {
  id: string;
  type: Exclude<SiteType, "other">;
  weight: number;
  label: string; // shown as a deciding signal
  test: (s: SignalInput) => boolean;
}

const path = (s: SignalInput, re: RegExp) =>
  s.hrefs.some((h) => {
    try {
      return re.test(new URL(h).pathname);
    } catch {
      return false;
    }
  });
const label = (s: SignalInput, re: RegExp) => s.linkLabels.some((l) => re.test(l));
const text = (s: SignalInput, re: RegExp) => re.test(s.text);
const schema = (s: SignalInput, re: RegExp) => s.schemaTypes.some((t) => re.test(t));

const LOCAL_SCHEMA =
  /^(localbusiness|dentist|physician|medicalclinic|medicalbusiness|plumber|electrician|hvacbusiness|roofingcontractor|locksmith|homeandconstructionbusiness|generalcontractor|restaurant|cafeorcoffeeshop|bakery|barorpub|foodestablishment|hairsalon|beautysalon|dayspa|nailsalon|healthandbeautybusiness|legalservice|attorney|accountingservice|autorepair|veterinarycare|optician|professionalservice|store)$/;

export const SIGNALS: Signal[] = [
  // SaaS and software
  { id: "saas_pricing_link", type: "saas-software", weight: 2, label: "a Pricing or Plans link", test: (s) => path(s, /^\/(pricing|plans)\b/) || label(s, /^pricing$/) },
  { id: "saas_free_trial", type: "saas-software", weight: 2, label: "free-trial or free-plan wording", test: (s) => text(s, /free trial|start (for )?free|try (it )?(for )?free|free plan|free forever|no credit card/) },
  { id: "saas_demo", type: "saas-software", weight: 2, label: "a demo or contact-sales button", test: (s) => label(s, /(request|book|get|schedule) a demo|contact sales|talk to sales/) },
  { id: "saas_signup", type: "saas-software", weight: 1, label: "a sign-up or log-in link", test: (s) => label(s, /^(sign up|log in|login|sign in|get started)\b/) },
  { id: "saas_features", type: "saas-software", weight: 1, label: "Features or Integrations pages", test: (s) => path(s, /^\/(features|integrations|product)\b/) },
  { id: "saas_docs", type: "saas-software", weight: 1, label: "Docs or API pages", test: (s) => path(s, /^\/(docs|api|developers?)\b/) || s.hrefs.some((h) => /\/\/(docs|developers?|api)\./.test(h)) },
  { id: "saas_app_subdomain", type: "saas-software", weight: 1, label: "a link to an app. subdomain", test: (s) => s.hrefs.some((h) => /\/\/app\./.test(h)) },
  { id: "saas_seat_price", type: "saas-software", weight: 2, label: "prices per user or per month", test: (s) => text(s, /[$£€]\s?\d+[^.]{0,20}(per|\/)\s?(user|seat|member|month|mo)\b/) },
  { id: "saas_schema", type: "saas-software", weight: 3, label: "SoftwareApplication schema", test: (s) => schema(s, /^(softwareapplication|webapplication|mobileapplication)$/) },

  // E-commerce and retail
  { id: "shop_cart", type: "ecommerce-retail", weight: 3, label: "a cart or checkout link", test: (s) => path(s, /^\/(cart|basket|bag|checkout)\b/) || label(s, /^(cart|basket|bag)\b/) },
  { id: "shop_add_to_cart", type: "ecommerce-retail", weight: 3, label: "Add to cart buttons", test: (s) => text(s, /add to (cart|bag|basket)|quick add|buy now/) },
  { id: "shop_product_paths", type: "ecommerce-retail", weight: 2, label: "product or collection pages", test: (s) => path(s, /^\/(products?|collections|shop|store)\b/) },
  { id: "shop_schema", type: "ecommerce-retail", weight: 3, label: "Product schema", test: (s) => schema(s, /^(product|offer|aggregateoffer|productgroup)$/) },
  { id: "shop_platform", type: "ecommerce-retail", weight: 3, label: "a shop platform (Shopify, WooCommerce and similar)", test: (s) => s.platforms.some((p) => /shopify|woocommerce|bigcommerce|magento/i.test(p)) },
  { id: "shop_shipping", type: "ecommerce-retail", weight: 1, label: "shipping or returns wording", test: (s) => text(s, /free (standard |ground |express )?(shipping|delivery)|\d+[- ]day returns|returns? (policy|& exchanges)/) },

  // Marketplaces, travel and hospitality
  { id: "mkt_supply_cta", type: "marketplace-travel-hospitality", weight: 3, label: "a 'become a host' or 'list your property' link", test: (s) => label(s, /become a (host|seller|partner)|list your (property|space|home|business)|sell on |hotel owners|for hosts/) },
  { id: "mkt_booking_terms", type: "marketplace-travel-hospitality", weight: 2, label: "check-in, guests or per-night wording", test: (s) => text(s, /check[- ]?in|check[- ]?out|per night|\/night|\bguests?\b.{0,40}\b(dates|rooms?)\b|book your (stay|room|trip)/) },
  { id: "mkt_schema", type: "marketplace-travel-hospitality", weight: 3, label: "hotel, lodging or trip schema", test: (s) => schema(s, /^(hotel|lodgingbusiness|hostel|resort|bedandbreakfast|campground|touristtrip|touristattraction|vacationrental|travelagency|flightreservation)$/) },
  { id: "mkt_paths", type: "marketplace-travel-hospitality", weight: 2, label: "rooms, stays, tours or flights pages", test: (s) => path(s, /^\/(hotels?|rooms|stays|flights|tours|experiences|rentals|campsites|hostels)\b/) },
  { id: "mkt_words", type: "marketplace-travel-hospitality", weight: 1, label: "hotel, hostel or rental wording", test: (s) => text(s, /\b(hotel|hostel|vacation rental|holiday let|campsite|guesthouse|b&b|resort)s?\b/) },

  // Enterprise and corporate
  { id: "ent_investors", type: "enterprise-corporate", weight: 3, label: "an Investors link", test: (s) => path(s, /^\/(investors?|investor-relations|ir)\b/) || label(s, /^investors?( relations)?$/) || s.hrefs.some((h) => /\/\/(investors?|ir)\./.test(h)) },
  { id: "ent_industries", type: "enterprise-corporate", weight: 2, label: "an Industries section", test: (s) => path(s, /^\/(industries|sectors)\b/) || label(s, /^industries$/) },
  { id: "ent_careers", type: "enterprise-corporate", weight: 1, label: "a Careers link", test: (s) => path(s, /^\/(careers|jobs)\b/) || label(s, /^careers$/) },
  { id: "ent_newsroom", type: "enterprise-corporate", weight: 1, label: "a Newsroom or Press link", test: (s) => path(s, /^\/(newsroom|press|media-centre|media-center)\b/) },
  { id: "ent_global", type: "enterprise-corporate", weight: 1, label: "global scale wording", test: (s) => text(s, /fortune (500|global 500)|offices in \d+|\d+\+? countries|worldwide|global (leader|company)/) },

  // Local services
  { id: "local_tel", type: "local-services", weight: 2, label: "a tap-to-call phone link", test: (s) => s.hasTel },
  { id: "local_schema", type: "local-services", weight: 4, label: "LocalBusiness schema", test: (s) => schema(s, LOCAL_SCHEMA) },
  { id: "local_address", type: "local-services", weight: 2, label: "a street address", test: (s) => text(s, /\b\d{1,5}\s+([a-z0-9'-]+\s){1,3}(street|st\.|avenue|ave\.|road|rd\.|boulevard|blvd\.?|lane|suite)(,|\s+(suite|unit|#)|\s*\n)/) },
  { id: "local_hours", type: "local-services", weight: 2, label: "opening hours", test: (s) => text(s, /(mon|tue|wed|thu|fri|sat|sun)[a-z]*\.?\s*(-|–|to)\s*(mon|tue|wed|thu|fri|sat|sun)[a-z]*\.?\s*:?\s*\d{1,2}(:\d\d)?\s*(am|pm)|opening hours|hours of operation/) },
  { id: "local_map", type: "local-services", weight: 2, label: "a map embed", test: (s) => s.hasMapEmbed },
  { id: "local_area", type: "local-services", weight: 1, label: "service-area wording", test: (s) => text(s, /serving [a-z]+|service areas?|areas we serve|near you|in your area/) },
  { id: "local_booking", type: "local-services", weight: 1, label: "appointment or free-quote wording", test: (s) => text(s, /book (an|your) appointment|free (quote|estimate|consultation)|book a (table|facial|cleaning)|reservations?/) },

  // Publishers, media and blogs
  { id: "pub_schema", type: "publisher-media-blog", weight: 3, label: "Article or BlogPosting schema", test: (s) => schema(s, /^(article|newsarticle|blogposting|reportagenewsarticle|liveblogposting|newsmediaorganization)$/) },
  { id: "pub_rss", type: "publisher-media-blog", weight: 2, label: "an RSS feed", test: (s) => s.hasRss },
  { id: "pub_dates", type: "publisher-media-blog", weight: 2, label: "many dated stories", test: (s) => s.timeCount >= 5 || text(s, /\d+\s?min(ute)?s? read/) },
  { id: "pub_paths", type: "publisher-media-blog", weight: 1, label: "blog, news or topic pages", test: (s) => path(s, /^\/(blog|news|articles|topics?|category|tag|section)\b/) },
  { id: "pub_og_article", type: "publisher-media-blog", weight: 1, label: "og:type article", test: (s) => s.ogType === "article" },
  { id: "pub_byline", type: "publisher-media-blog", weight: 1, label: "author bylines", test: (s) => s.hasAuthorMeta },
  { id: "pub_platform", type: "publisher-media-blog", weight: 2, label: "a publishing platform (Ghost, Substack)", test: (s) => s.platforms.some((p) => /ghost|substack/i.test(p)) },

  // Nonprofits and charities
  { id: "np_donate", type: "nonprofit-charity", weight: 3, label: "a Donate button", test: (s) => label(s, /^(donate|give)( now| today| monthly)?$/) || path(s, /^\/(donate|give)\b/) || s.hrefs.some((h) => /\/\/(donate|give)\./.test(h)) },
  { id: "np_legal", type: "nonprofit-charity", weight: 4, label: "a charity registration (501(c)(3), EIN or charity number)", test: (s) => text(s, /501\(c\)\(3\)|registered charity|charity (number|no\.?|reg)|\bein\b[^a-z]{0,4}\d{2}-\d{7}|\babn\b/) },
  { id: "np_schema", type: "nonprofit-charity", weight: 3, label: "NGO schema", test: (s) => schema(s, /^(ngo|nonprofitorganization|charity)$/) },
  { id: "np_org_tld", type: "nonprofit-charity", weight: 1, label: "a .org domain", test: (s) => /\.org(\.[a-z]{2})?$/.test(s.host) },
  { id: "np_words", type: "nonprofit-charity", weight: 1, label: "volunteer or fundraising wording", test: (s) => text(s, /volunteer|fundrais|ways to give|our mission|monthly gift|your donation/) },

  // Government and public sector
  { id: "gov_domain", type: "government-public-sector", weight: 5, label: "a government domain", test: (s) => /\.(gov|mil)(\.[a-z]{2})?$|\.gc\.ca$|\.gouv\.[a-z]{2}$|\.govt\.[a-z]{2}$|\.gob\.[a-z]{2}$/.test(s.host) },
  { id: "gov_banner", type: "government-public-sector", weight: 3, label: "an official-website banner", test: (s) => text(s, /official (website|government|site) of|an official website|government agency website|here'?s how you know/) },
  { id: "gov_schema", type: "government-public-sector", weight: 3, label: "GovernmentOrganization schema", test: (s) => schema(s, /^(governmentorganization|governmentoffice|governmentservice)$/) },
  { id: "gov_tasks", type: "government-public-sector", weight: 1, label: "apply, renew or permit tasks", test: (s) => text(s, /apply (for|online)|renew (your|a)|permits?\b|council tax|benefits/) },

  // Education and edtech
  { id: "edu_schema", type: "education-edtech", weight: 4, label: "school, university or course schema", test: (s) => schema(s, /^(educationalorganization|collegeoruniversity|school|highschool|middleschool|elementaryschool|preschool|course|courseinstance)$/) },
  { id: "edu_domain", type: "education-edtech", weight: 4, label: "an education domain", test: (s) => /\.edu(\.[a-z]{2})?$|\.ac\.[a-z]{2}$|\.sch\.[a-z]{2}$|\.k12\.[a-z]{2}\.us$/.test(s.host) },
  { id: "edu_admissions", type: "education-edtech", weight: 2, label: "admissions, tuition or enrolment wording", test: (s) => text(s, /admissions?|tuition|enrol(l)?ment|financial aid|term dates|open days?/) },
  { id: "edu_learning", type: "education-edtech", weight: 1, label: "courses, lessons or tutoring wording", test: (s) => text(s, /\b(courses?|lessons?|tutor(ing|s)?|curriculum|learners?|students?)\b/) },

  // Portfolios and agencies
  { id: "pf_work_paths", type: "portfolio-agency", weight: 2, label: "Work, Projects or Case studies pages", test: (s) => path(s, /^\/(work|projects?|case-studies|portfolio|cases)\b/) || label(s, /^(work|our work|projects|case studies|portfolio)$/) },
  { id: "pf_clients", type: "portfolio-agency", weight: 2, label: "client-list or case-study wording", test: (s) => text(s, /clients include|selected (work|clients)|case stud(y|ies)|we('ve| have) worked with/) },
  { id: "pf_studio", type: "portfolio-agency", weight: 1, label: "studio or agency wording", test: (s) => text(s, /\b(design studio|creative agency|digital agency|design agency|branding agency|our studio)\b/) },
  { id: "pf_contact", type: "portfolio-agency", weight: 2, label: "a 'start a project' link", test: (s) => label(s, /start a project|let'?s work together|hire me|work with (me|us)/) },
  { id: "pf_personal", type: "portfolio-agency", weight: 2, label: "a personal portfolio introduction", test: (s) => text(s, /\bi'?m an? [a-z -]{0,30}(designer|developer|engineer|photographer|illustrator|architect)\b/) },
];

// Sub-type keywords (only where a playbook branches on them).
export const SUBTYPE_RULES: { type: SiteType; subtype: SiteSubtype; schema: RegExp; words: RegExp }[] = [
  { type: "local-services", subtype: "clinic", schema: /^(dentist|physician|medicalclinic|medicalbusiness|optician|veterinarycare)$/, words: /\b(dentist|dental|clinic|doctor|physio|chiropract|orthodont|optometr|veterinar|therap)/ },
  { type: "local-services", subtype: "trades", schema: /^(plumber|electrician|hvacbusiness|roofingcontractor|locksmith|homeandconstructionbusiness|generalcontractor|autorepair)$/, words: /\b(plumb|hvac|electrician|roofing|locksmith|handyman|heating|air conditioning|builders?|landscap|painting and decorating)/ },
  { type: "local-services", subtype: "restaurant", schema: /^(restaurant|cafeorcoffeeshop|bakery|barorpub|foodestablishment)$/, words: /\b(menu|reservations|dinner|brunch|restaurant|café|cafe|bistro|takeaway)\b/ },
  { type: "local-services", subtype: "salon-spa", schema: /^(hairsalon|beautysalon|dayspa|nailsalon|healthandbeautybusiness)$/, words: /\b(salon|spa|facials?|haircuts?|barber|massage|nails|esthetician|beauty)\b/ },
  { type: "local-services", subtype: "law-accounting", schema: /^(legalservice|attorney|accountingservice)$/, words: /\b(attorneys?|law firm|lawyers?|solicitors?|accountants?|cpa|bookkeeping|tax returns?)\b/ },
  { type: "education-edtech", subtype: "institution", schema: /^(collegeoruniversity|school|highschool|middleschool|elementaryschool|preschool)$/, words: /\b(admissions|campus|faculty|undergraduate|tuition|pupils|term dates|open days?)\b/ },
  { type: "education-edtech", subtype: "platform", schema: /^(course|courseinstance|softwareapplication|mobileapplication)$/, words: /\b(online courses?|lessons|learn [a-z]+ (for free|online)|tutor(ing)?|download the app|free trial)\b/ },
];
