# Web Rescue Room

Paste a website address and a panel of specialist agents audits it, argues about what to fix first, and hands back one repair plan: what to do now, next and later.

Built for the SSI Agent-A-Thon 2026.

## What it checks

| Room | What it looks at |
|---|---|
| Scout | What kind of site this is, from its own page signals |
| Searchability | Titles, descriptions, headings, canonical tags, robots.txt, sitemap, structured data |
| Speed | Google PageSpeed Insights lab results |
| Shield | Passive security: response headers, TLS, DNS, exposed key types in shipped scripts |
| Access | Accessibility audits from Lighthouse, with a static fallback |
| Relevance | Whether the page matches what the site says it is for |
| Content | Google's helpful-content questions, answered with quoted evidence |
| Text slop | Leftover chatbot text, template placeholders, generic copy that could belong to any competitor |
| Design slop | Builder defaults and the untouched "AI template" look, scored on default values, not taste |
| Benchmark coach | How the best five sites in the same category handle the same thing |
| Critic | Rules on conflicts between rooms, only where code detected a real conflict |
| Chair | One plan: at most three items now, then next and later |

Scores are always computed in code. Agents interpret evidence and argue; they never set a number. Every finding quotes the text, header or audit it came from. The slop rooms report what a page reads or looks like, never who or what wrote it.

## Boundaries

- Passive checks only. The app reads what any browser visit would see. It never scans ports, guesses paths, submits forms or tries a found key.
- Public or made-up data only.
- No exemplar site is fetched while the app runs. The category playbooks in `docs/exemplars/` are built offline.

## Running it locally

Needs Node 20 or later.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Every key is optional:

- With no keys at all the app still runs every audit in code-only mode: real measurements, scores computed in code and a plan ordered by code rules, with no AI debate.
- `LITELLM_BASE_URL`, `LITELLM_API_KEY` and `LITELLM_MODEL` turn on the AI specialists, the critic and the chair.
- `PSI_API_KEY` turns on Google's PageSpeed Insights lab results for Speed and Access. Without it those rooms say Google's data is unavailable and Access falls back to static checks.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` make the per-visitor limit, the daily AI cap and the result cache shared across instances. Without them they live in one instance's memory.
- `RECORDED_ONLY=1` serves only the recorded example and makes no live calls.

Fill in `.env.local` with your own values. It is ignored by git and must never be committed. On Vercel, set the same variables in the project settings.

Checks:

```sh
npx tsc --noEmit
npm run lint
npm test
npm run build
```

### Recording the example run

"Try the recorded example" replays a committed run from `src/data/recorded/`. Until a real run is recorded it replays `placeholder.json`, made-up data that the screen labels as a placeholder. To record a real run once the keys are set:

```sh
npm run dev
npm run record -- https://example.org
```

The second command runs the audit through the app's own `/api/audit` route, saves `src/data/recorded/<site>-<timestamp>.json` with a labelled banner, and regenerates `src/data/recorded/index.ts` so the newest real recording is the one replayed. Use `--base http://localhost:3123` if the app runs on another port. Run `npm test` afterwards: it checks every recording.

## Documents

- `docs/PLAN.md`: the implementation plan, including what was borrowed from prior work and why
- `docs/ARCHITECTURE.md`: the contracts every room codes against
- `docs/research/`: the research behind the plan, with sources
- `docs/exemplars/`: the ten category playbooks used by the benchmark coach

## Status

All twelve rooms are built and wired into one streamed run: Scout, Searchability, Speed, Shield, Access, Relevance, Content, the text and design slop detectors, the benchmark coach, the critic and the chair. The screen shows the repair plan as a triage tag (red now, yellow next, green later), the disagreements code found with the critic's rulings, and each specialist's score with its working and quoted evidence.

Verified on 28 November 2026, with no AI key and no PageSpeed key (code-only):

- Type checks, lint, the test suite and the production build pass.
- Full audits of six public sites of different types (a government portal, a software product, a publisher, a charity, an online shop and an AI-builder portfolio) each finished in 9 to 18 seconds, against a 240-second internal deadline.
- PageSpeed Insights unavailability degrades cleanly: Speed shows Google's data as unavailable and Access uses its static checks.
- Refused and unreachable addresses (a private address, an IP literal, a 404 page) end with a plain message and nothing scored.

Not yet verified:

- Any run with the AI gateway or a PageSpeed key. The AI paths are covered by tests with a fake model only, and the PageSpeed path only by a sample response.
- A deployment on Vercel, including the five-minute streamed response and the third-party lookups (DNS over HTTPS, hstspreload.org) from Vercel's network.
- The recorded example is still the made-up placeholder until a real run is recorded.

## Licence and credits

See `THIRD_PARTY_NOTICES.md` for the open-source work this project borrows from.
