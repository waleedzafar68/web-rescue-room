// Design slop detector rule tables (PLAN step 9). Era: late-2026 look. Reviewed 2026-11-28; next
// review 2027-02-28: re-check every marker on live builder sites, because the older Lovable markers
// vanished from deployed bundles between the sloptotal check and 2026-11-16.

// ---------------------------------------------------------------------------------------------
// V1 and V3: builder markers. Hand-written, one citation per row; markers are facts about the
// deployment, never a claim about who wrote the page.
// ---------------------------------------------------------------------------------------------

export type MarkerWhere = "html" | "generator" | "header" | "cookie" | "host";

export interface Marker {
  builder: string;
  ai: boolean; // V1 (AI app builder) or V3 (no-code or template builder)
  strong: boolean;
  legacy?: boolean; // seen in older output only; absent from bundles fetched 2026-11-16
  label: string;
  where: MarkerWhere;
  // html: raw HTML; generator: meta generator content; header: "name: value" lines;
  // cookie: raw Set-Cookie lines; host: final hostname.
  re: RegExp;
  source: string;
}

const SLOPTOTAL = "sloptotal docs/SITE_FINGERPRINTS.md (MIT)";
const LIVE = "live fetch 2026-11-16 (PLAN step 9)";
const WAA = "cited from enthec/webappanalyzer (GPL-3.0), re-derived, not vendored";

// Attribute scans in the html markers are bounded and stop at "<": [^>]* ran quadratically on "<meta <meta ...".
export const MARKERS: Marker[] = [
  // Lovable
  { builder: "Lovable", ai: true, strong: true, label: "Lovable /__l5e/ asset path", where: "html", re: /\/__l5e\/[\w./-]*/, source: LIVE },
  { builder: "Lovable", ai: true, strong: true, label: "/lovable-uploads/ asset path", where: "html", re: /\/lovable-uploads\/[\w./-]*/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: true, label: "Lovable badge element", where: "html", re: /lovable-badge/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: true, label: "Lovable default share image", where: "html", re: /lovable\.dev\/opengraph-image[\w./-]*/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: true, label: "@lovable_dev Twitter card", where: "html", re: /@lovable_dev/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: false, label: "author meta 'lovable'", where: "html", re: /<meta\s[^<>]{0,500}name=["']author["'][^<>]{0,500}content=["']lovable["'][^<>]*>/i, source: `${WAA}; ${LIVE} (2 of 3 sites)` },
  { builder: "Lovable", ai: true, strong: false, label: "/~flock.js script", where: "html", re: /\/~flock\.js/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: true, label: "lovable.app hosting", where: "host", re: /(^|\.)lovable\.app$/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: true, legacy: true, label: "gptengineer.js script (legacy)", where: "html", re: /cdn\.gpteng\.co\/gptengineer\.js/, source: SLOPTOTAL },
  { builder: "Lovable", ai: true, strong: false, legacy: true, label: "data-lov-id attributes (legacy)", where: "html", re: /data-lov-id=/, source: "PLAN step 9 (legacy marker)" },
  // v0: no v0 marker was observed in deployed output, so these are unverified.
  { builder: "v0", ai: true, strong: true, label: "v0 generator meta", where: "generator", re: /^v0\.(app|dev)$/i, source: SLOPTOTAL },
  // Bolt (not Bolt CMS or Bolt Payments, which Wappalyzer also calls "Bolt")
  { builder: "Bolt", ai: true, strong: true, label: "x-powered-by: Bolt.new header", where: "header", re: /^x-powered-by: .*bolt\.new/i, source: `${SLOPTOTAL}; ${LIVE}` },
  { builder: "Bolt", ai: true, strong: true, label: "Bolt badge script", where: "html", re: /bolt\.new\/(badge|deployed-preview-script)\.js/, source: SLOPTOTAL },
  { builder: "Bolt", ai: true, strong: true, label: "bolt.host hosting", where: "host", re: /(^|\.)bolt\.host$/, source: SLOPTOTAL },
  // Base44
  { builder: "Base44", ai: true, strong: true, label: "Base44 badge script", where: "html", re: /data-platform-url=["']https:\/\/app\.base44\.com/, source: SLOPTOTAL },
  { builder: "Base44", ai: true, strong: true, label: "base44-analytics meta", where: "html", re: /base44-analytics/, source: LIVE },
  { builder: "Base44", ai: true, strong: true, label: "Base44 image host", where: "html", re: /base44\.com\/images\/public\/[\w./-]*/, source: SLOPTOTAL },
  { builder: "Base44", ai: true, strong: true, label: "base44_access_token", where: "html", re: /base44_access_token/, source: SLOPTOTAL },
  { builder: "Base44", ai: true, strong: false, label: "apple-mobile-web-app-title 'base44'", where: "html", re: /<meta\s[^<>]{0,500}apple-mobile-web-app-title["'][^<>]{0,500}content=["']base44["'][^<>]*>/i, source: WAA },
  { builder: "Base44", ai: true, strong: true, label: "base44.app hosting", where: "host", re: /(^|\.)base44\.app$/, source: SLOPTOTAL },
  // Replit (its header markers were not recorded, so only HTML markers are checked)
  { builder: "Replit", ai: true, strong: true, label: "Replit dev banner script", where: "html", re: /replit-dev-banner\.js/, source: SLOPTOTAL },
  { builder: "Replit", ai: true, strong: true, label: "Replit badge", where: "html", re: /replit-badge/, source: SLOPTOTAL },
  // Same
  { builder: "Same", ai: true, strong: true, label: "same-assets.com asset host", where: "html", re: /same-assets\.com/, source: SLOPTOTAL },
  // Anything (weak markers only)
  { builder: "Anything", ai: true, strong: false, label: "created.app hosting", where: "host", re: /(^|\.)created\.app$/, source: SLOPTOTAL },
  { builder: "Anything", ai: true, strong: false, label: "create.xyz reference", where: "html", re: /create\.xyz/, source: SLOPTOTAL },
  // Emergent
  { builder: "Emergent", ai: true, strong: true, label: "Emergent visitor cookies", where: "cookie", re: /^__emg_(vid|sid)=/, source: SLOPTOTAL },
  { builder: "Emergent", ai: true, strong: true, label: "Emergent script host", where: "html", re: /assets\.emergent\.sh\/[\w./-]*/, source: SLOPTOTAL },
  { builder: "Emergent", ai: true, strong: true, label: "Emergent hosting", where: "host", re: /(^|\.)(emergent\.host|preview\.emergentagent\.com)$/, source: SLOPTOTAL },
  // Hostinger Horizons
  { builder: "Hostinger Horizons", ai: true, strong: true, label: "Hostinger Horizons generator meta", where: "generator", re: /hostinger horizons/i, source: WAA },
  { builder: "Hostinger Horizons", ai: true, strong: true, label: "x-powered-by: Hostinger Horizons", where: "header", re: /^x-powered-by: .*hostinger horizons/i, source: WAA },

  // V3: no-code and template builders. Markers from webappanalyzer were not confirmed live.
  { builder: "Framer", ai: false, strong: true, label: "framerusercontent.com assets", where: "html", re: /framerusercontent\.com/, source: WAA },
  { builder: "Framer", ai: false, strong: true, label: "Framer generator meta", where: "generator", re: /^framer/i, source: WAA },
  { builder: "Webflow", ai: false, strong: true, label: "Webflow generator meta", where: "generator", re: /^webflow/i, source: WAA },
  { builder: "Webflow", ai: false, strong: true, label: "data-wf-site attribute", where: "html", re: /data-wf-site=/, source: WAA },
  { builder: "Wix", ai: false, strong: true, label: "Wix generator meta", where: "generator", re: /wix\.com website builder/i, source: WAA },
  { builder: "Wix", ai: false, strong: true, label: "static.parastorage.com assets", where: "html", re: /static\.parastorage\.com/, source: WAA },
  { builder: "Wix", ai: false, strong: true, label: "x-wix-request-id header", where: "header", re: /^x-wix-request-id:/, source: WAA },
  { builder: "Squarespace", ai: false, strong: true, label: "server: Squarespace header", where: "header", re: /^server: squarespace/i, source: WAA },
  { builder: "Squarespace", ai: false, strong: true, label: "Squarespace context script", where: "html", re: /SQUARESPACE_CONTEXT/, source: WAA },
  { builder: "Carrd", ai: false, strong: true, label: "carrd.co hosting", where: "host", re: /(^|\.)carrd\.co$/, source: WAA },
  { builder: "Webstudio", ai: false, strong: true, label: "Webstudio publish attribute", where: "html", re: /data-ws-last-published/, source: WAA },
  { builder: "Durable", ai: false, strong: true, label: "cdn.durable.co script", where: "html", re: /cdn\.durable\.co/, source: WAA },
  { builder: "Dorik", ai: false, strong: true, label: "cdn.dorik.com assets", where: "html", re: /cdn\.dorik\.com/, source: WAA },
  { builder: "Duda", ai: false, strong: true, label: "Duda CDN", where: "html", re: /dd-cdn\.multiscreensite\.com/, source: WAA },
  { builder: "Tilda", ai: false, strong: true, label: "tildacdn assets", where: "html", re: /tildacdn\./, source: WAA },
  { builder: "Weebly", ai: false, strong: true, label: "editmysite.com assets", where: "html", re: /editmysite\.com/, source: WAA },
  { builder: "Jimdo", ai: false, strong: true, label: "x-jimdo-wid header", where: "header", re: /^x-jimdo-wid:/, source: WAA },
  { builder: "Hostinger Website Builder", ai: false, strong: true, label: "zyrosite.com assets", where: "html", re: /userapp\.zyrosite\.com/, source: WAA },
  { builder: "Elementor", ai: false, strong: true, label: "Elementor plugin assets", where: "html", re: /\/wp-content\/plugins\/elementor\//, source: WAA },
  { builder: "Elementor", ai: false, strong: true, label: "Elementor generator meta", where: "generator", re: /^elementor/i, source: WAA },
  { builder: "Shopify", ai: false, strong: true, label: "cdn.shopify.com assets", where: "html", re: /cdn\.shopify\.com\/s\//, source: "hand-written" },
];

// ---------------------------------------------------------------------------------------------
// V2: builder and starter-template defaults left in production. Hand-written from the builders'
// and starter templates' public defaults; Lovable rows from sloptotal (MIT) and the live sample.
// ---------------------------------------------------------------------------------------------

export const DEFAULT_TITLES: { re: RegExp; label: string }[] = [
  { re: /^lovable (app|generated project)$/i, label: "Lovable's default title" },
  { re: /^v0 app$/i, label: "v0's default title" },
  { re: /^vite \+ react( \+ ts)?$/i, label: "the Vite starter's default title" },
  { re: /^react app$/i, label: "the Create React App default title" },
  { re: /^create next app$/i, label: "the Next.js starter's default title" },
  { re: /^home landing page$/i, label: "a builder's default page name" },
];
export const DEFAULT_DESCRIPTIONS: { re: RegExp; label: string }[] = [
  { re: /^lovable generated project$/i, label: "Lovable's default description" },
  { re: /^generated by create next app$/i, label: "the Next.js starter's default description" },
  { re: /^created with v0$/i, label: "v0's default description" },
  { re: /^web site created using create-react-app$/i, label: "the Create React App default description" },
];
export const BADGE_RE = /lovable-badge|bolt\.new\/badge\.js|data-platform-url=["']https:\/\/app\.base44\.com|replit-badge|__framer-badge/;
// Includes Lovable's auto-generated preview screenshot (id-preview-...lovable.app-<n>.png, seen live 2026-11-28).
export const BUILDER_SHARE_IMAGE_RE = /(lovable\.dev|bolt\.new|v0\.dev|v0\.app|replit\.com)\/|id-preview-[\w-]+\.lovable\.app/i;
// Not the builders' media hosts: owners upload their own logos there (media.base44.com).
export const DEFAULT_FAVICON_RE = /\/vite\.svg$|\/\/(lovable\.dev|bolt\.new)\//i;

// ---------------------------------------------------------------------------------------------
// V4 and V5: typefaces. Overused list from Impeccable's overused-font rule (Apache-2.0,
// reimplemented from its description). The free-font list is hand-written: a face from it, or from
// Google Fonts, is not a brand signal.
// ---------------------------------------------------------------------------------------------

export const OVERUSED_FONTS = ["inter", "inter variable", "intervariable", "roboto", "geist", "geist sans", "plus jakarta sans", "space grotesk", "fraunces"];

export const GENERIC_FONTS = new Set(
  [
    "system-ui", "-apple-system", "blinkmacsystemfont", "segoe ui", "helvetica", "helvetica neue", "arial", "sans-serif", "serif",
    "monospace", "cursive", "fantasy", "ui-sans-serif", "ui-serif", "ui-monospace", "ui-rounded", "apple color emoji",
    "segoe ui emoji", "segoe ui symbol", "noto color emoji", "times new roman", "times", "georgia", "courier new", "courier",
    "menlo", "monaco", "consolas", "liberation mono", "sfmono-regular", "sf mono", "inherit", "initial", "unset", "revert",
    "emoji", "math", "verdana", "tahoma", "trebuchet ms", "oxygen", "ubuntu", "cantarell", "fira sans", "droid sans",
    "open sans", "noto sans", "arial black", "impact", "garamond", "palatino", "lucida grande", "lucida console",
  ],
);

// Popular free faces (mostly Google Fonts): choosing one is fine, but it is not a brand signal.
export const FREE_FONTS = new Set([
  ...OVERUSED_FONTS,
  "open sans", "lato", "montserrat", "poppins", "nunito", "nunito sans", "raleway", "work sans", "dm sans", "dm serif display",
  "manrope", "outfit", "sora", "urbanist", "figtree", "lexend", "rubik", "karla", "mulish", "source sans pro", "source sans 3",
  "ibm plex sans", "ibm plex mono", "ibm plex serif", "jetbrains mono", "fira code", "playfair display", "merriweather",
  "lora", "pt sans", "pt serif", "noto serif", "oswald", "barlow", "quicksand", "josefin sans", "cabin", "archivo",
  "instrument serif", "instrument sans", "newsreader", "cormorant", "cormorant garamond", "eb garamond", "libre baskerville",
  "bebas neue", "inter tight", "geist mono", "space mono", "roboto mono", "roboto slab", "roboto flex", "red hat display",
  "be vietnam pro", "albert sans", "onest", "satoshi", "general sans", "cabinet grotesk", "clash display", "syne", "epilogue",
  "public sans", "hanken grotesk", "schibsted grotesk", "bricolage grotesque", "recoleta", "crimson text", "crimson pro",
]);

export const ICON_FONTS_RE = /awesome|fontawesome|icon|glyph|material symbols|material icons|swiper|slick|eicons|dashicons|feather|ionicons|remixicon|bootstrap-icons|lucide|phosphor|tabler|star|social/i;

// Serif display faces that the 2026 template look sets in italic (Impeccable italic-serif-display).
export const SERIF_DISPLAY_RE = /fraunces|instrument serif|playfair|recoleta|newsreader|dm serif|eb garamond|cormorant|libre caslon|gloock|young serif/i;

// Custom-property prefixes that belong to libraries, frameworks or builders, never a brand system.
export const LIBRARY_TOKEN_PREFIXES = new Set([
  "tw", "color", "colors", "font", "text", "radius", "spacing", "space", "shadow", "sidebar", "chart", "wp", "bs", "swiper",
  "radix", "chakra", "mantine", "mui", "md", "mdc", "e", "framer", "token", "ring", "border", "background", "foreground",
  "primary", "secondary", "accent", "muted", "card", "popover", "destructive", "input", "animate", "ease", "container",
  "breakpoint", "default", "inset", "blur", "perspective", "aspect", "leading", "tracking", "drop", "toastify", "rdp", "plyr",
  "splide", "fa", "ion", "amplify", "tblr", "bulma", "un", "uk", "van", "sl", "hs", "fs", "x", "global", "theme", "site",
  "header", "footer", "button", "btn", "link", "nav", "menu", "z", "duration", "transition", "size", "width", "height",
  "gap", "line", "opacity", "brand", "base", "main", "page", "body", "heading", "h", "s", "c", "bg", "fg", "ui",
  "wix", "sqs", "w", "elementor", "shopify", "gradient", "scroll", "vh", "vw", "safe", "o", "ff", "fw", "lh", "ls",
  // component namespaces (a builder badge, a section block) are not a brand system
  "badge", "navigation", "section", "columns", "column", "stats", "hero", "modal", "toast", "tooltip", "grid", "layout",
  "icon", "logo", "banner", "cookie", "form", "field", "dropdown", "tab", "tabs", "slider", "carousel", "video", "image",
]);

// ---------------------------------------------------------------------------------------------
// V6: Tailwind default accent values. v4 values from the installed tailwindcss 4.3.3 theme.css;
// v3 values are Tailwind v3's published default palette.
// ---------------------------------------------------------------------------------------------

export const ACCENT_FAMILIES = ["indigo", "violet", "purple"] as const;
export const TAILWIND_V4_ACCENTS: Record<string, string> = {
  "indigo-400": "oklch(67.3% 0.182 276.935)",
  "indigo-500": "oklch(58.5% 0.233 277.117)",
  "indigo-600": "oklch(51.1% 0.262 276.966)",
  "indigo-700": "oklch(45.7% 0.24 277.023)",
  "violet-400": "oklch(70.2% 0.183 293.541)",
  "violet-500": "oklch(60.6% 0.25 292.717)",
  "violet-600": "oklch(54.1% 0.281 293.009)",
  "violet-700": "oklch(49.1% 0.27 292.581)",
  "purple-400": "oklch(71.4% 0.203 305.504)",
  "purple-500": "oklch(62.7% 0.265 303.9)",
  "purple-600": "oklch(55.8% 0.288 302.321)",
  "purple-700": "oklch(49.6% 0.265 301.924)",
};
export const TAILWIND_V3_ACCENTS: Record<string, string> = {
  "indigo-400": "#818cf8",
  "indigo-500": "#6366f1",
  "indigo-600": "#4f46e5",
  "indigo-700": "#4338ca",
  "violet-400": "#a78bfa",
  "violet-500": "#8b5cf6",
  "violet-600": "#7c3aed",
  "violet-700": "#6d28d9",
  "purple-400": "#c084fc",
  "purple-500": "#a855f7",
  "purple-600": "#9333ea",
  "purple-700": "#7e22ce",
};
export const CHROMATIC_FAMILIES =
  "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";

// ---------------------------------------------------------------------------------------------
// V7: shadcn/ui default token values, pulled 2026-11-28 from ui.shadcn.com/r/colors/{slate,gray,
// zinc,neutral,stone}.json (cssVars and cssVarsV4, light and dark; shadcn/ui is MIT). Values are
// stored normalised (see normCssValue in collect.ts).
// ---------------------------------------------------------------------------------------------

export const SHADCN_DEFAULTS: Record<string, string[]> = {
  "foreground": ["222.2 84% 4.9%", "210 40% 98%", "oklch(.129 .042 264.695)", "oklch(.984 .003 247.858)", "224 71.4% 4.1%", "210 20% 98%", "oklch(.13 .028 261.692)", "oklch(.985 .002 247.839)", "oklch(.141 .005 285.823)", "oklch(.985 0 0)", "oklch(.145 0 0)", "oklch(.147 .004 49.25)", "oklch(.985 .001 106.423)"],
  "card-foreground": ["222.2 84% 4.9%", "210 40% 98%", "oklch(.129 .042 264.695)", "oklch(.984 .003 247.858)", "224 71.4% 4.1%", "210 20% 98%", "oklch(.13 .028 261.692)", "oklch(.985 .002 247.839)", "oklch(.141 .005 285.823)", "oklch(.985 0 0)", "oklch(.145 0 0)", "oklch(.147 .004 49.25)", "oklch(.985 .001 106.423)"],
  "primary": ["222.2 47.4% 11.2%", "210 40% 98%", "oklch(.208 .042 265.755)", "oklch(.929 .013 255.508)", "220.9 39.3% 11%", "210 20% 98%", "oklch(.21 .034 264.665)", "oklch(.928 .006 264.531)", "oklch(.21 .006 285.885)", "oklch(.92 .004 286.32)", "oklch(.205 0 0)", "oklch(.922 0 0)", "oklch(.216 .006 56.043)", "oklch(.923 .003 48.717)"],
  "muted-foreground": ["215.4 16.3% 46.9%", "215 20.2% 65.1%", "oklch(.554 .046 257.417)", "oklch(.704 .04 256.788)", "220 8.9% 46.1%", "217.9 10.6% 64.9%", "oklch(.551 .027 264.364)", "oklch(.707 .022 261.325)", "oklch(.552 .016 285.938)", "oklch(.705 .015 286.067)", "oklch(.556 0 0)", "oklch(.708 0 0)", "oklch(.553 .013 58.071)", "oklch(.709 .01 56.259)"],
  "destructive": ["0 84.2% 60.2%", "0 62.8% 30.6%", "oklch(.577 .245 27.325)", "oklch(.704 .191 22.216)"],
  "destructive-foreground": ["210 40% 98%", "210 20% 98%"],
  "border": ["214.3 31.8% 91.4%", "217.2 32.6% 17.5%", "oklch(.929 .013 255.508)", "oklch(1 0 0/10%)", "220 13% 91%", "215 27.9% 16.9%", "oklch(.928 .006 264.531)", "oklch(.92 .004 286.32)", "oklch(.922 0 0)", "oklch(.923 .003 48.717)"],
  "ring": ["222.2 84% 4.9%", "212.7 26.8% 83.9%", "oklch(.704 .04 256.788)", "oklch(.551 .027 264.364)", "224 71.4% 4.1%", "216 12.2% 83.9%", "oklch(.707 .022 261.325)", "oklch(.705 .015 286.067)", "oklch(.552 .016 285.938)", "oklch(.708 0 0)", "oklch(.556 0 0)", "oklch(.709 .01 56.259)", "oklch(.553 .013 58.071)"],
  // .625rem from the registry; .5rem is the v3-era init default (not in the current registry).
  "radius": [".5rem", ".625rem"],
};
export const SHADCN_MARKER_TOKENS = ["destructive-foreground", "muted-foreground", "card-foreground"];

// ---------------------------------------------------------------------------------------------
// V15: placeholder images. Hand-written host list (no Impeccable donor); the generator filename
// pattern is the same idea as step 8's check F.
// ---------------------------------------------------------------------------------------------

export const PLACEHOLDER_HOST_RE =
  /^(?:[\w-]+\.)?(placehold\.co|placehold\.it|placeholder\.com|via\.placeholder\.com|picsum\.photos|dummyimage\.com|fakeimg\.pl|placekitten\.com|loremflickr\.com|lorempixel\.com|placeimg\.com|placebear\.com|baconmockup\.com)$/i;
export const PLACEHOLDER_FILE_RE = /\/placeholder(?:[-_][\w-]*)?\.(svg|png|jpe?g|webp|gif)$/i;
export const GENERIC_FILE_RE = /\/(hero[-_]?image|image[-_]?\d+|img[-_]?\d+|photo[-_]?\d+|untitled(?:[-_ ]?design)?(?:[-_ ]?\d+)?|default[-_]image|sample[-_]?\d*)\.(jpe?g|png|webp|gif|svg)$/i;
export const GENERATOR_FILE_RE = /(ChatGPT[ _]Image|DALL[·.-]?E|dalle[-_]|midjourney|Gemini_Generated_Image|Firefly[ _]|leonardo[-_]ai)/i;

// ---------------------------------------------------------------------------------------------
// V14: the co-occurrence threshold, the app's own. Krebs's heavy tier is 4 or more patterns; the
// cluster also needs two exact-default core signals so a hand-picked style never reaches it alone.
// Calibrate against step 10's exemplars: none may reach it.
// ---------------------------------------------------------------------------------------------

export const KIT_THRESHOLD = { total: 4, core: 2 };
