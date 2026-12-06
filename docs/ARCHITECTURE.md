# RAU — technical architecture

How the repository is structured and which technologies run where. Product intent lives in `PROJECT.md`; decisions in `DECISIONS.md`; current progress in `STATUS.md`.

## Monorepo

```
apps/
  mobile/          Expo + React Native app (active)
  web/             Next.js + HeroUI web (stub only)
packages/
  shared/          @rau/shared — platform-agnostic types/constants
docs/              Project documentation (this folder)
```

Package manager: **npm workspaces** (`apps/*`, `packages/*`). No Turborepo/Nx.

Official basis: [Expo monorepos](https://docs.expo.dev/guides/monorepos/).

## Mobile stack (`apps/mobile`)

| Layer | Choice |
| --- | --- |
| Framework | Expo SDK **58** (React Native 0.88, React 19.3) |
| Language | TypeScript strict |
| Routing | Expo Router (`src/app/` routes only) |
| Cross-platform UI | HeroUI Native + Uniwind (Tailwind CSS v4) |
| Native OS controls | `@expo/ui` (prefer **universal** imports) |
| Dev readiness | `expo-dev-client` installed; EAS profiles in `eas.json` (unused until consented) |
| Styling entry | `global.css` + `metro.config.js` (`withUniwindConfig`) |

### Source layout (mobile)

```
apps/mobile/src/
  app/           # Expo Router routes only
  screens/       # Screen bodies
  components/    # Shared mobile UI
  features/      # Future domain modules
  hooks/
  services/      # Future integrations (Supabase later)
  theme/
  constants/
  types/
  utils/
```

Root providers: `GestureHandlerRootView` → `SafeAreaProvider` → `HeroUINativeProvider` → Router `Stack`.

## Shared package

`@rau/shared` exports app identity constants and shared types. It must stay free of React Native, Next.js, and HeroUI imports so both apps can depend on it later.

## Web (planned)

`apps/web` is a placeholder. When built: Next.js + **HeroUI (web)**, consuming `@rau/shared`. Do not use HeroUI Native on web.

## Backend (planned)

Supabase will be the shared backend for mobile and web. **Not installed or configured** in the foundation.

## Expo Go vs Development Build

| Capability | Expo Go | Development Build |
| --- | --- | --- |
| HeroUI Native (JS UI + listed peers) | Yes | Yes |
| Uniwind / Tailwind `className` | Yes | Yes |
| Expo Router | Yes | Yes |
| `@expo/ui` **universal** (`Host`, `Switch`, …) | Yes (SDK 56+) | Yes |
| `@expo/ui/swift-ui` | Yes (iOS; in Go on SDK 58) | Yes |
| `@expo/ui/jetpack-compose` | Yes (Android; in Go on SDK 58) | Yes |
| `expo-dev-client` launcher / custom native modules | No | Yes |
| Native modules **not** shipped in Expo Go | No | Yes |
| Config plugins / custom native code | No | Yes |

**Stack Lab** (home screen) uses HeroUI Native + universal `@expo/ui` only → intended to run in **Expo Go**.

Because `expo-dev-client` is a dependency, CLI defaults toward a Dev Client. Mobile scripts force Expo Go with `--go` (`npm run mobile` / `npm run mobile:tunnel`).

Phone runbook: `DEVICE_TESTING.md`.

## Quality gates

From repo root: `npm run typecheck`, `npm run lint`, `npm run doctor` (mobile `expo-doctor`).
