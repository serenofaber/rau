# RAU — product concept

RAU is a university mobile super-app for iOS and Android (web later). This document captures product intent only — not implementation detail.

## Mission

Give students and staff one reliable place for campus life: schedules, news, services, and communication — with a native-feeling, calm UI.

## Principles

1. **Mobile-first.** Native iOS/Android quality beats desktop parity. Web follows later as a sibling app, not a port of RN Web.
2. **Foundation before features.** Ship architecture and tooling before product depth; the interactive prototype builds on that foundation with local mocks only.
3. **Platform-appropriate UI.** Same brand and information architecture; different component libraries per platform (HeroUI Native on mobile, HeroUI web later).
4. **Shared domain, not shared widgets.** Types, validation, and API clients live in shared packages; visual components stay in each app.
5. **Honest scope.** No fake backend. Auth, API, database, and paid cloud builds wait for explicit approval.
6. **Reference, don’t clone.** Functional inspiration: [campusapp.ru](https://campusapp.ru/). Visual cues: HeroUI Native (premium minimal), Threads (hierarchy), Telegram / Discord (native OS feel for communication).

## Current product surface (prototype)

Interactive mobile prototype with four tabs: **Главная**, **Расписание**, **Сообщество**, **Профиль**. Data is local Russian-language mocks. No RAU Pro, server, or auth.

## Out of scope (for now)

- Design-system token library beyond HeroUI Native / Uniwind defaults
- Web app scaffolding beyond a monorepo stub
- Database / Supabase wiring
- Paid EAS builds without consent

See `STATUS.md` for what exists today and `ARCHITECTURE.md` for how it’s built.
