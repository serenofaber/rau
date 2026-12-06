# RAU

University super-app monorepo — **mobile foundation now**, web later.

## Structure

```
apps/mobile        Expo + HeroUI Native + Expo UI
apps/web           Next.js + HeroUI (stub)
packages/shared    @rau/shared (types / constants)
```

## Docs

| Doc | Purpose |
| --- | --- |
| [docs/PROJECT.md](docs/PROJECT.md) | Product concept |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Technical architecture |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Decisions |
| [docs/STATUS.md](docs/STATUS.md) | Current status |
| [docs/DEVICE_TESTING.md](docs/DEVICE_TESTING.md) | Phone testing runbook |
| [AGENTS.md](AGENTS.md) | AI agent instructions |

## Quick start (mobile)

```bash
npm install
npm run mobile:tunnel   # Expo Go + Cloudflare tunnel (cloud-friendly)
```

Open the QR / `exps://` link in **Expo Go**. Details: [docs/DEVICE_TESTING.md](docs/DEVICE_TESTING.md).

## Status

Technical foundation only. No product features. Web not scaffolded. Supabase not connected. Paid EAS builds not run without approval.
