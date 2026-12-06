# Device testing (phone)

Operational runbook for opening **`apps/mobile`** on a physical device from the cloud or a laptop. Status snapshot: `STATUS.md`. Capability matrix: `ARCHITECTURE.md`.

## Prefer Expo Go

Prototype tabs + HeroUI Native (and Stack Lab’s universal `@expo/ui`) run in **Expo Go**. Mobile scripts force `--go` so QR codes do not target a missing Dev Client.

## From this cloud VM (user has no local Node)

1. An agent (or you in a cloud terminal) runs from the **repo root**:

```bash
npm install
npm run mobile:tunnel
```

2. Scan the printed QR with the phone camera (iOS) or Expo Go (Android), **or** open the printed `exp://…` / Expo deep link.

3. You should see the prototype tab bar (**Главная**, **Расписание**, **Сообщество**, **Профиль**).

### Tunnel notes

- Default Expo tunnel provider may require `npx expo login`.
- This repo installs `@expo/ngrok` as **`expo-cloudflared`** (Cloudflare Quick Tunnel) so `--tunnel` works **without** an Expo/ngrok account — free, ephemeral `*.trycloudflare.com` URL.
- LAN mode (`npm run mobile`) will not reach a phone from a cloud VM.

### If the tunnel fails

| Failure | Reason | Cheapest fix |
| --- | --- | --- |
| “not logged in” / signed tunnel URL | Expo account tunnel without login | Use Cloudflare-backed `@expo/ngrok` alias (already configured) or `npx expo login` |
| Interactive install prompt for `@expo/ngrok` | Package missing in non-interactive CI | Ensure the alias dependency is installed (`npm install`) |
| Expo Go SDK mismatch | Phone Expo Go ≠ project SDK 58 | Update Expo Go from the store, or approve a Development Build |

## Development Build (later)

Needed when adding native modules outside Expo Go. Config is ready (`expo-dev-client`, `eas.json`). **Do not** run paid `eas build` without explicit consent. Free path: local `npx expo run:android` / `run:ios` on a machine with native toolchains.
