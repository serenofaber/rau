# `@rau/shared`

Minimal shared package for the RAU monorepo.

## Purpose

Code that both **mobile** (`apps/mobile`) and **web** (`apps/web`) can import:

- App identity constants
- Domain types
- Validation / business logic (later)
- API client helpers (later; Supabase client wiring is deferred)

## Non-goals

- No React Native components
- No HeroUI Native / HeroUI web components
- No Next.js or Expo Router code

Visual identity will be shared conceptually (tokens / brand), but UI primitives stay platform-specific.
