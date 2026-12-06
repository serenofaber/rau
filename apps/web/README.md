# `apps/web` (planned)

Next.js + **HeroUI (web)** application for RAU.

## Status

**Stub only.** Do not scaffold Next.js or install HeroUI web until that work is explicitly scoped.

## Planned role

- Campus web experience sharing backend (Supabase, later) and domain logic with mobile via `@rau/shared`
- Same visual identity / brand as mobile, implemented with **HeroUI for web** (not HeroUI Native)
- Connected in this monorepo under npm workspaces (`apps/*`, `packages/*`) per [Expo monorepo guidance](https://docs.expo.dev/guides/monorepos/)

## When implementing

1. Create the Next.js app in this folder (`create-next-app` or team-approved template).
2. Add HeroUI web per https://heroui.com/ (React / web package — not `heroui-native`).
3. Depend on `@rau/shared` with `"@rau/shared": "*"` (or `workspace:*`).
4. Document env / Supabase usage when backend work is approved — do not connect a database until then.

See root `docs/ARCHITECTURE.md`.
