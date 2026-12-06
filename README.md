# RAU

University super-app monorepo — **mobile foundation now**, web later.

## Structure

```
apps/mobile   Expo + HeroUI Native + Expo UI
apps/web      Next.js + HeroUI (stub)
packages/shared   @rau/shared (types / constants)
```

## Quick start (mobile)

```bash
npm install
npm run mobile
# from a cloud VM / different network than your phone:
npm run mobile:tunnel
```

Open in **Expo Go** (scan QR). You should see the Stack Lab verification screen.

More: [docs/DEVICE_TESTING.md](docs/DEVICE_TESTING.md).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run mobile` | Expo Dev Server |
| `npm run mobile:tunnel` | Expo with tunnel |
| `npm run typecheck` | TypeScript (all workspaces) |
| `npm run lint` | ESLint (workspaces that define it) |
| `npm run format` | Prettier |

## Docs

- [AGENTS.md](AGENTS.md) — AI agent instructions
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — monorepo & ADRs
- [docs/DEVICE_TESTING.md](docs/DEVICE_TESTING.md) — phone testing

## Status

Technical foundation only. No product features. Web app not scaffolded. Supabase not connected. Paid EAS builds not run without approval.
