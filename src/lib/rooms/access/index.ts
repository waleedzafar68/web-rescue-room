// Access (PLAN step 5): Google's Lighthouse accessibility category from the same PSI call is the
// headline score, shown unmodified. When PSI is unavailable, static checks of the server HTML and
// the accessibility-agents formula give a clearly labelled fallback score. The card always says
// what automation misses. The LLM only ranks and explains, and its "suggested review" notes
// never move the score.

import { load, type CheerioAPI } from "cheerio";
import { z } from "zod";
import type { Confidence, Fact, FactValue, Finding, PageContext, PsiAudit, Room, RoomResult, ScoreLine, Severity, Target } from "@/lib/contracts";
import { isVerbatim } from "@/lib/llm";
import { finalScore, severityRank } from "@/lib/score";
import { promptFacts, rebuttal } from "../speed";
import {
  ACCESS_SYSTEM,
  ADVICE,
  CONFIDENCE_FACTOR,
  CONFORMANCE_NOTE,
  CONTRAST_NOTE,
  COVERAGE_NOTE,
  GENERIC_LINK_TEXT,
  GROUP_TARGETS,
  LH_AUDITS,
  PRINCIPLE,
  SEVERITY_WEIGHT,
  fallbackScore,
  grade,
} from "./rules";

const LH_LABEL = "Google Lighthouse accessibility score";
const FALLBACK_LABEL = "Static accessibility checks of the page HTML (Google's test was unavailable)";
const MAX_LIST = 25;

const snake = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 3)}...` : s);
const round1 = (n: number) => Math.round(n * 10) / 10;
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

type El = Parameters<CheerioAPI>[0];

// The element's opening tag exactly as it appears in the page source.
function tagOf(html: string, el: El): string {
  const loc = (el as { sourceCodeLocation?: { startTag?: { startOffset: number; endOffset: number } } | null }).sourceCodeLocation?.startTag;
  return loc ? clip(html.slice(loc.startOffset, loc.endOffset), 300) : ""; // implied tags have no source
}

function hasNamedAttr($: CheerioAPI, el: El): boolean {
  return ["aria-label", "aria-labelledby", "title"].some((a) => ($(el).attr(a) ?? "").trim());
}

function hasName($: CheerioAPI, el: El): boolean {
  const $el = $(el);
  return (
    hasNamedAttr($, el) ||
    !!norm($el.text()) ||
    $el.find("img[alt]").toArray().some((i) => !!($(i).attr("alt") ?? "").trim()) ||
    $el.find("[aria-label]").toArray().some((i) => !!($(i).attr("aria-label") ?? "").trim()) ||
    !!norm($el.find("svg title").text())
  );
}

// The plan's static rule list, read from server HTML (no JavaScript ran).
export function htmlFacts(html: string): Fact[] {
  const $ = load(html, { sourceCodeLocationInfo: true });
  // Hidden from assistive tech when the element or any ancestor is aria-hidden (as axe-core treats
  // it), e.g. a newsletter form's honeypot field.
  const visible = (el: El) => $(el).closest('[aria-hidden="true"]').length === 0;
  const facts: Fact[] = [];
  const push = (id: string, value: FactValue, label: string, evidence?: string) =>
    facts.push({ id: `a11y.${id}`, value, source: "html", label, ...(evidence ? { evidence: clip(evidence, 300) } : {}) });

  push("h1_count", $("h1").length, "H1 headings on the page");
  const lang = ($("html").attr("lang") ?? "").trim();
  push("html_lang", lang || null, "Page language declared on the html tag", $("html")[0] ? tagOf(html, $("html")[0]) : undefined);

  const vp = $('meta[name="viewport" i]').first();
  const vpContent = vp.length ? (vp.attr("content") ?? "") : null;
  push("viewport", vpContent, "Viewport meta tag", vp[0] ? tagOf(html, vp[0]) : undefined);
  const maxScale = vpContent ? Number(/maximum-scale\s*=\s*([\d.]+)/i.exec(vpContent)?.[1] ?? "NaN") : NaN;
  push("viewport_blocks_zoom", !!vpContent && (/user-scalable\s*=\s*(no|0)\b/i.test(vpContent) || maxScale < 5), "Viewport stops zooming");

  const imgs = $("img").toArray().filter((el) => visible(el) && !/^(presentation|none)$/i.test($(el).attr("role") ?? ""));
  const noAlt = imgs.filter((el) => $(el).attr("alt") === undefined);
  push("img_count", imgs.length, "Images in the server HTML");
  push("img_missing_alt", noAlt.length, "Images with no alt attribute", noAlt[0] ? tagOf(html, noAlt[0]) : undefined);
  push(
    "img_missing_alt_srcs",
    noAlt.slice(0, MAX_LIST).map((el) => clip($(el).attr("src") ?? $(el).attr("data-src") ?? "(no src)", 120)),
    `Images with no alt attribute (first ${MAX_LIST})`,
  );
  const alts = [...new Set(imgs.map((el) => norm($(el).attr("alt") ?? "")).filter(Boolean))].slice(0, 20).map((a) => clip(a, 120));
  push("alt_text_sample", alts, "Alt texts on the page (first 20)");

  const labelFor = new Set($("label[for]").toArray().map((l) => $(l).attr("for")));
  const fields = $("input, select, textarea")
    .toArray()
    .filter((el) => visible(el) && !/^(hidden|submit|button|reset|image)$/i.test($(el).attr("type") ?? ""));
  const unlabelled = fields.filter((el) => !hasNamedAttr($, el) && !labelFor.has($(el).attr("id")) && !$(el).closest("label").length);
  push("form_field_count", fields.length, "Form fields");
  push("unlabelled_fields", unlabelled.length, "Form fields with no label", unlabelled[0] ? tagOf(html, unlabelled[0]) : undefined);

  push("has_main", $("main, [role=main]").length > 0, "Page has a main landmark");

  const links = $("a[href]").toArray().filter(visible);
  const linkTexts = links.map((el) => norm($(el).text()));
  const generic = [
    ...new Set(
      links
        .filter((el, i) => !hasNamedAttr($, el) && GENERIC_LINK_TEXT.test(linkTexts[i].replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")))
        .map((el) => norm($(el).text())),
    ),
  ];
  push("generic_link_texts", generic.slice(0, 10), "Links whose text does not say where they go");
  push("link_text_sample", [...new Set(linkTexts.filter((t) => t && t.length <= 80))].slice(0, 30), "Link texts on the page (first 30)");

  const controls = [...links, ...$("button, [role=button]").toArray().filter(visible)];
  const nameless = controls.filter((el) => !hasName($, el));
  push("nameless_controls", nameless.length, "Buttons and links with no accessible name", nameless[0] ? tagOf(html, nameless[0]) : undefined);

  const auto = $("video[autoplay], audio[autoplay]").toArray().filter((el) => $(el).attr("controls") === undefined);
  const unmuted = auto.filter((el) => $(el).attr("muted") === undefined);
  push("autoplay_unmuted", unmuted.length, "Media that autoplays with sound and no controls", unmuted[0] ? tagOf(html, unmuted[0]) : undefined);
  push("autoplay_muted", auto.length - unmuted.length, "Muted media that autoplays with no controls");

  const refresh = $("meta[http-equiv]").filter((_, el) => /^refresh$/i.test($(el).attr("http-equiv") ?? "")).first();
  push("meta_refresh", refresh.length ? (refresh.attr("content") ?? "") : null, "Timed page refresh or redirect", refresh[0] ? tagOf(html, refresh[0]) : undefined);

  const posTab = $("[tabindex]").toArray().filter((el) => Number($(el).attr("tabindex")) > 0);
  push("positive_tabindex", posTab.length, "Elements with a positive tabindex", posTab[0] ? tagOf(html, posTab[0]) : undefined);
  const clicky = $("div[onclick], span[onclick]").toArray().filter((el) => !$(el).attr("role") && $(el).attr("tabindex") === undefined);
  push("click_handler_elements", clicky.length, "div or span elements with click handlers and no role", clicky[0] ? tagOf(html, clicky[0]) : undefined);
  return facts;
}

function lhFacts(cat: { score: number | null; auditRefs: { id: string; weight: number; group?: string }[] }, audits: Record<string, PsiAudit>): Fact[] {
  const facts: Fact[] = [{ id: "a11y.lighthouse_score", value: cat.score, source: "psi", label: LH_LABEL }];
  let total = 0;
  let passedWeight = 0;
  let passed = 0;
  for (const ref of cat.auditRefs) {
    const a = audits[ref.id];
    if (!a || a.score === null || /notApplicable|manual|informative|error/.test(a.scoreDisplayMode)) continue;
    total += ref.weight;
    if (a.score >= 1) {
      passed++;
      passedWeight += ref.weight;
      continue;
    }
    const node = a.items?.[0];
    const ev = node ? Object.entries(node).find(([k, v]) => /snippet$/.test(k) && typeof v === "string")?.[1] : undefined;
    facts.push({
      id: `a11y.lh_${snake(ref.id)}`,
      value: { audit: ref.id, group: ref.group ?? null, weight: ref.weight, nodes: a.items?.length ?? 0 },
      source: "psi",
      label: a.title,
      ...(typeof ev === "string" ? { evidence: clip(ev, 300) } : {}),
    });
  }
  facts.push(
    { id: "a11y.lh_checks_passed", value: passed, source: "psi", label: "Lighthouse accessibility checks passed" },
    { id: "a11y.lh_weight", value: { total, passed: passedWeight }, source: "psi", label: "Lighthouse check weights (all, passed)" },
  );
  return facts;
}

interface Fail {
  severity: Severity;
  confidence: Confidence;
  title: string;
  evidence?: string[];
}
interface StaticCheck {
  target: Target;
  check: string;
  factIds: string[];
  inLighthouse: boolean; // Lighthouse runs the same check, so its result wins when PSI worked
  advisory?: boolean; // shown, never scored (the plan's keyboard smells)
  run(F: Record<string, Fact>): Fail | null;
}

const n = (F: Record<string, Fact>, id: string) => (typeof F[id]?.value === "number" ? (F[id].value as number) : 0);
const ev = (F: Record<string, Fact>, id: string) => (F[id]?.evidence ? [clip(F[id].evidence!, 200)] : undefined);
const plural = (k: number, one: string, many: string) => `${k} ${k === 1 ? one : many}`;

export const STATIC_CHECKS: StaticCheck[] = [
  {
    target: "image_alt",
    check: "Every image has an alt attribute",
    factIds: ["a11y.img_missing_alt", "a11y.img_missing_alt_srcs"],
    inLighthouse: true,
    run: (F) => {
      const k = n(F, "a11y.img_missing_alt");
      return k ? { severity: "critical", confidence: "confirmed", title: `${plural(k, "image has", "images have")} no alt text for screen readers`, evidence: ev(F, "a11y.img_missing_alt") } : null;
    },
  },
  {
    target: "form_labels",
    check: "Every form field has a label",
    factIds: ["a11y.unlabelled_fields"],
    inLighthouse: true,
    run: (F) => {
      const k = n(F, "a11y.unlabelled_fields");
      return k ? { severity: "critical", confidence: "likely", title: `${plural(k, "form field has", "form fields have")} no label a screen reader can announce`, evidence: ev(F, "a11y.unlabelled_fields") } : null;
    },
  },
  {
    target: "button_names",
    check: "Buttons and links have a name",
    factIds: ["a11y.nameless_controls"],
    inLighthouse: true,
    run: (F) => {
      const k = n(F, "a11y.nameless_controls");
      return k ? { severity: "high", confidence: "likely", title: `${plural(k, "button or link has", "buttons or links have")} no name a screen reader can announce`, evidence: ev(F, "a11y.nameless_controls") } : null;
    },
  },
  {
    target: "html_lang",
    check: "The page declares its language",
    factIds: ["a11y.html_lang"],
    inLighthouse: true,
    run: (F) => (F["a11y.html_lang"] && !F["a11y.html_lang"].value ? { severity: "high", confidence: "confirmed", title: ADVICE.html_lang!.title } : null),
  },
  {
    target: "viewport",
    check: "The viewport tag is present and allows zoom",
    factIds: ["a11y.viewport", "a11y.viewport_blocks_zoom"],
    inLighthouse: true,
    run: (F) =>
      F["a11y.viewport"] && F["a11y.viewport"].value === null
        ? { severity: "high", confidence: "confirmed", title: "The page has no viewport tag, so phones show it zoomed out" }
        : F["a11y.viewport_blocks_zoom"]?.value === true
          ? { severity: "high", confidence: "confirmed", title: "The page stops visitors zooming in on phones", evidence: ev(F, "a11y.viewport") }
          : null,
  },
  {
    target: "headings",
    check: "Exactly one H1 heading",
    factIds: ["a11y.h1_count"],
    inLighthouse: false,
    run: (F) => {
      if (!F["a11y.h1_count"]) return null;
      const k = n(F, "a11y.h1_count");
      if (k === 0) return { severity: "high", confidence: "confirmed", title: "The page has no H1 main heading" };
      return k > 1 ? { severity: "low", confidence: "confirmed", title: `The page has ${k} H1 headings instead of one` } : null;
    },
  },
  {
    target: "landmarks",
    check: "A main landmark exists",
    factIds: ["a11y.has_main"],
    inLighthouse: true,
    run: (F) => (F["a11y.has_main"]?.value === false ? { severity: "medium", confidence: "confirmed", title: ADVICE.landmarks!.title } : null),
  },
  {
    target: "link_text",
    check: "Link text says where the link goes",
    factIds: ["a11y.generic_link_texts"],
    inLighthouse: false,
    run: (F) => {
      const t = Array.isArray(F["a11y.generic_link_texts"]?.value) ? (F["a11y.generic_link_texts"].value as string[]) : [];
      return t.length ? { severity: "high", confidence: "likely", title: ADVICE.link_text!.title, evidence: t.slice(0, 3).map((x) => clip(x, 200)) } : null;
    },
  },
  {
    target: "media_autoplay",
    check: "No media autoplays without controls",
    factIds: ["a11y.autoplay_unmuted", "a11y.autoplay_muted"],
    inLighthouse: false,
    run: (F) =>
      n(F, "a11y.autoplay_unmuted")
        ? { severity: "high", confidence: "confirmed", title: "Video or audio plays with sound by itself, with no controls", evidence: ev(F, "a11y.autoplay_unmuted") }
        : n(F, "a11y.autoplay_muted")
          ? { severity: "low", confidence: "likely", title: "A muted video plays by itself with no pause control" }
          : null,
  },
  {
    target: "meta_refresh",
    check: "No timed refresh or redirect",
    factIds: ["a11y.meta_refresh"],
    inLighthouse: true,
    run: (F) =>
      F["a11y.meta_refresh"] && F["a11y.meta_refresh"].value !== null
        ? { severity: "high", confidence: "confirmed", title: ADVICE.meta_refresh!.title, evidence: ev(F, "a11y.meta_refresh") }
        : null,
  },
  {
    target: "keyboard_access",
    check: "Keyboard smells: positive tabindex, clickable div or span",
    factIds: ["a11y.positive_tabindex", "a11y.click_handler_elements"],
    inLighthouse: false,
    advisory: true,
    run: (F) =>
      n(F, "a11y.positive_tabindex") || n(F, "a11y.click_handler_elements")
        ? {
            severity: "low",
            confidence: "hypothesis",
            title: "Some controls may not work with a keyboard: worth a manual check",
            evidence: ev(F, "a11y.positive_tabindex") ?? ev(F, "a11y.click_handler_elements"),
          }
        : null,
  },
];

type Draft = Omit<Finding, "id" | "room">;

function draft(target: Target, fail: Fail, factIds: string[], over: Partial<Draft> = {}): Draft {
  const adv = ADVICE[target] ?? ADVICE.aria_usage!;
  return {
    kind: "issue",
    title: fail.title,
    severity: fail.severity,
    status: "measured",
    confidence: fail.confidence,
    factIds,
    target,
    action: "change",
    effort: adv.effort,
    impact: fail.severity === "critical" || fail.severity === "high" ? "high" : adv.impact,
    recommendation: adv.recommendation,
    ...(fail.evidence?.length ? { evidence: fail.evidence } : {}),
    ...(adv.learnMoreUrl ? { learnMoreUrl: adv.learnMoreUrl } : {}),
    ...over,
  };
}

// Code-only findings, score and working. Exported for tests.
export function analyse(facts: Fact[]) {
  const F = Object.fromEntries(facts.map((f) => [f.id, f]));
  const psiOk = F["a11y.psi_status"]?.value === "ok";
  const byTarget = new Map<Target, Draft>();
  const add = (d: Draft) => {
    const prev = byTarget.get(d.target);
    if (!prev) return void byTarget.set(d.target, d);
    prev.factIds = [...new Set([...prev.factIds, ...d.factIds])];
    prev.evidence = [...new Set([...(prev.evidence ?? []), ...(d.evidence ?? [])])].slice(0, 3);
    if (severityRank(d.severity) < severityRank(prev.severity)) prev.severity = d.severity;
  };

  if (psiOk) {
    for (const f of facts) {
      if (!f.id.startsWith("a11y.lh_") || typeof f.value !== "object" || !f.value || Array.isArray(f.value) || !("audit" in f.value)) continue;
      const v = f.value as { audit: string; group: string | null; nodes: number };
      const rule = LH_AUDITS[v.audit] ?? { target: GROUP_TARGETS[v.group ?? ""] ?? "aria_usage", severity: "medium" as Severity };
      const base = ADVICE[rule.target];
      add(
        draft(rule.target, { severity: rule.severity, confidence: "confirmed", title: base?.title ?? clip(f.label ?? v.audit, 90), ...(f.evidence ? { evidence: [clip(f.evidence, 200)] } : {}) }, [f.id]),
      );
    }
  }

  const failed: { check: StaticCheck; fail: Fail }[] = [];
  let passed = 0;
  for (const check of STATIC_CHECKS) {
    if (psiOk && check.inLighthouse) continue;
    if (!check.factIds.some((id) => F[id])) continue; // facts missing: the check did not run
    const fail = check.run(F);
    if (!fail) {
      if (!check.advisory) passed++;
      continue;
    }
    if (!check.advisory) failed.push({ check, fail });
    add(draft(check.target, fail, check.factIds.filter((id) => F[id]), check.advisory ? { kind: "advisory" } : {}));
  }

  if (!psiOk && F["a11y.psi_status"])
    byTarget.set("audit_coverage", {
      kind: "advisory",
      title: "Colour contrast and rendered-page checks did not run: Google's test was unavailable",
      severity: "info",
      status: "not-measured",
      confidence: "confirmed",
      factIds: ["a11y.psi_status"],
      target: "audit_coverage",
      action: "change",
      effort: "hours",
      impact: "low",
      recommendation: "Run the audit again later for Google's full accessibility test; until then only the HTML checks below apply.",
    });

  const findings: Finding[] = [...byTarget.values()]
    .map(({ evidence, ...d }) => ({ ...d, ...(evidence?.length ? { evidence } : {}), id: `access.${d.target}`, room: "access" as const }))
    .sort((a, b) => severityRank(a.severity) - severityRank(b.severity));

  let score: number | null = null;
  let working: RoomResult["working"] = null;
  let gradeLetter: string | undefined;
  if (psiOk) {
    score = typeof F["a11y.lighthouse_score"]?.value === "number" ? (F["a11y.lighthouse_score"].value as number) : null;
    const w = (F["a11y.lh_weight"]?.value ?? {}) as { total?: number; passed?: number };
    if (score !== null && w.total) {
      const lhFails = facts.filter((f) => f.id.startsWith("a11y.lh_") && f.value && typeof f.value === "object" && "audit" in (f.value as object));
      const lines: ScoreLine[] = [
        {
          check: `${n(F, "a11y.lh_checks_passed")} automated checks passed`,
          result: "pass",
          points: round1(((w.passed ?? 0) / w.total) * 100),
          outOf: round1(((w.passed ?? 0) / w.total) * 100),
          factIds: ["a11y.lh_checks_passed", "a11y.lh_weight"],
        },
        ...lhFails.map((f) => ({
          check: f.label ?? f.id,
          result: "fail" as const,
          points: 0,
          outOf: round1((((f.value as { weight: number }).weight ?? 0) / w.total!) * 100),
          factIds: [f.id],
        })),
      ];
      working = { method: "Google's Lighthouse accessibility score, shown unmodified: the weighted share of its automated checks the page passes.", lines };
    }
  } else {
    const r = fallbackScore(
      failed.map((x) => x.fail),
      passed,
    );
    const scored = findings.filter((f) => f.kind === "issue");
    const fin = finalScore(r.raw, scored);
    score = fin.score;
    gradeLetter = grade(score);
    const lines: ScoreLine[] = STATIC_CHECKS.filter((c) => !c.advisory && c.factIds.some((id) => F[id])).map((c) => {
      const hit = failed.find((x) => x.check === c);
      return {
        check: c.check,
        result: hit ? "fail" : "pass",
        points: hit ? -round1((SEVERITY_WEIGHT[hit.fail.severity] * CONFIDENCE_FACTOR[hit.fail.confidence] * 20) / r.checks) : 0,
        factIds: c.factIds.filter((id) => F[id]),
      };
    });
    if (F["a11y.psi_status"]) lines.push({ check: "Text colour contrast (needs a real browser)", result: "not-measured", points: 0, factIds: ["a11y.psi_status"] });
    working = {
      method: `Fallback from static HTML checks: 100 minus 20 x (severity weight x confidence, summed) / ${r.checks} checks (at least 10); critical 10, high 5, medium 2, low 1.`,
      lines,
      ...(fin.cap ? { cap: fin.cap } : {}),
    };
  }

  const issues = findings.filter((f) => f.kind === "issue");
  const count = (s: Severity) => issues.filter((f) => f.severity === s).length;
  const pour = ["Perceivable", "Operable", "Understandable", "Robust"].map((p) => `${p} ${issues.filter((f) => PRINCIPLE[f.target] === p).length}`);
  const notes = [
    `Found: ${count("critical")} critical, ${count("high")} high, ${count("medium")} medium, ${count("low")} low. By principle: ${pour.join(", ")}.`,
    COVERAGE_NOTE,
    psiOk ? CONTRAST_NOTE : "Google's test was unavailable, so this fallback reads the page HTML only, before any script runs, and cannot check colour contrast.",
    CONFORMANCE_NOTE,
  ];
  const psiDetail = F["a11y.psi_status"]?.evidence ?? "Google's accessibility test was unavailable.";
  return { findings, score, working, grade: gradeLetter, notes, psiOk, psiDetail };
}

const AnswerSchema = z.object({
  top: z.array(z.object({ findingId: z.string(), why: z.string().min(1).max(400) })).max(3),
  review: z
    .array(z.object({ target: z.enum(["image_alt", "link_text"]), quote: z.string().min(1).max(200), note: z.string().min(1).max(300) }))
    .max(3)
    .default([]),
});

export const room: Room = {
  id: "access",

  async collect(ctx: PageContext) {
    const facts = htmlFacts(ctx.html);
    const psi = await ctx.psi;
    const cat = psi.ok ? psi.categories.accessibility : undefined;
    facts.push({
      id: "a11y.psi_status",
      value: psi.ok ? (cat ? "ok" : "error") : psi.reason,
      source: "psi",
      label: "Google accessibility test status",
      ...(psi.ok ? (cat ? {} : { evidence: "Google's result had no accessibility category." }) : { evidence: psi.detail }),
    });
    if (psi.ok && cat) facts.push(...lhFacts(cat, psi.audits));
    return facts;
  },

  async interpret({ facts }, llm) {
    const a = analyse(facts);
    let findings = a.findings;
    let usedLlm = false;
    let llmFailure: string | null = null;
    const issues = findings.filter((f) => f.kind === "issue" && f.status === "measured");
    const F = Object.fromEntries(facts.map((f) => [f.id, f]));
    const list = (id: string) => (Array.isArray(F[id]?.value) ? (F[id].value as string[]) : []);
    const alts = list("a11y.alt_text_sample");
    const linkTexts = list("a11y.link_text_sample");
    if (llm && (issues.length || alts.length || linkTexts.length)) {
      const r = await llm.json({
        system: ACCESS_SYSTEM,
        task: `1. Pick up to three of these findings that block the most visitors, most serious first, and say in one plain sentence why each matters: ${issues.map((f) => `${f.id}: ${f.title}`).join("; ") || "(none)"}
2. Optionally flag up to three alt texts or link texts from the page evidence that look unhelpful (a file name, "image", "click here"). Quote each exactly.
Answer with {"top":[{"findingId":"access.image_alt","why":"..."}],"review":[{"target":"image_alt","quote":"...","note":"..."}]}. Example: {"top":[{"findingId":"access.form_labels","why":"Screen-reader users cannot tell what to type into the booking form."}],"review":[{"target":"image_alt","quote":"IMG_0042.jpg","note":"A file name tells a screen-reader user nothing about the photo."}]}`,
        facts: promptFacts(facts),
        evidence: `Image alt texts:\n${alts.map((t) => `- ${t}`).join("\n") || "(none)"}\n\nLink texts:\n${linkTexts.map((t) => `- ${t}`).join("\n") || "(none)"}`,
        schema: AnswerSchema,
        maxTokens: 700,
      });
      if (r.ok) {
        const ids = new Set(issues.map((f) => f.id));
        const top = r.data.top.filter((t) => ids.has(t.findingId)).slice(0, 3);
        const why = new Map(top.map((t) => [t.findingId, t.why.trim()]));
        const order = top.map((t) => t.findingId);
        findings = findings
          .map((f) => (why.has(f.id) ? { ...f, recommendation: `${f.recommendation} Why it matters: ${clip(why.get(f.id)!, 240)}` } : f))
          .sort((x, y) => {
            const ix = order.indexOf(x.id);
            const iy = order.indexOf(y.id);
            return (ix < 0 ? 9 : ix) - (iy < 0 ? 9 : iy);
          });
        // Suggested review: quoted, labelled, advisory, never scored. Invented quotes are dropped.
        // Checked per item, so a quote cannot stitch two alt or link texts together.
        const reviews = r.data.review.filter((v) => (v.target === "image_alt" ? alts : linkTexts).some((t) => isVerbatim(v.quote, t))).slice(0, 3);
        for (const v of reviews)
          findings.push({
            id: `access.review_${v.target}`,
            room: "access",
            kind: "advisory",
            title: clip(`Suggested review: "${clip(v.quote, 50)}" may not help screen-reader users`, 90),
            severity: "low",
            status: "measured",
            confidence: "hypothesis",
            factIds: [v.target === "image_alt" ? "a11y.alt_text_sample" : "a11y.link_text_sample"],
            target: v.target,
            action: "change",
            effort: "hours",
            impact: "low",
            recommendation: clip(v.note.trim(), 300),
            evidence: [clip(v.quote, 200)],
          });
        usedLlm = top.length > 0 || reviews.length > 0;
      } else llmFailure = r.detail;
    }
    return {
      room: "access",
      score: a.score,
      outOf: 100,
      ...(a.grade ? { grade: a.grade } : {}),
      scoreLabel: a.psiOk ? LH_LABEL : FALLBACK_LABEL,
      working: a.working,
      findings,
      notes: a.notes,
      ...(!a.psiOk
        ? { degraded: { reason: "psi_unavailable" as const, detail: a.psiDetail } }
        : llmFailure
          ? { degraded: { reason: "llm_unavailable" as const, detail: llmFailure } }
          : {}),
      usedLlm,
    };
  },

  async rebut(input, llm) {
    return rebuttal("access", ACCESS_SYSTEM, input, llm);
  },
};

