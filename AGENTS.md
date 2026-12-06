# RAU — Agent instructions

This is the **RAU** university mobile/web super-app monorepo (Expo mobile now; Next.js web later). Prioritize mobile-first delivery, a clean monorepo, and shared domain code without premature abstractions.

## Monorepo layout

```
apps/
  mobile/     # Expo + React Native + HeroUI Native + Expo UI  ← implement here now
  web/        # Next.js + HeroUI (web) — stub only until scoped
packages/
  shared/     # @rau/shared — types, constants, future logic/API helpers (no UI)
docs/         # Architecture & device testing
```

npm workspaces (`apps/*`, `packages/*`) per [Expo monorepo guide](https://docs.expo.dev/guides/monorepos/). No Turborepo unless complexity later justifies it.

## Scope guardrails (non-negotiable)

- Build **technical foundation** and product features only when asked. Do not invent product features.
- **Do not** install, configure, or connect Supabase / a database unless explicitly requested.
- **Do not** run paid cloud builds (`eas build` on EAS servers) without **explicit user consent**.
- **Do not** scaffold `apps/web` beyond the stub until asked.
- Prefer free / official tooling only.
- Visual references (later UI): HeroUI Native (premium minimal), Threads (hierarchy), Telegram (native OS feel). Functional reference (later): https://campusapp.ru/

## Platform UI split

| Surface | UI library | Notes |
| --- | --- | --- |
| Mobile (`apps/mobile`) | **HeroUI Native** + Uniwind + `@expo/ui` | Implemented now |
| Web (`apps/web`) | **HeroUI (web / React)** | Later — not HeroUI Native |
| Shared (`packages/shared`) | None | Types, constants, validation, API clients — **no** UI components |

Mobile and web will share visual identity (brand / tokens / copy) via shared packages later, but use **platform-appropriate components**.

## Expo has changed — do not trust training data

1. Read the major version of `expo` in `apps/mobile/package.json`.
2. Fetch versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. Use https://docs.expo.dev/llms.txt as the index.

Also consult `.agents/skills/` (Expo, HeroUI Native, Uniwind).

## Stack (current)

| Layer | Choice |
| --- | --- |
| Monorepo | npm workspaces |
| Mobile | Expo SDK 58 + RN 0.88 + React 19 + Expo Router |
| Mobile UI | HeroUI Native + Uniwind (Tailwind v4) + `@expo/ui` |
| Shared | `@rau/shared` (TypeScript) |
| Web | Stub — Next.js + HeroUI web later |
| Backend | Supabase later — docs only |
| Source | GitHub (`serenofaber/rau`) |

See `docs/ARCHITECTURE.md` and `docs/DEVICE_TESTING.md`.

## Commands (from repo root)

```bash
npm install                 # install all workspaces
npm run mobile              # Expo Dev Server (apps/mobile)
npm run mobile:tunnel       # Expo Go + tunnel (cloud → phone)
npm run typecheck           # all workspaces with typecheck
npm run lint                # all workspaces with lint
npm run format              # Prettier (root)
npm run doctor              # expo-doctor for mobile
```

Inside mobile only:

```bash
cd apps/mobile
npx expo install <package>  # ALWAYS for Expo-related packages
npx expo start
```

Run **typecheck** and **lint** before declaring work done.

## Mobile app layout (`apps/mobile`)

```
apps/mobile/src/
  app/           # Expo Router routes ONLY
  screens/       # Screen bodies
  components/    # Shared reusable UI (mobile)
  features/      # Domain modules (future)
  hooks/
  services/      # Integrations (Supabase later) — stub folder
  theme/
  constants/
  types/
  utils/
```

- Routes are thin; screens hold UI.
- Prefer `@/` (mobile `src/`) and `@rau/shared` for cross-app code.
- Prefer granular `heroui-native/<component>` imports when optimizing bundles.

## UI rules (mobile)

- Default cross-platform chrome: **HeroUI Native**.
- Native system controls: prefer **`@expo/ui`** universal APIs first.
- Never put `@expo/ui/swift-ui` or `@expo/ui/jetpack-compose` in shared route files — use platform files under `components/`.
- Styling: Uniwind / Tailwind `className`. Do not add NativeWind.
- HeroUI Native is mobile-first; do not treat Expo web as a primary product target.

## Native / Expo Go vs Dev Client

- Universal `@expo/ui` works in **Expo Go** on SDK 56+.
- Keep `expo-dev-client` configured; **do not** run paid EAS Build without consent.
- Details: `docs/DEVICE_TESTING.md`.

## Git / PR hygiene

- Work on descriptive `cursor/...` feature branches.
- Do not merge unless the user asks.
- Never update git `user.name` / `user.email`.

## Durable docs (keep current)

Maintain these four without duplicating content across them:

| Doc | Owns |
| --- | --- |
| `docs/PROJECT.md` | Product concept & principles |
| `docs/ARCHITECTURE.md` | Technical structure, stack, Expo Go matrix |
| `docs/DECISIONS.md` | ADRs / rationale |
| `docs/STATUS.md` | Current phase, done/deferred, last verification |

Also keep `docs/DEVICE_TESTING.md` as the **phone runbook** (linked from STATUS; do not copy its steps into other docs).

**Rule:** Any change that alters product intent, architecture, decisions, or project state must update the matching doc(s) in the same PR/commit set.

| Other | Purpose |
| --- | --- |
| `.cursor/rules/*.mdc` | Cursor project rules |
| `.agents/skills/` | Vendor skills |
