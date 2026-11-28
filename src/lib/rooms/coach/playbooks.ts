// The ten category playbooks (PLAN step 10, "The static data shape"): versioned JSON built offline
// from docs/exemplars/*.md (this project's own research, verified 2026-11-16), validated by the
// zod schema below in playbooks.test.ts. The app never fetches an exemplar site at runtime.

import { z } from "zod";
import { ACTIONS, EFFORTS, SITE_TYPES, TARGET_IDS, type SiteType, type Target } from "@/lib/contracts";
import ecommerce from "@/data/playbooks/ecommerce-retail.json";
import education from "@/data/playbooks/education-edtech.json";
import enterprise from "@/data/playbooks/enterprise-corporate.json";
import government from "@/data/playbooks/government-public-sector.json";
import local from "@/data/playbooks/local-services.json";
import marketplace from "@/data/playbooks/marketplace-travel-hospitality.json";
import nonprofit from "@/data/playbooks/nonprofit-charity.json";
import portfolio from "@/data/playbooks/portfolio-agency.json";
import publisher from "@/data/playbooks/publisher-media-blog.json";
import saas from "@/data/playbooks/saas-software.json";

export const SHARED_CHECKS = [
  "headline_words", // H1 word count in [min, max]
  "headline_not_generic", // H1 exists, is not the brand alone, a greeting or "Home"
  "subline", // a sentence of [min, max] words in the first text blocks after the H1
  "cta_label", // first button or link after the H1 names an action
  "hero_number", // number tokens in the first screen
  "stat_count", // stat tokens on the page
  "nav", // top-level menu size and plain labels
  "freshness", // a date (or copyright year) within N days
  "testimonials_named", // every testimonial carries a name
  "you_over_we", // you/your outnumber we/our/us
  "sentence_length", // mean sentence length of paragraph text
  "contact_route", // tel:, mailto: or a contact link
  "hero_media", // a video, picture or product image near the top
  "font_families", // distinct typefaces in use
  "h1_count", // exactly one H1
  "headlines_median", // median words of story headlines
  "byline", // author names on the page
] as const;

const SCOPES = ["hero", "page", "links", "header", "alts", "title"] as const;
export type Scope = (typeof SCOPES)[number];

const zRegex = z.string().refine((p) => {
  try {
    new RegExp(p, "i");
    return true;
  } catch {
    return false;
  }
}, "invalid regular expression");
const zCondition = z.union([
  z.enum(["nav_empty", "footer_empty"]),
  z.object({ absent: z.object({ scope: z.array(z.enum(SCOPES)).min(1), pattern: zRegex }) }).strict(),
  z.object({ present: z.object({ scope: z.array(z.enum(SCOPES)).min(1), pattern: zRegex }) }).strict(),
]);
const zDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const CheckSchema = z
  .object({
    id: z.string().regex(/^[a-z]+\.[a-z0-9_]+$/),
    title: z.string().min(10).max(90),
    // Exactly one of shared / detect for checks the coach runs; neither for a check another room owns.
    shared: z.object({ id: z.enum(SHARED_CHECKS), params: z.record(z.string(), z.union([z.number(), z.string(), z.boolean()])).default({}) }).strict().nullable(),
    detect: z
      .object({
        kind: z.literal("regex"),
        scope: z.array(z.enum(SCOPES)).min(1),
        pattern: zRegex.optional(),
        all: z.array(zRegex).min(2).optional(), // every pattern must match
        flags: z.enum(["i", ""]).default("i"),
        min: z.number().int().min(1).default(1),
      })
      .strict()
      .refine((d) => Boolean(d.pattern) !== Boolean(d.all), "detect needs pattern or all")
      .nullable(),
    applies_to: z.union([z.literal("all"), z.literal("multi-vendor"), z.array(z.string()).min(1)]),
    exemplar_pass: z.array(z.string()).min(1),
    level: z.enum(["pattern", "differentiator", "best-practice"]),
    owner: z.enum(["coach", "searchability", "access", "content", "text-slop", "design-slop", "speed", "shield"]),
    kind: z.enum(["issue", "needs-input"]).default("issue"),
    target: z.enum(TARGET_IDS as [Target, ...Target[]]),
    action: z.enum(ACTIONS),
    effort: z.enum(EFFORTS),
    unknown_when: z.array(zCondition).default([]),
    template: z.string().min(20),
    quote_ids: z.array(z.string()).max(4).default([]),
  })
  .strict();

const QuoteSchema = z
  .object({
    id: z.string(),
    exemplar: z.string(),
    url: z.string().url(),
    text: z.string().min(3),
    context: z.string(),
    verified: zDay,
    expires: zDay.nullable(),
  })
  .strict();

export const PlaybookSchema = z
  .object({
    category: z.enum(SITE_TYPES),
    label: z.string(),
    version: z.string().regex(/^\d{4}-\d{2}-\d{2}\.\d+$/),
    fetched: zDay,
    verified: zDay,
    review_by: zDay,
    source: z.string(),
    subtypes: z.array(z.string()),
    exemplars: z.array(z.object({ id: z.string(), name: z.string(), urls: z.array(z.string().url()).min(1), subtype: z.string().optional() }).strict()).length(5),
    checks: z.array(CheckSchema).min(5),
    quotes: z.array(QuoteSchema),
    excluded: z.array(z.string()),
  })
  .strict();

export type Playbook = z.output<typeof PlaybookSchema>;
export type PlaybookCheck = Playbook["checks"][number];
export type Condition = PlaybookCheck["unknown_when"][number];

// Validated strictly in playbooks.test.ts. Parsed here so defaults apply; a file that somehow fails
// is skipped (that category falls back to the generic checks) instead of breaking every room.
const RAW = [saas, ecommerce, marketplace, enterprise, local, publisher, nonprofit, government, education, portfolio];
export const PLAYBOOKS: Partial<Record<SiteType, Playbook>> = Object.fromEntries(
  RAW.flatMap((p) => {
    const r = PlaybookSchema.safeParse(p);
    return r.success ? [[r.data.category, r.data]] : [];
  }),
);
export const RAW_PLAYBOOKS: unknown[] = RAW;

// "other": the shared checks with generic thresholds, no exemplars and no brand quotes (PLAN step
// 10, "How the coach chooses", 1).
const generic = (id: string, title: string, shared: PlaybookCheck["shared"], target: Target, action: PlaybookCheck["action"], template: string, kind: PlaybookCheck["kind"] = "issue"): PlaybookCheck => ({
  id: `generic.${id}`,
  title,
  shared,
  detect: null,
  applies_to: "all",
  exemplar_pass: [],
  level: "pattern",
  owner: "coach",
  kind,
  target,
  action,
  effort: "hours",
  unknown_when: [],
  template,
  quote_ids: [],
});

export const GENERIC_CHECKS: PlaybookCheck[] = [
  generic("headline_words", "Say what you offer in a headline of 3 to 12 words", { id: "headline_words", params: { min: 3, max: 12 } }, "headline", "change", "Your main headline is {n} words. Strong sites say what they offer, and for whom, in 3 to 12 words."),
  generic("headline_not_generic", "Use the headline for what you do, not your name or a greeting", { id: "headline_not_generic", params: {} }, "headline", "change", "Your headline says '{h1}'. Visitors already see your name in the logo. Use the headline to say what you do for them."),
  generic("cta_label", "Name the next step on your main button", { id: "cta_label", params: { max_words: 5 } }, "call_to_action", "change", "Your main button says '{cta}'. Name what happens next, such as 'Book a call' or 'Get a quote'."),
  generic("hero_number", "Put one real number near the top", { id: "hero_number", params: { min: 1 } }, "proof_numbers", "add", "Your first screen has no numbers. Add one fact people can check, such as years in business or customers served: '[number] customers since [year]'.", "needs-input"),
  generic("testimonials_named", "Sign every testimonial with a name", { id: "testimonials_named", params: {} }, "testimonials", "change", "{n} of your testimonials have no name. Add the person's name and role or town, with their permission."),
  generic("contact_route", "Give visitors a direct way to reach you", { id: "contact_route", params: {} }, "contact_details", "add", "There is no phone, email or contact link on this page. Add one to the header or footer."),
  generic("freshness", "Show something dated in the last year", { id: "freshness", params: { days: 365, copyright: true } }, "freshness", "add", "The newest date on this page is {date}. Add a recent update, project or news item so visitors know you are active."),
  generic("nav", "Keep the top menu to about 8 plain labels", { id: "nav", params: { max: 8, max_words: 3 } }, "navigation", "change", "Your top menu has {n} items. Keep about 8 plain labels visitors expect, such as 'Services', 'About' and 'Contact'."),
  generic("font_families", "Use no more than three typefaces", { id: "font_families", params: { max: 3 } }, "typeface", "change", "Your page uses {n} typefaces ({fonts}). One or two look calmer and load faster."),
];
