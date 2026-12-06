# RAU — project status

Snapshot of what exists **now**. Update whenever project state changes.

- Product intent → `PROJECT.md`
- How it works → `ARCHITECTURE.md`
- Why → `DECISIONS.md`
- Phone steps → `DEVICE_TESTING.md`

## Current phase

**Interactive UI prototype (mobile)** on branch `feat/interactive-ui-prototype` — local mocks, four tabs, light/dark. Not merged to `main` yet.

## Done

- npm workspaces: `apps/mobile`, `apps/web` stub, `packages/shared`
- Expo SDK 58 + Expo Router + HeroUI Native 1.1.1 + Uniwind + `@expo/ui`
- Stack Lab verification screen (file retained under `screens/stack-lab`)
- Strict TypeScript, ESLint, Prettier; agent skills + Cursor rules
- `expo-dev-client` + `eas.json` prepared (no paid builds)
- Mobile scripts force `--go`; cloud tunnel via Cloudflare (`expo-cloudflared`)
- **Physical Android (foundation):** accepted on `main`
- Interactive prototype: Native Tabs (Главная / Расписание / Сообщество / Профиль), RU mocks, Dialogs, detail routes, theme system/light/dark, local reactions & profile edit
- `expo-symbols` installed so NativeTabs `md` icons resolve on Android Expo Go

## Device testing

| Platform | Status |
| --- | --- |
| Android (physical, Expo Go) | Foundation **passed**; prototype retest via cloud tunnel QR (agent did not claim physical verification of this phase) |
| iOS (physical) | **Not yet** |

## Not done / deferred

- iOS physical verification
- Backend / Supabase / auth / API
- HeroUI BottomSheet + TrueSheet peer
- Next.js web scaffold
- Paid EAS Development Builds (needs consent)
- RAU Pro

## Last verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | pass (prototype) |
| `npm run lint` | pass (prototype) |
| `npm run doctor` | pass 20/20 (prototype) |
| Physical Android (prototype) | pending user retest |
| Physical iOS | pending |

## PR

- Foundation: https://github.com/serenofaber/rau/pull/1 — merged
- Prototype: https://github.com/serenofaber/rau/pull/2 — open on `feat/interactive-ui-prototype` (do not merge until accepted)
