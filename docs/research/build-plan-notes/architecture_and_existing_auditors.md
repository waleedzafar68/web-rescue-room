# Existing AI website auditors and architecture patterns for a multi-agent audit app on Vercel Hobby (as of 2026-11-11)

Note on verification: Vercel, Upstash, Cloudflare, LiteLLM and Anthropic pages were fetched directly on 2026-11-11. GitHub stars, licences and last-push dates were read from the GitHub API on the same day. Commercial-auditor details come mostly from one third-party comparison article (dated 2026-10-21), not vendor pages. Items I could not source are listed under Gaps, not in Cited Findings.

## 1. Existing AI or agentic website auditors: what exists, output, licence, and what nobody does

### Takeaway
The open-source field is dominated by agent "skills" that run inside a coding agent (Claude Code, Codex) and by SEO/GEO-only scopes; the commercial field bolts an "explain/triage" assistant onto a paid crawler. I found no product that is a zero-install public web page where named specialists visibly disagree across categories (performance vs SEO vs security vs accessibility vs content) and an adjudicator issues a single prioritised plan.

### Cited Findings

Open source (GitHub API, read 2026-11-11):
- AgriciDaniel/claude-seo: 27,890 stars, MIT, last push 2026-11-01. "Universal SEO skill for Claude Code. 26 sub-skills + 19 sub-agents" covering technical SEO, E-E-A-T, schema, GEO/AEO, agent readiness, backlinks, local SEO, PDF/Excel reporting. Runs inside Claude Code, not as a hosted web app. — [GitHub](https://github.com/AgriciDaniel/claude-seo)
- A third-party listing says claude-seo runs up to 17 specialist agents simultaneously and a full audit takes 10 to 15 minutes (aggregator claim, not checked against the repo; sub-agent count differs from the repo description's 19). — [opensourcealternatives.to](https://www.opensourcealternatives.to/item/claude-seo)
- every-app/open-seo: 27,170 stars, MIT, last push 2026-11-07. "Open source alternative to Semrush and Ahrefs"; a broad SEO suite with site audits and MCP support rather than a multi-agent auditor. — [GitHub](https://github.com/every-app/open-seo)
- zubair-trabzada/geo-seo-claude: 11,607 stars, MIT, last push 2026-11-10. GEO-first skill for Claude Code: citability scoring, AI crawler analysis, schema, PDF reports. — [GitHub](https://github.com/zubair-trabzada/geo-seo-claude)
- harlan-zw/unlighthouse: 4,945 stars, MIT, last push 2026-10-27. "Run Google Lighthouse on your entire site." Deterministic site-wide Lighthouse; no LLM layer in its description. — [GitHub](https://github.com/harlan-zw/unlighthouse)
- Bhanunamikaze/Agentic-SEO-Skill: 1,044 stars, MIT, last push 2026-10-14. "LLM-first SEO analysis skill for Antigravity, Codex, Claude with 16 specialized sub-skills, 10 specialist agents, and 88 optional utility scripts used as evidence collectors." Closest architectural analogue (scripts collect evidence, agents interpret), but SEO-only and IDE-hosted. — [GitHub](https://github.com/Bhanunamikaze/Agentic-SEO-Skill)
- JeffLi1993/seo-audit-skill: 785 stars, MIT, last push 2026-06-17. Agent skill producing beginner SEO audits and advanced technical SEO reports for a page. — [GitHub](https://github.com/JeffLi1993/seo-audit-skill)
- aaron-he-zhu/seo-geo-claude-skills: 242 stars, Apache-2.0, last push 2026-09-04. SEO/GEO agent skills; repo is now a signpost to a successor. — [GitHub](https://github.com/aaron-he-zhu/seo-geo-claude-skills)
- ForkPoint/agent-lighthouse: 17 stars, Apache-2.0, last push 2026-11-10. "Lighthouse-style audits for AI agents, LLM crawlers, MCP clients, and the agentic web." Audits agent-readiness, not human-facing site health. — [GitHub](https://github.com/ForkPoint/agent-lighthouse)
- agencyenterprise/aiseo-audit: 8 stars, MIT, last push 2026-10-22. Reports how well a URL's content can be ingested and reused by generative engines (AI citation readiness). — [GitHub](https://github.com/agencyenterprise/aiseo-audit)
- Mounish-coder/AccessAI: 0 stars, no licence, last push 2026-06-13. "AI-Powered Accessibility Audit Agent using WCAG, Playwright, Axe-Core, Lighthouse, Groq LLM, and React." Single-category (accessibility). — [GitHub](https://github.com/Mounish-coder/AccessAI)
- ndoteddy/mcp-web-performance-intelligence: 0 stars, no licence, last push 2026-10-10. MCP server calling PageSpeed Insights, caching Lighthouse metrics in SQLite, returning prioritised recommendations. Performance-only, MCP-client-hosted. — [GitHub](https://github.com/ndoteddy/mcp-web-performance-intelligence)

Google:
- Chrome DevTools "Lighthouse for agents": a coding agent runs Lighthouse (categories listed: accessibility, SEO, best practices, agentic browsing), then analyses results and suggests fixes; fix quality depends on source-code access. It is a developer workflow inside Chrome plus an agent, not a visitor-facing product. — [Chrome for Developers](https://developer.chrome.com/docs/devtools/agents/use-cases/lighthouse-audit)

Commercial (from one comparison article dated 2026-10-21 unless stated):
- Semrush: Copilot "surfaces alerts and suggestions from project data"; role is explain/triage, it does not implement fixes; needs Site Audit and Position Tracking set up; SEO plan $139/month. — [Toolworthy](https://www.toolworthy.ai/blog/best-ai-seo-audit-tools)
- Ahrefs: "Ask AI" explains; "Patches" deploy client-side or Cloudflare-based fixes (first release focused on titles and meta descriptions), not CMS/server edits; free tier 5,000 crawl credits/month per verified project; Ask AI needs a $20/project/month boost. — [Toolworthy](https://www.toolworthy.ai/blog/best-ai-seo-audit-tools)
- Screaming Frog SEO Spider: runs user-written custom prompts over crawl data with a user-supplied model key; find/explain only; free to 500 URLs per crawl, $279/user/year licence, AI integrations are paid and model usage is billed separately; desktop app, not a cloud service. — [Toolworthy](https://www.toolworthy.ai/blog/best-ai-seo-audit-tools)
- Sitebulb: read-only MCP lets an external assistant query finished audits; cannot start crawls via MCP; Lite $18/month. — [Toolworthy](https://www.toolworthy.ai/blog/best-ai-seo-audit-tools)
- SE Ranking: Website Audit API/MCP can start audits and retrieve issues; $129/month Core. — [Toolworthy](https://www.toolworthy.ai/blog/best-ai-seo-audit-tools)
- Search Atlas (OTTO): auditor hands findings to OTTO, which deploys fixes via a site pixel automatically by default; $99/month Starter. — [Toolworthy](https://www.toolworthy.ai/blog/best-ai-seo-audit-tools)
- HubSpot Website Grader: free, single-URL, returns a 0-100 score across performance, SEO, mobile and security; only grades the URL entered. Sample reports show a 30/30/30/10 split (performance/SEO/mobile/security), which is from third-party write-ups, not HubSpot documentation. — [Computan](https://www.computan.com/blog/what-is-hubspot-website-grader); [HubSpot blog](https://blog.hubspot.com/marketing/website-grader)

### Inferences
- Gaps a new entry can claim, based on what the searches did NOT turn up (absence of evidence, not proof of absence):
  1. Zero-install, no-account, paste-a-URL web experience with LLM interpretation. The strong open-source projects need a coding agent installed; commercial AI features sit behind accounts and subscriptions.
  2. Cross-category trade-off adjudication. Every tool found is single-domain (SEO, GEO, accessibility or performance) or reports categories side by side. None was described as resolving conflicts such as "performance wants the third-party script removed, marketing/SEO wants the analytics tag kept" or "security wants a strict CSP, performance wants inline critical CSS".
  3. Visible deliberation. Multi-agent projects found run agents in parallel and merge; none advertises showing disagreement and a ruling to the user.
  4. A plain-language, time-boxed repair plan (NOW / NEXT / LATER) for a non-technical owner. HubSpot Website Grader is the nearest consumer-grade product and is a deterministic score with generic advice, with no evidence of LLM reasoning in the sources read.
  5. Passive security plus accessibility plus content in one consumer report. Found tools that cover security do it as one score line (HubSpot: SSL).
- The "deterministic collectors gather facts, LLM interprets" split is already the accepted architecture (Agentic-SEO-Skill's "utility scripts used as evidence collectors"), so it is a credibility point, not a differentiator. The differentiator is the critic/chair layer and the consumer UX.
- Reusable MIT code exists (Unlighthouse, Agentic-SEO-Skill scripts) but most collectors assume a local Node/Python process with a browser, which does not fit a Vercel function; PageSpeed Insights API plus plain `fetch` of HTML/headers is the fit.

### Gaps
- Vendor pages for Semrush, Ahrefs, Sitebulb and Screaming Frog were not fetched; all commercial details rest on one third-party article and a search summary. Prices in particular conflict across sources (Screaming Frog quoted as $279, £259 and £199 per year).
- No source confirmed whether HubSpot Website Grader now uses an LLM anywhere.
- Accessibility AI products (for example accessiBe, Deque axe AI features, Siteimprove) were not researched; only one small open-source accessibility agent was found.
- I did not search Product Hunt, hackathon galleries (Devpost) or the Vercel template gallery, so a similar small web app may exist that these searches missed.
- GitHub repo internals were not read; descriptions are the repos' own.

## 2. Vercel Hobby limits in 2026: duration, payload, streaming, Edge vs Node

### Takeaway
On Hobby with Fluid compute, a Node.js function gets 300 s default and maximum, 2 GB / 1 vCPU, and a 4.5 MB request/response body cap that does not apply to streamed responses. The Edge runtime must start responding within 25 s and can stream up to 300 s, so it offers no duration advantage; Node is the simpler choice.

### Cited Findings
- Max duration with Fluid compute: Hobby 300 s default and 300 s maximum (Pro/Enterprise 300 s default, 800 s max, 1800 s extended beta). Page last updated 2026-08-24. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Max duration "includes time spent processing the request and sending the response, including streamed responses"; exceeding it returns 504 `FUNCTION_INVOCATION_TIMEOUT`. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Memory: Hobby 2 GB / 1 vCPU default and maximum. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Payload: "The maximum payload size for the request body or the response body of a Vercel Function is 4.5 MB. The response body limit doesn't apply to streamed responses." Over-limit returns 413 `FUNCTION_PAYLOAD_TOO_LARGE`. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Edge runtime: "must begin sending a response within 25 seconds to maintain streaming capabilities beyond this period, and can continue streaming data for up to 300 seconds." — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Node runtime has "Full Node.js coverage"; bundle limit 250 MB uncompressed; default region is `iad1`; Hobby concurrency auto-scales up to 30,000. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Billing model: "Waiting for I/O (e.g. calling AI models, database queries) does not count towards active CPU time"; Hobby is free within limits. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Fluid compute "is enabled by default for new projects". — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Streaming is supported from Node.js functions (changelog: "Streaming now enabled by default for all Node.js Vercel Functions"); Vercel recommends the AI SDK and shows a Next.js App Router route handler returning a stream with `Content-Type: text/event-stream`. Page last updated 2026-09-01. — [Vercel Streaming](https://vercel.com/docs/functions/streaming-functions)
- Other Hobby limits: 100 deployments/day, 45-minute build limit, 100 cron jobs per project (asterisked, see cron pricing page), proxied request timeout 120 s, runtime logs kept 1 hour. Page last updated 2026-09-16. — [Vercel Limits](https://vercel.com/docs/limits)
- For work beyond the duration limit Vercel points to Vercel Workflows ("pause, resume, and maintain state for minutes to months"); WebSocket support in functions is listed as public beta on all plans. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)

### Inferences
- The brief's "5-minute limit" is confirmed and is the hard ceiling on Hobby; set `export const maxDuration = 300` on the audit route (default is already 300 s with Fluid, but explicit is safer if the project has Fluid disabled).
- Because I/O wait is not billed as active CPU, an audit that mostly awaits PageSpeed and LLM calls is cheap in Vercel terms; the binding cost is the LLM budget, not Vercel usage.
- Runtime logs lasting 1 hour on Hobby means failures during the multi-week judging window are invisible after the fact unless the app records its own error summary (for example a small counter or last-error key in Redis).
- The 4.5 MB cap matters only for non-streamed JSON. A raw Lighthouse result with screenshots can be several MB, so strip it server-side to the audits needed before returning or storing it.
- The 120 s proxied request timeout applies to rewrites/proxies to external origins, not to the app's own functions, so do not route the LLM gateway through a `rewrites` proxy.

### Gaps
- The exact Hobby monthly allotments (function invocations, active CPU hours, fast data transfer) live on the fair-use guidelines page, which was not fetched.
- Whether Hobby cron jobs are still limited to once-per-day triggers was not checked (the limits table shows "100*" with a footnote I did not follow). The brief says no background jobs, so this was deprioritised.
- Hobby's non-commercial-use restriction was not re-verified this session.
- The default max duration when Fluid compute is turned off was not confirmed.

## 3. Showing live agent progress without server state

### Takeaway
Two workable shapes: one long streamed request (server orchestrates, emits progress events) or client-orchestrated step calls (browser holds state, each agent is its own short request). Vercel's documented limits favour either; the client-orchestrated shape is more robust under a 300 s cap and rate limits, the single stream is less code.

### Cited Findings
- A streamed response's whole lifetime counts against max duration (300 s on Hobby). — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Streamed responses are exempt from the 4.5 MB response cap; request bodies are not. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)
- Vercel's own example streams from a Next.js App Router `GET` route handler with `text/event-stream` and recommends the AI SDK's `streamText`. — [Vercel Streaming](https://vercel.com/docs/functions/streaming-functions)
- AI SDK: `streamText` with an `output` schema exposes `partialOutputStream` (partial objects that "can't be validated against the schema") and, for arrays, `elementStream` yielding only complete validated elements; stream errors go to `onError` rather than being thrown. — [AI SDK structured data](https://ai-sdk.dev/docs/ai-sdk-core/generating-structured-data)
- Anthropic describes parallelization ("sectioning": independent subtasks run in parallel) as the pattern for independent specialists, which is what makes per-specialist progress events natural. — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Vercel publishes a guide on realtime options (WebSockets, SSE, Redis, Queues) and lists WebSockets in functions as public beta on all plans. — [Vercel Functions Limits](https://vercel.com/docs/functions/limitations)

### Inferences
Trade-off table (my synthesis from the limits above):

| | One long streamed request | Client-orchestrated step calls |
|---|---|---|
| Shape | `POST /api/audit` returns a `ReadableStream` of newline-delimited JSON or SSE events: `collector:done`, `agent:start`, `agent:result`, `critic:conflict`, `chair:plan` | Browser calls `/api/collect`, then `/api/agent?role=x` (in parallel), then `/api/critic`, then `/api/chair`, passing prior results in the request body |
| Time budget | Everything shares one 300 s window | Each step gets its own 300 s window |
| Failure mode | Tab close or network blip loses the run; one slow agent can time out everything | A failed step retries alone; partial results stay on screen |
| State | In function memory for the request only | In the browser (React state / `sessionStorage`); server stays stateless |
| Payload | Unbounded out (streamed) | Each request body must stay under 4.5 MB, so pass trimmed facts, not raw Lighthouse JSON |
| Abuse surface | One endpoint to rate-limit, one LLM budget decision per run | Every step endpoint is callable directly; each needs the same rate limit, and a signed run token (HMAC of URL + timestamp) so step endpoints cannot be called for arbitrary input |
| Rate limits | Server controls concurrency and backoff in one place | Client retries; server still must translate 429s |
| Code size | Smaller | Larger |

- Recommended hybrid for this app: one streamed request for the whole run with a hard internal deadline (for example abort outstanding LLM calls at about 240 s and have the chair issue a plan from whatever finished), and write the final result to a per-URL cache so a reload shows the cached run instead of re-spending. This keeps the single rate-limit choke point, which matters more than resumability for a budget-capped public demo.
- Use `fetch` plus a stream reader on the client rather than `EventSource`, because `EventSource` is GET-only and cannot carry a Turnstile token in a body.
- Run specialists with `Promise.allSettled` so one failed agent degrades to "no opinion" rather than failing the room; emit each result as it settles to get genuine live, out-of-order progress.
- Do not stream token-by-token agent prose when the agent must return JSON: partial JSON cannot be validated (per the AI SDK note). Stream discrete events per agent instead, and optionally a short free-text "thinking aloud" line requested as a separate field.
- Send a heartbeat event every 10-15 s during the PageSpeed call so intermediaries do not drop an idle connection (general practice; not verified against Vercel docs).

### Gaps
- I found no Vercel document stating an idle-connection timeout for streamed function responses.
- AI SDK `useObject` / data-stream protocol pages were not fetched; whether they work cleanly against a LiteLLM OpenAI-compatible endpoint without tool calling is unverified.
- Vercel Workflows on Hobby (limits, whether usable for free) was not researched; the limits page mentions Hobby-specific Workflows limits exist.

## 4. Reliable structured output without native JSON mode or tool calling

### Takeaway
Treat the model as a text generator: ask for JSON in the prompt, extract and repair it, validate with a schema, and retry once with the validation error. LiteLLM can pass `response_format` through where the model supports it and can validate server-side, but that is a proxy setting the app owner may not control, so client-side validation is the dependable layer.

### Cited Findings
- LiteLLM accepts `response_format` as `json_object` or `json_schema` and passes it to providers that support it (OpenAI, Azure, xAI, Google AI Studio, Vertex, Bedrock, Anthropic, Groq, Ollama, Databricks listed). "Not all models support passing the json_schema to them natively." — [LiteLLM JSON mode](https://docs.litellm.ai/docs/completion/json_mode)
- LiteLLM exposes `supports_response_schema(model, custom_llm_provider)` and `get_supported_openai_params(...)` to check support; for models without native support, `litellm.enable_json_schema_validation=True` (proxy: `enable_json_schema_validation: True` under `litellm_settings`) makes LiteLLM validate the response. — [LiteLLM JSON mode](https://docs.litellm.ai/docs/completion/json_mode)
- LiteLLM maps unsupported parameters to `UnsupportedParamsError` (HTTP 400). — [LiteLLM exception mapping](https://docs.litellm.ai/docs/exception_mapping)
- AI SDK structured output: `generateText` / `streamText` with `output: Output.object({ schema })`; schemas may be Zod, Valibot or JSON Schema, and "the schema is also used to validate the generated data". On failure it throws `AI_NoObjectGeneratedError`, which keeps `text`, `response`, `usage` and `cause` (so the raw text is available for a repair attempt). `Output.json()` "does not enforce any specific structure". — [AI SDK structured data](https://ai-sdk.dev/docs/ai-sdk-core/generating-structured-data)
- Anthropic's general guidance: "we recommend finding the simplest solution possible, and only increasing complexity when needed". — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

### Inferences
- Minimal dependable pipeline per agent call (about 30 lines, two small dependencies):
  1. Prompt: state the exact JSON shape with a short filled example, "respond with only the JSON object, no prose, no code fence", and keep the schema flat (arrays of small objects, enums as string literals, no deep nesting or optional unions).
  2. Optimistically send `response_format: { type: "json_object" }`; on HTTP 400 mentioning an unsupported parameter, remember that for the model (module-level flag) and resend without it.
  3. Extract: strip code fences, take the substring from the first `{` to the last `}`.
  4. Parse with `JSON.parse`; on failure run a repair pass (the `jsonrepair` npm package handles trailing commas, single quotes, truncated output) and parse again.
  5. Validate with `zod` `safeParse`; coerce lenient fields (`z.coerce.number()`, `.catch(default)` on non-critical fields) so one bad field does not void an agent.
  6. On validation failure, one retry that appends the raw output and the zod error text and asks for corrected JSON only. Cap at one retry; then degrade to a deterministic fallback finding for that category.
- Budget consequence: worst case doubles calls for a failing agent, so count 2x per agent in the spend ceiling.
- Have specialists reference collector facts by ID (for example `evidence: ["psi.lcp", "hdr.csp_missing"]`) and validate those IDs against the collected fact table. This is a cheap hallucination check and makes the critic's conflict detection partly deterministic.
- Set `temperature` low and `max_tokens` explicitly: truncated JSON from a too-small `max_tokens` is the most common "invalid JSON" cause, and a cap also bounds spend.
- Using the AI SDK is optional. Its `Output.object` path may rely on `response_format`/tool calling depending on the provider adapter, which is exactly what the gateway does not guarantee; a hand-rolled prompt-and-parse path over plain `fetch` to `/v1/chat/completions` has fewer unknowns.

### Gaps
- Not verified this session (from prior knowledge only): the AI SDK's `experimental_repairText` hook on object generation, and how the `@ai-sdk/openai-compatible` provider behaves when the endpoint lacks structured outputs (schema injected into the prompt versus an error). The two AI SDK pages fetched did not mention either.
- `jsonrepair` was not looked up this session (maintenance status, size, licence unverified).
- No published benchmark was found comparing repair-and-retry success rates across models behind LiteLLM.
- Which models the hackathon's LiteLLM gateway exposes, and whether `drop_params` is enabled on it, is unknown and decides whether step 2 ever succeeds; test it on day one with a single curl.

## 5. Protecting a public demo from draining the LLM budget (free tiers)

### Takeaway
Layer four free controls: Cloudflare Turnstile to stop scripted calls, one Vercel WAF rate-limit rule for burst control, Upstash Redis for per-IP and global daily counters plus a per-URL result cache, and a pre-recorded run shipped in the repo as the default demo and failure fallback. The LiteLLM key's own budget is the last line and must be handled as an expected state, not an error.

### Cited Findings
Upstash Redis free tier:
- 500K commands per month, 256 MB data (the pricing page also shows 250 MB in one place), 10 GB bandwidth per month, 1 database, 10 MB max request size. — [Upstash Redis pricing](https://upstash.com/pricing/redis)
- `@upstash/ratelimit` is "the only connectionless (HTTP based) rate limiting library", built for serverless and edge (Vercel, Next.js, Cloudflare Workers); features include caching to "handle blocked requests without having to call your Redis Database", a timeout that allows requests if Redis does not answer in time, deny lists, multiple limits and analytics. — [Upstash Ratelimit overview](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview)

Vercel WAF rate limiting (page updated 2026-08-28):
- "WAF Rate Limiting is available on all plans." Hobby: 1 rate-limit rule per project "within their total of 3 custom firewall rules"; counting keys IP and JA4 digest; fixed-window algorithm only; window 10 s minimum to 10 minutes maximum; 1,000,000 allowed requests included. — [Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
- "Rate limit counters are tracked on a per-region basis; traffic matching a given rate limit key in multiple regions can exceed the limit you configure." Actions: 429 (default), Log, Deny (403), Challenge. — [Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

Vercel bot management (page updated 2026-09-10):
- "Bot protection managed ruleset is available on all plans"; it serves a JavaScript challenge to non-browser clients and blocks requests falsely claiming to be a browser; it is off by default and can run in log or challenge mode. — [Vercel Bot Management](https://vercel.com/docs/bot-management)
- "AI bots managed ruleset is available on all plans" (log or deny), also off by default. — [Vercel Bot Management](https://vercel.com/docs/bot-management)
- "Bot Protection doesn't work when a reverse proxy (e.g. Cloudflare, Azure, or other CDNs) is placed in front of your Vercel deployment." — [Vercel Bot Management](https://vercel.com/docs/bot-management)

Vercel storage on Hobby:
- Vercel Blob (page updated 2026-09-23): 1 GB storage per month, first 10,000 simple operations, first 2,000 advanced operations (uploads, copies, lists), first 10 GB data transfer. Cache hits do not count as simple operations; deletes are free. — [Vercel Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing)
- Blob over-limit on Hobby: "You will not pay for any additional usage. However, you will not be able to access Vercel Blob if limits are exceeded. In this scenario, you will have to wait until 30 days have passed." Dashboard browsing also counts as advanced operations. — [Vercel Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing)
- Edge Config has been renamed Global Config. Hobby: first 100,000 reads and first 100 writes included, 1 store, 1 MB max store size, write propagation up to 10 seconds; Vercel advises against using it "for frequently updated data". — [Global Config limits](https://vercel.com/docs/global-config/global-config-limits)
- Vercel's storage overview now describes the lineup as Blob for files, Global Config for runtime configuration, and "Marketplace databases" for application data (no first-party KV listed). — [Vercel Blob pricing, related links](https://vercel.com/docs/vercel-blob/usage-and-pricing)

Cloudflare Turnstile:
- Free plan: up to 20 widgets per account, "unlimited challenges (traffic or verification requests)", 10 hostnames per widget. — [Cloudflare Turnstile plans](https://developers.cloudflare.com/turnstile/plans/)

LiteLLM as backstop:
- When a key's budget is exhausted the gateway returns HTTP 429 with `error.type` = `budget_exceeded`; headers `x-litellm-key-max-budget` and `x-litellm-key-spend` report the ceiling and current spend on most post-auth failures. — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)

### Inferences
- Recommended stack and order of checks inside the audit route (cheapest first):
  1. Normalise the URL (lowercase host, strip fragment and tracking params), reject non-http(s), private IP ranges and localhost (SSRF guard, required because the server fetches visitor-supplied URLs).
  2. Cache lookup by normalised URL in Upstash (`GET audit:{hash}`, TTL 24 h to 7 days). A hit returns instantly and can be replayed through the same event stream with small delays so the UI still animates. Zero LLM spend.
  3. Verify the Turnstile token server-side.
  4. `@upstash/ratelimit`: per-IP (for example 3 live runs per day) and a global daily cap (for example N runs per day sized as weekly budget / 7 / cost per run). The global cap is what actually protects a multi-week judging window; per-IP limits alone do not.
  5. Only then call PageSpeed and the LLM gateway.
- Sizing: at roughly 5 Redis commands per live run (cache get, two limiters, cache set, counter) and 1-2 per cached view, 500K commands per month supports far more traffic than the LLM budget would. A trimmed result of about 30 KB means 256 MB holds several thousand cached audits.
- Use Upstash, not Blob or Global Config, for the per-URL cache: Global Config's 100 writes makes it unusable as a cache, and Blob's 2,000 advanced operations per month with a 30-day lockout on exceeding is a risky failure mode. Global Config remains a good fit for a manual kill switch (`liveAuditsEnabled: false`) that flips without redeploying; an environment variable plus redeploy does the same with zero dependencies.
- The single Hobby WAF rule should target `POST /api/audit` keyed on IP with a short window (for example 5 per 10 minutes) as burst protection in front of the function. It cannot express a daily quota (10-minute maximum window, per-region counters), which is why Redis is still needed.
- Do not put Cloudflare's proxy in front of the Vercel deployment if using Vercel Bot Protection (documented incompatibility). Turnstile is only a widget plus a server-side verify call, not a proxy, so it combines safely with Vercel's firewall.
- Pre-recorded demo: commit one or two real runs as JSON in the repo (`/demo/*.json`, read at build time, no storage dependency) and make "Watch a sample rescue" the default call to action. Replay it through the same event renderer. Use it as the automatic fallback whenever the live path returns budget-exceeded, rate-limited, Turnstile failure or timeout, with a clear banner saying it is a recorded run. Judges arriving after the budget is gone still see the full experience.
- Degraded live mode: collectors (PageSpeed, header and HTML checks) cost no LLM budget, so when the budget is exhausted the app can still show real deterministic facts for the visitor's URL plus rule-based priorities, and label the agent debate as unavailable.
- Cap spend per run in code: fixed number of agents, one retry maximum, explicit `max_tokens`, trimmed fact tables as input rather than raw HTML or raw Lighthouse JSON.

### Gaps
- Vercel BotID (invisible challenge product) availability and price on Hobby were not verified; the bot-management page fetched does not cover it. Vercel has a guide titled "How to protect your AI app from bots" that I did not read: [Vercel KB](https://vercel.com/kb/guide/how-to-protect-your-ai-app-from-bots).
- Turnstile token lifetime and the single-use rule for server-side `siteverify` were not on the page fetched; unverified this session.
- Upstash `@upstash/ratelimit` Redis commands per `limit()` call (varies by algorithm) were not confirmed; the costs page was not fetched. Upstash free-tier behaviour when the monthly command limit is hit (hard stop versus throttle) was also not checked.
- PageSpeed Insights API quota is not stated on the get-started page I fetched ([PSI get started](https://developers.google.com/speed/docs/insights/v5/get-started)); the commonly quoted free quota with an API key is unverified here. That page also does not say whether a key is strictly required.
- Whether the status of Vercel KV as a retired first-party product is formally documented was not checked; only the current storage lineup description was seen.
- Whether the hackathon's LiteLLM key also has RPM/TPM limits and what they are is unknown; read them from the `x-litellm-key-rpm-limit` header on a first failing or test call.

## 6. Multi-agent patterns that produce genuine, visible disagreement and adjudication

### Takeaway
Published guidance supports parallel specialists plus a separate evaluator, and warns that multi-agent setups cost several times more tokens and that free-form debate often does not beat simpler baselines. For this app the reliable way to get real disagreement is structural (different evidence, different objective functions, forced ranking of shared items), not conversational rounds.

### Cited Findings
- Anthropic's workflow taxonomy: prompt chaining; routing; parallelization in two forms, "sectioning" ("breaking a task into independent subtasks run in parallel") and "voting" ("running the same task multiple times to get diverse outputs"); orchestrator-workers ("a central LLM dynamically breaks down tasks, delegates them to worker LLMs, and synthesizes their results"); evaluator-optimizer ("one LLM call generates a response while another provides evaluation and feedback in a loop"). — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Anthropic: orchestrator-workers suits tasks whose subtasks cannot be predicted in advance; when subtasks are fixed, that is parallelization. Evaluator-optimizer works best with clear evaluation criteria. "You should consider adding complexity only when it demonstrably improves outcomes." — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Anthropic's multi-agent research system (lead Opus 4, Sonnet 4 subagents) "outperformed single-agent Claude Opus 4 by 90.2% on our internal research eval"; "agents typically use about 4x more tokens than chat interactions, and multi-agent systems use about 15x more tokens than chats"; token usage alone explained 80% of performance variance on BrowseComp. — [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- Anthropic: multi-agent fits "valuable tasks that involve heavy parallelization", information exceeding one context window, and many complex tools; it fits poorly where agents must share context or have many dependencies. Running 3-5 subagents in parallel cut research time by up to 90% on complex queries. — [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- Anthropic evaluation advice: start with about 20 real queries; an LLM judge with a rubric giving a 0.0-1.0 score plus pass/fail in a single call was the most consistent; manual testing remains essential. — [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- Du et al. (ICML 2024, arXiv 2305.14325): multiple model instances "propose and debate their individual responses and reasoning processes over multiple rounds to arrive at a common final answer". The paper's limitations note that debate is costlier and that debates "typically converged into single final answers, these answers were not necessarily correct". — [arXiv 2305.14325](https://arxiv.org/pdf/2305.14325)
- Smit et al., "Should we be going MAD?" (ICML 2024): multi-agent debating systems "in their current form, do not reliably outperform other proposed prompting strategies, such as self-consistency and ensembling"; they are more sensitive to hyperparameters. — [arXiv 2311.17371](https://arxiv.org/pdf/2311.17371)
- Zhang et al. (ICLR 2025 blog track; arXiv 2502.08788): across 5 MAD frameworks and 9 benchmarks, debate methods "fail to consistently outperform simpler single-agent strategies, even with increased computational resources"; the authors argue for model heterogeneity. — [ICLR blogpost](https://iclr-blogposts.github.io/2025/blog/mad); [arXiv 2502.08788](https://arxiv.org/html/2502.08788v3)
- "The Cost of Consensus" (arXiv 2605.00914, small 7-8B models, unguided homogeneous debate only): debate imposes a 2.1x-3.4x token cost multiplier over isolated self-correction without matching accuracy gain. — [arXiv 2605.00914](https://arxiv.org/pdf/2605.00914)
- Microsoft AutoGen documents a "reflection" design pattern: "an LLM generation is followed by a reflection, which in itself is another LLM generation conditioned on the output of the first one", with a coder and a reviewer iterating until approval or a maximum iteration count. — [AutoGen reflection pattern](https://microsoft.github.io/autogen/0.7.3/user-guide/core-user-guide/design-patterns/reflection.html)
- OpenAI's "A practical guide to building agents" describes a manager pattern in which a central agent coordinates specialised agents via tool calls, and a decentralised handoff pattern (from secondary summaries; primary PDF not reached). — [Maginative summary](https://www.maginative.com/article/how-to-build-ai-agents-a-detailed-practical-guide-from-openai/)

### Inferences
- Mapping to Anthropic's vocabulary: Web Rescue Room is parallelization (sectioning) for specialists, then a single evaluator pass (critic), then a synthesis call (chair). It is not orchestrator-workers, since the subtasks are fixed. Describing it accurately this way in the write-up is more defensible than calling it an autonomous agent swarm.
- Why sequential summarising happens, and how to prevent it by construction:
  1. Isolation: specialists must not see each other's output in round one (run in parallel from the same fact table). The debate literature's convergence finding suggests shared context collapses positions.
  2. Divergent objectives: give each specialist a different scoring objective and a stake (performance protects load time, SEO protects discoverability, security protects visitors' data, accessibility protects usability for disabled users, content protects conversion), and require each to return a ranked top list with effort and impact scores from the same closed vocabulary.
  3. Forced comparability: every recommendation carries a normalised `target` key (for example `third_party_scripts`, `hero_image`, `csp_header`, `analytics_tag`, `cookie_banner`, `font_loading`). Conflicts are then detected deterministically in code: same target with opposing actions, or the same target ranked top by one agent and "do not touch" by another, or more top-priority items than fit in NOW.
  4. Adjudication with a record: the critic receives only the detected conflict pairs plus the supporting facts and must output, per conflict, both positions, the winner or a compromise, and the reason. The chair then schedules NOW / NEXT / LATER under an explicit capacity constraint (for example at most three items in NOW), which forces real trade-offs.
  5. Optional single rebuttal: only the agents named in a conflict get one short rebuttal call before the critic rules. This is the visible "argument" and is bounded.
- Cost in LLM calls per live run (my arithmetic):
  - Base: 5 specialists + 1 critic + 1 chair = 7 calls.
  - With targeted rebuttals for up to 2 conflicts (2 agents each): up to 11 calls.
  - Full one-round debate where every specialist sees all others and revises: 5 + 5 + 1 + 1 = 12 calls, with larger prompts, and the literature above suggests more convergence, not better answers.
  - Worst case with one JSON retry per call: double the figure.
  - Cheapest variant that still shows disagreement: 5 specialists + 1 combined critic-and-chair call = 6 calls.
- Heterogeneity is the one debate-literature recommendation that is cheap here: if the gateway offers several models, assigning different models to different specialists (or a stronger model to critic and chair, cheaper ones to specialists) increases real divergence and lowers cost. This matches Anthropic's lead-plus-cheaper-subagents shape.
- Deterministic conflict detection also makes the disagreement honest: the UI can show "2 conflicts found" from code, not from a model asserting that it disagreed. If no conflict exists for a simple site, say so instead of staging one.
- Anthropic's 15x token figure is for open-ended research with tool loops; a fixed 7-call pipeline over a compact fact table is far below that, but the direction (multi-agent multiplies spend) should set the per-run budget estimate.

### Gaps
- OpenAI's primary guide PDF and any Microsoft Agent Framework (AutoGen successor) guidance on debate or group-chat/magentic patterns were not fetched; only AutoGen's reflection page and secondary summaries of OpenAI's guide were seen.
- Du et al.'s headline numbers (for example arithmetic 67.0% to 81.8%, MMLU 64% to 71%) appear only in secondary summaries and were not checked against the paper.
- No published evaluation was found of critic/adjudicator patterns specifically for recommendation prioritisation (as opposed to question answering), so the claim that adjudication improves plan quality here is untested. Anthropic's advice to build a small eval set (about 20 URLs) applies.
- Cognition's argument against parallel subagents ("independent decisions on the same problem produce conflicting outputs") surfaced only via a Substack summary and was not read at source; here conflicting outputs are the intended product, but the primary text is unverified.

## 7. LiteLLM proxy behaviour a client app must handle

### Takeaway
LiteLLM returns OpenAI-shaped errors: one top-level `error` object with `message`, `type`, `param` and a string `code`. Budget exhaustion and gateway rate limits both arrive as HTTP 429 and are told apart by `error.type` (`budget_exceeded` versus `throttling_error`) and by the presence of `retry-after`.

### Cited Findings
- Error payload: `{"error": {"message": "...", "type": "...", "param": null, "code": "429"}}`; `code` is a string, usually the HTTP status; `error.provider_specific_fields` is optional. — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)
- Budget exceeded: HTTP 429, `type: "budget_exceeded"`, message of the form "Budget has been exceeded! Key=analytics-team (sk-...W8TA) Current cost: 0.06, Max budget: 0.05". — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)
- Key rate limit: HTTP 429, `type: "throttling_error"`, message of the form "Rate limit exceeded for api_key: ... Limit type: requests. Current limit: 1, Remaining: 0. Limit resets at: 2026-08-27 00:15:18 UTC", with headers `retry-after`, `rate_limit_type` (`requests`, `tokens` or `concurrent_requests`) and `reset_at`. — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)
- `retry-after` is set by the gateway on its own rate limits and router cooldowns and "is not forwarded from the provider on errors". A 429 with `retry-after`, `rate_limit_type` or `reset_at` is the gateway's; a 429 without them is usually the provider's. — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)
- Provider-origin errors carry a `<Provider>Exception` token in the message (example shape "litellm.RateLimitError: RateLimitError: OpenAIException - ..."); gateway routing failures begin "No deployments available for selected model" or "There are no healthy deployments for this model." — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)
- Headers: `x-litellm-call-id` on failures after authentication; `x-litellm-key-rpm-limit`, `x-litellm-key-max-budget`, `x-litellm-key-spend` on most post-auth failures; `x-litellm-timeout` when a deployment was reached. `x-ratelimit-*`, `llm_provider-*`, `x-litellm-attempted-retries` and `x-litellm-attempted-fallbacks` appear on successful responses only. — [LiteLLM error reference](https://docs.litellm.ai/docs/proxy/error_reference)
- Status mapping: 400 BadRequest / UnsupportedParams / ContextWindowExceeded / ContentPolicyViolation; 401 Authentication; 402 PaymentRequired; 403 PermissionDenied; 404 NotFound (invalid model); 408 Timeout; 422 UnprocessableEntity; 429 RateLimit; 500 APIConnection / APIError; 503 ServiceUnavailable. `BudgetExceededError` has no status in this table (the error reference gives 429). — [LiteLLM exception mapping](https://docs.litellm.ai/docs/exception_mapping)
- The exception-mapping page is internally inconsistent on whether ContextWindowExceededError derives from BadRequestError or the deprecated InvalidRequestError. — [LiteLLM exception mapping](https://docs.litellm.ai/docs/exception_mapping)

### Inferences
Client handling table (server-side route, my design from the above):

| Signal | Meaning | Action |
|---|---|---|
| 429 and `error.type === "budget_exceeded"` | Key budget spent | Do not retry. Set a short-lived "budget exhausted" flag in Redis so later visitors skip the live path immediately. Serve recorded demo plus deterministic facts with a clear banner. |
| 429 and `error.type === "throttling_error"` or `retry-after` present | Gateway rate limit | Wait `retry-after` seconds if it fits in the remaining run deadline (cap about 10 s), retry once; otherwise degrade that agent. Check `rate_limit_type`: `concurrent_requests` means lower specialist parallelism. |
| 429 without gateway headers | Provider rate limit | One retry with jittered backoff, then degrade. |
| 400 with unsupported-parameter message | `response_format` or another param rejected | Resend without the parameter; remember per model. |
| 400 context window | Input too large | Trim the fact table and retry once; this is a bug to fix in the collector trimming. |
| 400 content policy | Page content tripped a filter | Skip that agent with a neutral note; do not retry. |
| 401 / 403 / 404 | Bad key or model name | Configuration fault. Fail fast to the recorded demo and record the error. |
| 408 / 500 / 503 / "No deployments available" | Transient or routing | One retry, then degrade. |

- Detect on `error.type` first and fall back to a message substring ("Budget has been exceeded") because `type` can be null in some error shapes (the exception-mapping example shows null `type`).
- Never forward the raw `error.message` to the browser: it contains the key alias and a masked key fragment plus spend figures. Map to a small set of user-facing states.
- Specialists run in parallel, so 5 simultaneous calls can trip an RPM or `concurrent_requests` limit that a sequential pipeline would not. Read `x-litellm-key-rpm-limit` once during setup and size a small concurrency limiter (for example 2-3 at a time) accordingly.
- Read `x-litellm-key-spend` and `x-litellm-key-max-budget` when they are present and store the latest values; a private status page showing remaining budget during the judging weeks costs nothing extra.
- Log `x-litellm-call-id` with each failure; it is the only handle for asking the gateway operator about a failed call.

### Gaps
- The error reference gives no sample messages for TPM, team/user-level limits or max-parallel-requests; confirm exact text against a live response.
- Whether `x-litellm-key-spend` / `x-litellm-key-max-budget` are also returned on successful responses (which would allow proactive budget tracking) was not confirmed.
- Streaming error behaviour (errors arriving mid-stream as an SSE chunk after a 200 status) was not researched; using non-streaming calls for JSON agents avoids the question.
- The hackathon gateway's LiteLLM version and configuration (fallbacks, `drop_params`, budget reset period, whether the budget is per key or shared across the team) are unknown and may change these behaviours.
