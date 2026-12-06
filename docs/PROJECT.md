# RAU — product concept

RAU is a university mobile super-app for iOS and Android (web later). This document captures product intent only — not implementation detail.

## Mission

Give students and staff one reliable place for campus life: schedules, news, services, and communication — with a native-feeling, calm UI.

## Principles

1. **Mobile-first.** Native iOS/Android quality beats desktop parity. Web follows later as a sibling app, not a port of RN Web.
2. **Foundation before features.** Ship architecture, tooling, and stack verification before product screens.
3. **Platform-appropriate UI.** Same brand and information architecture; different component libraries per platform (HeroUI Native on mobile, HeroUI web later).
4. **Shared domain, not shared widgets.** Types, validation, and API clients live in shared packages; visual components stay in each app.
5. **Honest scope.** No fake product features in the foundation. Backend (Supabase) and paid cloud builds wait for explicit approval.
6. **Reference, don’t clone.** Functional inspiration: [campusapp.ru](https://campusapp.ru/). Visual cues: HeroUI Native (premium minimal), Threads (hierarchy), Telegram (native OS feel).

## Out of scope (foundation)

- Product feature implementation
- Design-system token library beyond what’s required by HeroUI/Uniwind
- Web app scaffolding beyond a monorepo stub
- Database / Supabase wiring

See `STATUS.md` for what exists today and `ARCHITECTURE.md` for how it’s built.
