import { describe, expect, it } from "vitest";
import { chooseSample } from "./collect";
import { CHATBOT_PHRASES, CITATION_MARKUP, GENERATOR_FILENAME_RE, MARKDOWN_PATTERNS, STOCK_PHRASES } from "./lists";
import { RE_NOT_BUT, RE_NOT_DASH, RE_NOT_JUST_SEP } from "./slopScoreStage1";
import {
  coefficientOfVariation,
  findSeeds,
  hasSpecifics,
  isEnglish,
  minhash,
  normalise,
  pageText,
  sampleParagraphs,
  sentences,
  similarity,
  snippet,
} from "./text";

describe("pageText", () => {
  const html = `<!doctype html><html lang="en"><head><title>Northgate Dental | Leeds</title>
    <meta name="description" content="Family dentist in Leeds"><meta property="og:site_name" content="Northgate Dental"></head>
    <body><header><nav><ul><li><a href="/">Home</a></li><li><a href="/about">About</a></li></ul></nav></header>
    <main><h1>Hello</h1><p>First paragraph.<br>Second line</p><pre>code \`\`\` here</pre><img src="a.jpg" alt="A smiling patient"></main>
    <div class="cookie-banner">We use cookies to improve your visit.</div><footer>Footer text</footer><script>var x = "As an AI language model";</script></body></html>`;
  const t = pageText(html, "https://www.northgate.example/");

  it("splits blocks into separate lines and drops scripts", () => {
    expect(t.all).toContain("Home");
    expect(t.all).toContain("About");
    expect(t.all).toContain("Second line");
    expect(t.all.join(" ")).not.toContain("language model");
  });

  it("keeps code in all, drops it from noCode, and drops chrome from body", () => {
    expect(t.all.some((l) => l.includes("```"))).toBe(true);
    expect(t.noCode.some((l) => l.includes("```"))).toBe(false);
    expect(t.body).not.toContain("Home");
    expect(t.body).not.toContain("Footer text");
    expect(t.body.join(" ")).not.toContain("cookies");
    expect(t.body).toContain("First paragraph.");
  });

  it("collects meta text, alt text, exact texts, language and brand", () => {
    expect(t.meta).toContain("Family dentist in Leeds");
    expect(t.alts).toEqual(["A smiling patient"]);
    expect(t.exact).toContain("Hello");
    expect(t.lang).toBe("en");
    expect(t.brand).toContain("northgate dental");
    expect(t.brand).toContain("northgate");
  });
});

describe("text helpers", () => {
  it("straightens curly quotes one character for one", () => {
    const s = "It’s “great”";
    expect(normalise(s)).toBe(`It's "great"`);
    expect(normalise(s).length).toBe(s.length);
  });

  it("splits sentences", () => {
    expect(sentences("One here. Two there! Three? Four")).toEqual(["One here.", "Two there!", "Three?", "Four"]);
  });

  it("cuts a 200-character snippet that contains the match", () => {
    const line = `${"a ".repeat(150)}TARGET${" b".repeat(150)}`;
    const s = snippet(line, line.indexOf("TARGET"));
    expect(s.length).toBe(200);
    expect(s).toContain("TARGET");
    expect(line.includes(s)).toBe(true);
  });

  it("detects English from lang or from common words", () => {
    expect(isEnglish("en-GB", [])).toBe(true);
    expect(isEnglish("de", "the and of".split(" "))).toBe(false);
    const en = "we are the best team for your home and we care for you in the city of".split(" ");
    const de = Array.from({ length: 40 }, () => "Zahnarzt");
    expect(isEnglish(null, [...en, ...en, ...en])).toBe(true);
    expect(isEnglish(null, de)).toBe(false);
  });

  it("finds specifics: digits, prices or a capitalised name mid-sentence, not the brand", () => {
    expect(hasSpecifics("We have served patients since 2009 and care deeply.", "")).toBe(true);
    expect(hasSpecifics("Our team works closely with Leeds families every week.", "")).toBe(true);
    expect(hasSpecifics("We are committed to providing exceptional care. Every patient feels valued.", "")).toBe(false);
    expect(hasSpecifics("At Northgate we are committed to exceptional care for every patient.", "northgate dental")).toBe(false);
  });

  it("samples paragraphs evenly, skips short and duplicate lines, and cuts to 400 characters", () => {
    const long = (i: number) => `Paragraph ${i} ${"word ".repeat(100)}`;
    const body = ["Short line", ...Array.from({ length: 12 }, (_, i) => long(i)), long(0)];
    const s = sampleParagraphs(body, 6);
    expect(s).toHaveLength(6);
    expect(s[0].startsWith("Paragraph 0")).toBe(true);
    expect(s[1].startsWith("Paragraph 2")).toBe(true);
    expect(s.every((p) => p.length <= 400)).toBe(true);
  });

  it("computes the coefficient of variation", () => {
    expect(coefficientOfVariation([10, 10, 10])).toBe(0);
    expect(coefficientOfVariation([5])).toBeNull();
    expect(coefficientOfVariation([5, 15])).toBe(0.5);
  });
});

describe("findSeeds", () => {
  it("matches chatbot phrases and quotes the whole line", () => {
    const hits = findSeeds(["Certainly! Here is a warm, professional bio for your About page."], CHATBOT_PHRASES);
    expect(hits[0]).toMatchObject({ label: "Certainly! Here is", quote: "Certainly! Here is a warm, professional bio for your About page." });
  });

  it("matches oaicite and turn0search citation markup", () => {
    expect(findSeeds(["Open daily :contentReference[oaicite:1]{index=1} for you"], CITATION_MARKUP)).toHaveLength(1);
    expect(findSeeds(["Prices start at £40 citeturn0search3"], CITATION_MARKUP)).toHaveLength(1);
    expect(findSeeds(["We cite our sources"], CITATION_MARKUP)).toHaveLength(0);
  });

  it("counts every stock phrase and skips the site's own name", () => {
    const hits = findSeeds(["Seamless booking and seamless billing. Look no further!"], STOCK_PHRASES);
    expect(hits.map((h) => h.label)).toEqual(["look no further", "seamless", "seamless"]);
    expect(findSeeds(["Order from Seamless tonight"], STOCK_PHRASES, "seamless food delivery")).toHaveLength(0);
  });

  it("matches Markdown leftovers", () => {
    const labels = findSeeds(["**Fast turnaround** on every job", "## Our services", "See [our prices](https://x.example/p)", "---"], MARKDOWN_PATTERNS).map((h) => h.label);
    expect(labels.sort()).toEqual(["## heading marks", "**bold** asterisks", "--- rule", "[text](url) link"].sort());
    expect(findSeeds(["Call 0113 496 0000 - we answer", "A **single asterisk* pair"], MARKDOWN_PATTERNS)).toHaveLength(0);
  });

  it("matches generator-style filenames but not ordinary ones", () => {
    expect(GENERATOR_FILENAME_RE.test("/uploads/ChatGPT_Image_Jun_5,_2026,_02_12_21_PM.png")).toBe(true);
    expect(GENERATOR_FILENAME_RE.test("/img/Gemini_Generated_Image_abc123.jpg")).toBe(true);
    expect(GENERATOR_FILENAME_RE.test("/img/DALL-E 2024-01-01.png")).toBe(true);
    expect(GENERATOR_FILENAME_RE.test("/img/team-photo-2026.jpg")).toBe(false);
  });
});

describe("slop-score stage-1 regexes", () => {
  const count = (re: RegExp, s: string) => [...s.matchAll(re)].length;
  it("match the contrast constructions they are named for", () => {
    expect(count(RE_NOT_BUT, "It is not about price, but about trust.")).toBe(1);
    expect(count(RE_NOT_DASH, "We're not just a dentist — it is a family practice.")).toBe(1);
    expect(count(RE_NOT_JUST_SEP, "It's not just a haircut. It's a ritual.")).toBe(1);
    expect(count(RE_NOT_BUT, "We open at 9 and close at 5.")).toBe(0);
  });
});

describe("minhash", () => {
  const template = (town: string) =>
    `Looking for a trusted plumber in ${town}? Our ${town} engineers fix boilers, leaks and blocked drains across the whole area every day of the week. ` +
    `We arrive on time, explain the work before we start, and leave your home clean. Call our ${town} team for a free quote today and get same-day help with any job, large or small.`;

  it("rates pages that differ only by the dropped town name as near-identical", () => {
    const a = minhash(template("Leeds"), new Set(["leeds"]))!;
    const b = minhash(template("York"), new Set(["york"]))!;
    expect(similarity(a, b)).toBeGreaterThanOrEqual(0.95);
  });

  it("rates unrelated pages as dissimilar and refuses tiny texts", () => {
    const a = minhash(template("Leeds"))!;
    const b = minhash(
      "Our bakery opened in 1998 on the corner of the high street. Every morning we bake sourdough, rye and seeded loaves, and on Saturdays we make croissants by hand for the market stall outside the church hall.",
    )!;
    expect(similarity(a, b)).toBeLessThan(0.2);
    expect(minhash("too short to compare")).toBeNull();
  });
});

describe("chooseSample", () => {
  it("prefers a group of location pages over a larger blog group", () => {
    const urls = [
      ...Array.from({ length: 8 }, (_, i) => `https://plumb.example/blog/post-${i}`),
      "https://plumb.example/areas/leeds",
      "https://plumb.example/areas/york",
      "https://plumb.example/areas/hull",
      "https://plumb.example/contact",
    ];
    expect(chooseSample(urls)).toEqual(["https://plumb.example/areas/leeds", "https://plumb.example/areas/york", "https://plumb.example/areas/hull"]);
  });

  it("falls back to the first pages when no group has two members", () => {
    expect(chooseSample(["https://a.example/x/one", "https://a.example/y/two"], 5)).toEqual(["https://a.example/x/one", "https://a.example/y/two"]);
  });
});
