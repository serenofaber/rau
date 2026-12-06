# RAU architecture

Technical foundation for the RAU university super-app as a **single GitHub monorepo**.

## Goals

- Scalable Expo mobile app now; Next.js web later in the same repo.
- Share domain types / logic without sharing UI component trees.
- Strict TypeScript, linting, and formatting from day one.
- Clear path from Expo Go → Development Builds → store releases.
- Backend (Supabase) reserved for a later phase — **not** installed.

## Monorepo

```
apps/
  mobile/              # Expo SDK 58 — implemented
  web/                 # Next.js + HeroUI web — stub only
packages/
  shared/              # @rau/shared — platform-agnostic code
docs/
AGENTS.md
package.json           # npm workspaces: apps/*, packages/*
```

Tooling: **npm workspaces** only (official Expo monorepo setup). Turborepo / Nx are deferred until multi-app CI complexity warrants them.

Reference: https://docs.expo.dev/guides/monorepos/

## Stack

| Concern | Decision | Notes |
| --- | --- | --- |
| Mobile framework | **Expo SDK 58** | RN 0.88, React 19.3 |
| Mobile navigation | **Expo Router** | `apps/mobile/src/app/` |
| Mobile UI | **HeroUI Native** + **Uniwind** | Tailwind CSS v4 |
| Native OS controls | **`@expo/ui`** | Universal API first |
| Web (later) | **Next.js + HeroUI (web)** | Stub in `apps/web` |
| Shared code | **`@rau/shared`** | No UI libraries |
| Dev client readiness | **`expo-dev-client`** + `eas.json` | No paid EAS builds without consent |
| Backend | **Supabase (later)** | Shared by mobile + web; not wired yet |
| Source control | **GitHub** | `github.com/serenofaber/rau` |

### Versions (foundation lock)

See `apps/mobile/package.json` and `packages/shared/package.json` before upgrading.

## Platform UI strategy

Mobile and web share **visual identity** (brand, spacing language, copy, domain models) but **not** the same component library:

- Mobile → HeroUI Native (Uniwind)
- Web → HeroUI React / web
- Tokens / constants / API types → `@rau/shared` (and future token packages if needed)

Do not import `heroui-native` into web or `@heroui/react` into mobile.

## Mobile folder structure

```
apps/mobile/
  src/
    app/                 # Routes only
    screens/
    components/
    features/            # Domain modules (future)
    hooks/
    services/            # Integrations (Supabase later)
    theme/
    constants/
    types/
    utils/
  app.config.ts
  global.css
  metro.config.js        # Uniwind wrapper; Expo auto-handles monorepo Metro
  eas.json
```

## Architectural decisions (ADRs)

### ADR-001 — npm workspaces monorepo

**Decision:** Single repo with `apps/*` + `packages/*` workspaces.

**Why:** Official Expo guidance; lowest complexity for Expo + future Next.js.

### ADR-002 — Expo managed workflow + CNG

**Decision:** Managed Expo; do not commit `ios/` / `android/` unless forced later.

### ADR-003 — HeroUI Native + Uniwind on mobile

**Decision:** HeroUI Native for product UI; Uniwind for Tailwind v4. No NativeWind.

### ADR-004 — Expo UI for system-native controls

**Decision:** Prefer `@expo/ui` universal components; platform subpaths only when needed.

### ADR-005 — Expo Go first, Dev Client configured

**Decision:** Develop in Expo Go while compatible; keep Dev Client / EAS profiles ready without triggering paid builds.

### ADR-006 — Supabase deferred

**Decision:** No Supabase client or DB in this foundation. Shared backend will serve both apps later.

### ADR-007 — Web stub, not scaffolded

**Decision:** `apps/web` is documentation + package placeholder only until Next.js work is scoped.

### ADR-008 — Minimal `@rau/shared`

**Decision:** One shared package for constants/types now. Split packages only when real boundaries appear.

### ADR-009 — Strict quality gates

**Decision:** Workspace `typecheck` / `lint` scripts; Prettier at repo root.

## Runtime composition (mobile)

Root layout (`apps/mobile/src/app/_layout.tsx`):

1. `GestureHandlerRootView`
2. `SafeAreaProvider`
3. `HeroUINativeProvider`
4. Expo Router `Stack`
5. `global.css` imported in the root layout

## Stack lab

Home route renders `StackLabScreen` — verifies HeroUI Native + Expo UI + `@rau/shared` imports. Not a product feature.

## Related docs

- [Device testing](./DEVICE_TESTING.md)
- Root [AGENTS.md](../AGENTS.md)
- [apps/web README](../apps/web/README.md)
- [packages/shared README](../packages/shared/README.md)
