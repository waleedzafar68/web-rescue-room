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

```sh
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` with your own values. It is ignored by git and must never be committed. On Vercel, set the same variables in the project settings.

## Documents

- `docs/PLAN.md`: the implementation plan, including what was borrowed from prior work and why
- `docs/research/`: the research behind the plan, with sources
- `docs/exemplars/`: the ten category playbooks used by the benchmark coach

## Status

Under construction during the competition weekend.

## Licence and credits

See `THIRD_PARTY_NOTICES.md` for the open-source work this project borrows from.
