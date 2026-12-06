# RAU — project status

Snapshot of what exists **now**. Update whenever foundation state changes.

- Product intent → `PROJECT.md`
- How it works → `ARCHITECTURE.md`
- Why → `DECISIONS.md`
- Phone steps → `DEVICE_TESTING.md`

## Current phase

**Technical foundation (mobile)** — PR #1 open, not merged. No product features.

## Done

- npm workspaces: `apps/mobile`, `apps/web` stub, `packages/shared`
- Expo SDK 58 + Expo Router + HeroUI Native + Uniwind + `@expo/ui`
- Stack Lab verification screen
- Strict TypeScript, ESLint, Prettier; agent skills + Cursor rules
- `expo-dev-client` + `eas.json` prepared (no paid builds)
- Mobile scripts force `--go`; cloud tunnel via Cloudflare (`@expo/ngrok` → `expo-cloudflared`)

## Not done / deferred

- Product features / design system
- Next.js web scaffold
- Supabase / database
- Paid EAS Development Builds (needs consent)
- Expo account login (only needed for Expo’s *signed* tunnel provider; Cloudflare path works without it)

## Audit notes (latest)

- Removed unused direct deps: `@typescript-eslint/*`, unused `expo-system-ui`, duplicate mobile Prettier config/dep
- Kept `react-dom` / `react-native-web` (Expo Router / `@expo/ui` peers)
- Kept `expo-dev-client` for future Dev Client; launch forced to Expo Go with `--go`
- Version alignment: Expo 58.1.x, `@expo/ui` ~58.1.0, HeroUI Native 1.1.x, Uniwind 1.14.x — compatible per current docs
- SDK 58 docs mark `@expo/ui` universal + SwiftUI + Jetpack Compose as **Included in Expo Go**

## Last verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | pass |
| `npm run lint` | pass |
| `npm run doctor` | 20/20 pass |
| Cloud tunnel | Cloudflare Quick Tunnel up (`*.trycloudflare.com`) |
| QR / deep link | Generated under project media store |

## Live cloud session (ephemeral)

While the agent Metro process is running:

- Tunnel: `https://vocals-anti-dozens-soldiers.trycloudflare.com`
- Expo Go deep link: `exps://vocals-anti-dozens-soldiers.trycloudflare.com`
- QR: see coordinator media path in the latest agent report (URL changes each tunnel restart)

## PR

- https://github.com/serenofaber/rau/pull/1
- Branch: `cursor/expo-technical-foundation-9d57`
