# De-Slop

Detect and remove AI writing patterns. Built on the Stop Slop + Humanizer skill sets — 30 pattern types, before/after scoring, change tracking.

## Deploy to Vercel (3 steps)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import that repo
3. Hit Deploy — Vercel auto-detects Vite, no config needed

Done. Your app is live.

## Local dev

```bash
npm install
npm run dev
```

## How it works

Users paste their Anthropic API key (`sk-ant-...`) on first visit. It's stored in `localStorage` — never sent anywhere except directly to `api.anthropic.com`. No backend, no server, no data collected.

Get a key at [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys).

## Pattern coverage

30 pattern types from SKILL.md + SKILL_stopslop.md + structures.md + phrases.md + examples.md:

- Significance inflation · Promotional language · AI vocabulary
- Copula avoidance (serves as / functions as) · Negative parallelisms
- Rule of three · Em dashes · Throat-clearing openers
- Adverbs · Binary contrasts · Dramatic fragmentation
- False agency · Passive voice · Narrator-from-a-distance
- Meta-commentary · Vague declaratives · Business jargon
- Excessive hedging · Generic conclusions · Hyphenated pairs
- And more

## License

MIT
