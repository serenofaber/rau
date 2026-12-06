# RAU — decisions

Architectural decisions and rationale. Keep entries short; link out for long how-tos.

## ADR-001 — npm workspaces monorepo

**Decision:** Single GitHub repo with `apps/*` + `packages/*` npm workspaces. No Turborepo/Nx yet.

**Why:** Matches [Expo monorepo guidance](https://docs.expo.dev/guides/monorepos/) with the least tooling. Add a task runner only when multi-app CI needs it.

## ADR-002 — Expo managed workflow + CNG

**Decision:** Managed Expo; do not commit `ios/` / `android/` unless forced later.

**Why:** Config plugins + Continuous Native Generation keep agents and CI simpler.

## ADR-003 — HeroUI Native + Uniwind on mobile

**Decision:** HeroUI Native for product UI; Uniwind for Tailwind v4. Do not add NativeWind.

**Why:** Official free library with Agent Skills; Uniwind is the supported styling engine. Dual Tailwind runtimes would add risk.

## ADR-004 — Expo UI for system-native controls

**Decision:** Prefer `@expo/ui` **universal** APIs. Use `swift-ui` / `jetpack-compose` subpaths only when universal is insufficient, isolated in platform files under `components/` (never under route files).

**Why:** Native OS feel without maintaining two full UI trees by default. On SDK 58, universal and platform layers are included in Expo Go.

## ADR-005 — Expo Go for foundation; Dev Client configured

**Decision:** Verify the foundation in Expo Go (`--go`). Keep `expo-dev-client` + `eas.json` ready. Do **not** run paid EAS builds without explicit consent.

**Why:** Zero-cost phone testing from the cloud. Dev Client is the next step when custom native modules appear.

## ADR-006 — Supabase deferred

**Decision:** No Supabase JS client, env, or schema yet.

**Why:** Explicit scope. `apps/mobile/src/services/` and future shared clients remain reserved.

## ADR-007 — Web stub only

**Decision:** `apps/web` is README + package placeholder until Next.js work is scoped.

**Why:** Avoid premature scaffolding and dependency drift.

## ADR-008 — Minimal `@rau/shared`

**Decision:** One shared package for constants/types now. Split packages when real boundaries appear.

**Why:** Prevents premature abstraction while proving workspace linking.

## ADR-009 — Force `--go` in mobile scripts

**Decision:** `expo start` scripts include `--go` because `expo-dev-client` would otherwise become the default launch target.

**Why:** Avoid QR codes that open a missing Dev Client instead of Expo Go.

## ADR-010 — Documentation set

**Decision:** Maintain four living docs — `PROJECT.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `STATUS.md` — without duplicating content across them. Phone runbook stays in `DEVICE_TESTING.md`.

**Why:** Clear ownership of product vs architecture vs decisions vs status for humans and agents (`AGENTS.md` requires updates).

## ADR-011 — Expo Router Native Tabs for prototype chrome

**Decision:** Use experimental `expo-router/native-tabs` with SF Symbols + Material Symbols for the four Russian-labelled tabs.

**Why:** Platform-standard bottom tabs and icons without a custom tab bar or extra icon library. Matches the “experimental” navigation ask.

## ADR-012 — Dialog / detail screens instead of BottomSheet

**Decision:** Use HeroUI Dialog and stack detail routes for overlays. Do not add `@lodev09/react-native-true-sheet` for this prototype.

**Why:** BottomSheet’s TrueSheet peer is optional and would expand native surface area; Dialog + Stack keep Expo Go simple.

## ADR-013 — Local RU mocks separated from UI

**Decision:** Place prototype data under `apps/mobile/src/data/mocks/` with thin screen imports; local React state/context for theme, notifications toggle, name edit, and reactions.

**Why:** Keeps UI readable without premature repositories/services while proving interactivity without a backend.
