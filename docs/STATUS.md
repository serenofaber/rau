# RAU — project status

Snapshot of what exists **now**. Update whenever foundation state changes.

- Product intent → `PROJECT.md`
- How it works → `ARCHITECTURE.md`
- Why → `DECISIONS.md`
- Phone steps → `DEVICE_TESTING.md`

## Current phase

**Technical foundation (mobile) — accepted and on `main`.** No product features started.

## Done

- npm workspaces: `apps/mobile`, `apps/web` stub, `packages/shared`
- Expo SDK 58 + Expo Router + HeroUI Native + Uniwind + `@expo/ui`
- Stack Lab verification screen
- Strict TypeScript, ESLint, Prettier; agent skills + Cursor rules
- `expo-dev-client` + `eas.json` prepared (no paid builds)
- Mobile scripts force `--go`; cloud tunnel via Cloudflare (`expo-cloudflared`)
- Expo UI Switch fixed for Android Host pattern
- **Physical Android (Expo Go + cloud tunnel):** HeroUI primary button, Expo UI Switch, and other interactive Stack Lab controls verified OK by user

## Device testing

| Platform | Status |
| --- | --- |
| Android (physical, Expo Go) | **Passed** — foundation accepted |
| iOS (physical) | **Not yet** — verify later on a device |

## Stack Lab control intent

| Control | Action |
| --- | --- |
| Primary HeroUI Button | Increments press counter (interactive) |
| Secondary HeroUI Button | **No action** — visual variant only |
| Chips | Non-interactive labels |
| Expo UI Switch | Toggles React `nativeToggle` (interactive) |

## Expo UI Switch bug (resolved)

**Symptom:** On Android, Switch thumb did not move; React state stayed `off`.

**Root cause:** Labeled universal Switch on Android clears Compose `onCheckedChange` and relies on Row `toggleable`; incorrect Host `matchContents` / nesting prevented `onValueChange`.

**Fix:** Official RN ScrollView + `Host matchContents` + unlabeled `Switch` pattern.

## Not done / deferred

- iOS physical verification
- Product features / design system
- Next.js web scaffold
- Supabase / database
- Paid EAS Development Builds (needs consent)

## Last verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | pass (pre-merge) |
| `npm run lint` | pass (pre-merge) |
| `npm run doctor` | pass (pre-merge) |
| Physical Android | pass (user accepted) |
| Physical iOS | pending |

## PR

- https://github.com/serenofaber/rau/pull/1 — merged into `main` after acceptance
