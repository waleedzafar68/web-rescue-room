// Text extraction and pure detectors for the text slop detector. No network, no LLM.

import { load } from "cheerio";
import type { Seed } from "./lists";

const DROP = "script,style,noscript,template,svg,iframe,object,canvas,[hidden],[aria-hidden='true']";
const BLOCK =
  "address,article,aside,blockquote,dd,div,dl,dt,figcaption,figure,footer,form,h1,h2,h3,h4,h5,h6,header,hr,li,main,nav,ol,p,pre,section,table,td,th,tr,ul,button,label,option";
const WORD_RE = () => new RegExp("[\\p{L}\\p{N}][\\p{L}\\p{N}'-]*", "gu");

// Straight quotes and plain spaces, so phrase lists and the slop-score regexes match curly text.
// Every replacement is one character for one character, so match offsets stay valid.
export function normalise(s: string): string {
  return s.replace(/[‘’‛′]/g, "'").replace(/[“”‟″]/g, '"').replace(/ /g, " ");
}

function toLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((l) => normalise(l).replace(/[ \t\r\f\v]+/g, " ").trim())
    .filter(Boolean);
}

export interface PageText {
  all: string[]; // every visible line, navigation and footer included
  noCode: string[]; // visible lines without code, pre, kbd, samp, textarea
  body: string[]; // main copy: no site header, nav, footer, aside or cookie banner
  meta: string[]; // title, meta description, Open Graph and Twitter text
  alts: string[]; // image alt text
  exact: string[]; // whole texts of the title, H1 to H3 and links
  lang: string | null;
  brand: string; // lower-case site name and domain label, for excluding brand-name hits
}

export function pageText(html: string, pageUrl: string): PageText {
  const $ = load(html);
  const attr = (sel: string, a = "content") => normalise($(sel).first().attr(a)?.trim() ?? "");
  const title = normalise($("title").first().text().replace(/\s+/g, " ").trim());
  const meta = [
    title,
    attr('meta[name="description"]'),
    attr('meta[property="og:title"]'),
    attr('meta[property="og:description"]'),
    attr('meta[name="twitter:description"]'),
  ].filter(Boolean);
  const alts = $("img[alt]")
    .map((_, el) => normalise($(el).attr("alt")?.replace(/\s+/g, " ").trim() ?? ""))
    .get()
    .filter(Boolean);
  const exact = [title, ...$("h1,h2,h3,a").map((_, el) => normalise($(el).text().replace(/\s+/g, " ").trim())).get()].filter(Boolean);
  let host = "";
  try {
    host = new URL(pageUrl).hostname.replace(/^www\./, "").split(".")[0];
  } catch {
    // keep empty
  }
  const brand = [attr('meta[property="og:site_name"]'), attr('meta[name="application-name"]'), title.split(/\s[|–—-]\s/)[0], host]
    .join(" ")
    .toLowerCase();
  const lang = $("html").attr("lang")?.trim().toLowerCase() || null;

  $(DROP).remove();
  $("br").replaceWith("\n");
  $(BLOCK).each((_, el) => {
    $(el).prepend("\n").append("\n");
  });
  const root = $("body"); // parse5 always creates a body
  const all = toLines(root.text());
  $("code,pre,kbd,samp,textarea").remove();
  const noCode = toLines(root.text());
  $("header:has(nav),body > header,nav,footer,aside,[role=navigation],[role=banner],[role=contentinfo],[role=dialog]").remove();
  $("[id],[class]")
    .filter((_, el) => {
      const tag = (el as { tagName?: string }).tagName;
      if (tag === "body" || tag === "html" || tag === "main") return false;
      const names = `${$(el).attr("id") ?? ""} ${$(el).attr("class") ?? ""}`;
      return /cookie|consent|gdpr/i.test(names) && $(el).text().length < 3000;
    })
    .remove();
  const body = toLines(root.text());
  return { all, noCode, body, meta, alts, exact, lang, brand };
}

export function words(text: string): string[] {
  return text.match(WORD_RE()) ?? [];
}

export function sentences(line: string): string[] {
  return (line.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? []).map((s) => s.trim()).filter((s) => words(s).length > 0);
}

// A snippet of at most 200 characters around a match: an exact substring of the line.
export function snippet(line: string, index: number): string {
  if (line.length <= 200) return line;
  const start = Math.max(0, Math.min(index - 80, line.length - 200));
  return line.slice(start, start + 200);
}

export interface Hit {
  label: string;
  phrase: string; // the matched text, verbatim
  quote: string; // the line around it, verbatim, at most 200 characters
}

// Every match of every seed over the lines. A match inside the site's own name is skipped.
export function findSeeds(lines: string[], seeds: Pick<Seed, "label" | "re">[], brand = ""): Hit[] {
  const hits: Hit[] = [];
  for (const seed of seeds) {
    const re = new RegExp(seed.re.source, seed.re.flags.includes("g") ? seed.re.flags : `${seed.re.flags}g`);
    for (const line of lines) {
      for (const m of line.matchAll(re)) {
        if (brand && m[0].length > 2 && brand.includes(m[0].toLowerCase())) continue;
        hits.push({ label: seed.label, phrase: m[0], quote: snippet(line, m.index ?? 0) });
      }
    }
  }
  return hits;
}

export function countBy(hits: Hit[]): { phrase: string; count: number }[] {
  const m = new Map<string, number>();
  for (const h of hits) m.set(h.label, (m.get(h.label) ?? 0) + 1);
  return [...m.entries()].map(([phrase, count]) => ({ phrase, count })).sort((a, b) => b.count - a.count);
}

const EDGE_PUNCT = new RegExp("^[(\"'\\[]+|[^\\p{L}]+$", "gu");
const STOPWORDS = new Set(["the", "and", "of", "to", "a", "in", "is", "you", "for", "we", "our", "your", "with", "that", "on", "are"]);

// English when the html lang says so; when lang is missing, when common English words are frequent.
export function isEnglish(lang: string | null, bodyWords: string[]): boolean {
  if (lang) return lang.startsWith("en");
  if (bodyWords.length < 30) return true;
  const hits = bodyWords.filter((w) => STOPWORDS.has(w.toLowerCase())).length;
  return hits / bodyWords.length >= 0.08;
}

// Proxy for the swap test without the LLM: a paragraph with no digit, price and no capitalised
// word mid-sentence (other than the site's own name) names nothing specific.
export function hasSpecifics(paragraph: string, brand: string): boolean {
  if (/\d|[$£€¥]/.test(paragraph)) return true;
  const tokens = paragraph.split(/\s+/);
  for (let i = 1; i < tokens.length; i++) {
    if (/[.!?:]["')]*$/.test(tokens[i - 1])) continue;
    const t = tokens[i].replace(EDGE_PUNCT, "");
    if (/^[A-Z][a-z]/.test(t) && !/^I(?:'m|'ve|'ll|'d)?$/.test(t) && !brand.includes(t.toLowerCase())) return true;
  }
  return false;
}

// Up to n paragraphs spread evenly across the page, each cut to 400 characters (still a substring).
export function sampleParagraphs(body: string[], n = 6): string[] {
  const seen = new Set<string>();
  const candidates = body.filter((l) => words(l).length >= 15 && !seen.has(l) && seen.add(l));
  const pick = candidates.length <= n ? candidates : Array.from({ length: n }, (_, i) => candidates[Math.floor((i * candidates.length) / n)]);
  return pick.map((p) => p.slice(0, 400));
}

export function coefficientOfVariation(xs: number[]): number | null {
  if (xs.length < 2) return null;
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
  if (mean === 0) return null;
  const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / xs.length);
  return Math.round((sd / mean) * 100) / 100;
}

// MinHash over word 5-shingles. Tokens in `drop` (for example the town name taken from a page's
// own URL) are removed first, so pages that differ only by that name come out near-identical.
const K = 128;
const SEEDS = Array.from({ length: K }, (_, k) => Math.imul(k + 1, 0x9e3779b1) >>> 0);

function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mix(h: number, seed: number): number {
  let x = (h ^ seed) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return (x ^ (x >>> 16)) >>> 0;
}

export function minhash(text: string, drop: Set<string> = new Set(), n = 5): number[] | null {
  const ws = words(text.toLowerCase()).filter((w) => !drop.has(w));
  if (ws.length < n + 20) return null;
  const sig = new Array<number>(K).fill(0xffffffff);
  for (let i = 0; i + n <= ws.length; i++) {
    const h = fnv1a(ws.slice(i, i + n).join(" "));
    for (let k = 0; k < K; k++) {
      const v = mix(h, SEEDS[k]);
      if (v < sig[k]) sig[k] = v;
    }
  }
  return sig;
}

// Estimated Jaccard similarity of two MinHash signatures, 0 to 1.
export function similarity(a: number[], b: number[]): number {
  let same = 0;
  for (let k = 0; k < K; k++) if (a[k] === b[k]) same++;
  return same / K;
}
