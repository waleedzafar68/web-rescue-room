// Access rule tables (PLAN step 5 and its lift table).

import type { Confidence, Effort, Impact, Severity, Target } from "@/lib/contracts";

// Severity by issue, adapted from addyosmani/web-quality-skills skills/accessibility/SKILL.md, MIT:
// critical for missing form labels, missing alt text and insufficient contrast; serious (high)
// for missing page language, heading structure, non-descriptive link text, auto-playing media and
// skip links; moderate (medium) for ARIA and landmark regions.
// Lighthouse accessibility audit id -> target and severity. Unlisted audits fall back by
// Lighthouse group (GROUP_TARGETS).
export const LH_AUDITS: Record<string, { target: Target; severity: Severity }> = {
  "color-contrast": { target: "colour_contrast", severity: "critical" },
  "link-in-text-block": { target: "colour_contrast", severity: "medium" },
  "image-alt": { target: "image_alt", severity: "critical" },
  "input-image-alt": { target: "image_alt", severity: "critical" },
  "role-img-alt": { target: "image_alt", severity: "critical" },
  "object-alt": { target: "image_alt", severity: "high" },
  "svg-img-alt": { target: "image_alt", severity: "high" },
  "image-redundant-alt": { target: "image_alt", severity: "low" },
  label: { target: "form_labels", severity: "critical" },
  "select-name": { target: "form_labels", severity: "critical" },
  "form-field-multiple-labels": { target: "form_labels", severity: "medium" },
  "label-content-name-mismatch": { target: "form_labels", severity: "medium" },
  "button-name": { target: "button_names", severity: "high" },
  "link-name": { target: "button_names", severity: "high" },
  "input-button-name": { target: "button_names", severity: "high" },
  "frame-title": { target: "button_names", severity: "medium" },
  "html-has-lang": { target: "html_lang", severity: "high" },
  "html-lang-valid": { target: "html_lang", severity: "high" },
  "html-xml-lang-mismatch": { target: "html_lang", severity: "medium" },
  "valid-lang": { target: "html_lang", severity: "medium" },
  "heading-order": { target: "headings", severity: "high" },
  "empty-heading": { target: "headings", severity: "medium" },
  bypass: { target: "landmarks", severity: "high" },
  "skip-link": { target: "landmarks", severity: "high" },
  "landmark-one-main": { target: "landmarks", severity: "medium" },
  "meta-viewport": { target: "viewport", severity: "high" },
  "meta-refresh": { target: "meta_refresh", severity: "high" },
  tabindex: { target: "keyboard_access", severity: "medium" },
  accesskeys: { target: "keyboard_access", severity: "low" },
  "target-size": { target: "keyboard_access", severity: "medium" },
  "video-caption": { target: "media_autoplay", severity: "high" },
  "identical-links-same-purpose": { target: "link_text", severity: "low" },
};

// shortcut: group fallback for audits not listed above; list an audit explicitly if its
// group's target reads wrong on the card.
export const GROUP_TARGETS: Record<string, Target> = {
  "a11y-color-contrast": "colour_contrast",
  "a11y-names-labels": "button_names",
  "a11y-navigation": "keyboard_access",
  "a11y-aria": "aria_usage",
  "a11y-language": "html_lang",
  "a11y-audio-video": "media_autoplay",
  "a11y-tables-lists": "aria_usage",
  "a11y-best-practices": "aria_usage",
};

export interface TargetAdvice {
  title: string;
  recommendation: string;
  effort: Effort;
  impact: Impact;
  learnMoreUrl?: string;
}

export const ADVICE: Partial<Record<Target, TargetAdvice>> = {
  colour_contrast: {
    title: "Some text is too faint to read against its background",
    recommendation:
      "Darken the low-contrast text to at least 4.5:1, enlarge it so the 3:1 rule applies, or fix only the muted grey; changing the brand colour itself is your call.",
    effort: "hours",
    impact: "high",
    learnMoreUrl: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
  },
  image_alt: {
    title: "Images have no text description for screen readers",
    recommendation: "Add an alt attribute to every image: a short description, or alt=\"\" for purely decorative ones.",
    effort: "hours",
    impact: "high",
    learnMoreUrl: "https://www.w3.org/WAI/tutorials/images/",
  },
  form_labels: {
    title: "Form fields have no label a screen reader can announce",
    recommendation: "Give every form field a visible <label for> (or an aria-label); placeholder text is not a label.",
    effort: "hours",
    impact: "high",
    learnMoreUrl: "https://www.w3.org/WAI/tutorials/forms/labels/",
  },
  button_names: {
    title: "Buttons or links have no name a screen reader can announce",
    recommendation: "Give icon-only buttons and links an aria-label that says what they do, such as \"Open menu\".",
    effort: "hours",
    impact: "high",
  },
  html_lang: {
    title: "The page does not declare its language",
    recommendation: "Add the page language to the html tag, for example <html lang=\"en\">.",
    effort: "hours",
    impact: "medium",
  },
  headings: {
    title: "The page has no clear main heading",
    recommendation: "Use exactly one H1 for the page's main heading, with H2 and H3 below it in order.",
    effort: "hours",
    impact: "medium",
  },
  landmarks: {
    title: "The page has no main landmark for keyboard and screen-reader users",
    recommendation: "Wrap the main content in a <main> element and add a \"Skip to content\" link at the top.",
    effort: "hours",
    impact: "medium",
  },
  viewport: {
    title: "The page blocks or lacks phone zoom settings",
    recommendation: "Use <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> and do not disable zoom.",
    effort: "hours",
    impact: "high",
  },
  meta_refresh: {
    title: "The page refreshes or redirects itself on a timer",
    recommendation: "Remove the timed meta refresh; use a normal server redirect or let the visitor choose when to move on.",
    effort: "hours",
    impact: "medium",
  },
  keyboard_access: {
    title: "Some controls may be hard to reach with a keyboard",
    recommendation: "Use real buttons and links for anything clickable and remove positive tabindex values so the tab order follows the page.",
    effort: "half-day",
    impact: "medium",
  },
  media_autoplay: {
    title: "Video or audio plays by itself without controls",
    recommendation: "Stop media from autoplaying with sound, and give every video play and pause controls.",
    effort: "hours",
    impact: "medium",
  },
  link_text: {
    title: "Links say \"click here\" or \"read more\" instead of where they go",
    recommendation: "Rewrite generic link text to name the destination, such as \"Read our pricing guide\".",
    effort: "hours",
    impact: "medium",
  },
  aria_usage: {
    title: "ARIA attributes on the page are used incorrectly",
    recommendation: "Fix or remove the ARIA attributes Lighthouse lists; native HTML elements need none.",
    effort: "half-day",
    impact: "medium",
  },
};

// WCAG principle per target, for the card's Perceivable / Operable / Understandable / Robust
// grouping (accessibility-review plugin structure, rewritten).
export const PRINCIPLE: Partial<Record<Target, "Perceivable" | "Operable" | "Understandable" | "Robust">> = {
  colour_contrast: "Perceivable",
  accent_colour: "Perceivable",
  image_alt: "Perceivable",
  headings: "Perceivable",
  media_autoplay: "Perceivable",
  viewport: "Perceivable",
  landmarks: "Operable",
  keyboard_access: "Operable",
  link_text: "Operable",
  meta_refresh: "Operable",
  html_lang: "Understandable",
  form_labels: "Understandable",
  button_names: "Robust",
  aria_usage: "Robust",
};

// Fallback score, adapted from Community-Access/accessibility-agents
// skills/kb-web-severity-scoring/SKILL.md, MIT: penalty = sum of severity weight x confidence
// factor; checks = max(findings + passed checks, 10); score = 100 - (penalty / checks) x 20.
// Grades A 90+, B 80+, C 70+, D 60+, F below.
export const SEVERITY_WEIGHT: Record<Severity, number> = { critical: 10, high: 5, medium: 2, low: 1, info: 0 };
export const CONFIDENCE_FACTOR: Record<Confidence, number> = { confirmed: 1, likely: 0.7, hypothesis: 0.4 };

export function fallbackScore(failed: { severity: Severity; confidence: Confidence }[], passed: number): { raw: number; checks: number; penalty: number } {
  const penalty = failed.reduce((n, f) => n + SEVERITY_WEIGHT[f.severity] * CONFIDENCE_FACTOR[f.confidence], 0);
  const checks = Math.max(failed.length + passed, 10);
  // The donor rounds; here the raw value goes to finalScore, which rounds down so 99.5 never
  // shows as a perfect 100.
  return { raw: Math.max(0, 100 - (penalty / checks) * 20), checks, penalty };
}

export function grade(score: number): string {
  return score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";
}

// Generic link text, from Bhanunamikaze/Agentic-SEO-Skill scripts/a11y_seo_checker.py, MIT.
export const GENERIC_LINK_TEXT = /^(click here|here|read more|more|learn more)$/i;

export const COVERAGE_NOTE =
  "Catches the most common machine-detectable failures only. Automated tests found 57% of issues by volume but covered 16 of 50 WCAG 2.1 AA criteria (Deque); no detected errors does not mean a page is accessible (WebAIM).";
// accessibility-agents, MIT.
export const CONFORMANCE_NOTE =
  "A score is not a conformance claim: only a finding-free review against every criterion at the target level supports \"conforms\".";
export const CONTRAST_NOTE =
  "Text over images, gradients or glows is not judged by the contrast check, and animations can distort it, so a clean contrast result is a floor, not proof.";

export const ACCESS_SYSTEM = `You are the Access room. You explain automated accessibility results to a non-technical owner.
Rules: these are machine checks; they catch common failures, not every barrier, and a clean result is not a conformance claim. Severity uses one ladder: critical, high, medium, low. Contrast fixes that touch a brand colour are the owner's call: offer a darker text variant, larger text, or fixing only the muted grey. Never claim a page "conforms" or "is accessible".`;
