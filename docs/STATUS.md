# RAU — project status

Snapshot of what exists **now**. Update whenever foundation state changes.

- Product intent → `PROJECT.md`
- How it works → `ARCHITECTURE.md`
- Why → `DECISIONS.md`
- Phone steps → `DEVICE_TESTING.md`

## Current phase

**Technical foundation (mobile)** — PR #1 open, not merged. No product features.

## Done

- npm workspaces: `apps/mobile`, `apps/web` stub, `packages/shared`
- Expo SDK 58 + Expo Router + HeroUI Native + Uniwind + `@expo/ui`
- Stack Lab verification screen
- Strict TypeScript, ESLint, Prettier; agent skills + Cursor rules
- `expo-dev-client` + `eas.json` prepared (no paid builds)
- Mobile scripts force `--go`; cloud tunnel via Cloudflare (`expo-cloudflared`)
- **Fixed Expo UI Switch on Android** (see below)

## Stack Lab control intent

| Control | Action |
| --- | --- |
| Primary HeroUI Button | Increments press counter (interactive) |
| Secondary HeroUI Button | **No action** — visual variant only |
| Chips | Non-interactive labels |
| Expo UI Switch | Toggles React `nativeToggle` (interactive) |

## Expo UI Switch bug (Android / Expo Go)

**Symptom:** Switch thumb did not move; React state stayed `off`.

**Root cause:** Universal Switch on Android, when given a `label`, clears Compose `onCheckedChange` and relies on a Row `toggleable` modifier. Our Host used boolean `matchContents` (both axes) + nested `Column`/`Text` without the labeled-switch Host sizing from the docs (`matchContents={{ vertical: true }}` + `width: '100%'`), so touch/toggle never reached `onValueChange`.

**Fix:** Follow the official Host + basic Switch pattern inside RN ScrollView — RN label beside `<Host matchContents><Switch value onValueChange /></Host>` (unlabeled Switch so Android wires `onCheckedChange` directly). Still the same `@expo/ui` Switch component.

## Not done / deferred

- Product features / design system
- Next.js web scaffold
- Supabase / database
- Paid EAS Development Builds (needs consent)

## Last verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | pass (after Switch fix) |
| `npm run lint` | pass (after Switch fix) |
| Physical Android (user) | HeroUI primary OK; Switch was broken — fix pushed for retest |
| Cloud tunnel / QR | Live for retest — see agent report for current `exps://` + QR path |

## PR

- https://github.com/serenofaber/rau/pull/1
- Branch: `cursor/expo-technical-foundation-9d57`
