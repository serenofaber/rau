# Device testing (phone)

How to open **RAU mobile** (`apps/mobile`) on a physical iPhone or Android device from this cloud environment.

## What works today

| Path | Status | Notes |
| --- | --- | --- |
| **Expo Go** + Metro | Preferred for foundation | HeroUI Native + **universal** `@expo/ui` on modern SDKs (56+). |
| **Development Build** (`expo-dev-client`) | Configured, not built | Profiles in `apps/mobile/eas.json`. **Do not** run paid EAS builds without consent. |
| **EAS Build (cloud)** | Deferred | Trigger only with user approval. |
| **Local native build** | Needs Mac (iOS) / Android SDK | `npx expo run:ios` / `run:android` from `apps/mobile`. |

## Prerequisites (your phone)

1. Install **Expo Go** (App Store / Play Store).
2. Reachability:
   - Same LAN → `npm run mobile`
   - Cloud agent / different network → `npm run mobile:tunnel`

## Steps from this cloud VM

From the **repo root**:

```bash
npm install
npm run mobile:tunnel
```

Or:

```bash
cd apps/mobile
npx expo start --tunnel
```

1. Wait for the Metro QR code / URL.
2. On the phone:
   - **iOS:** Camera → scan QR → open in Expo Go.
   - **Android:** Expo Go → Scan QR code.
3. You should see the **Stack Lab** screen (HeroUI + Expo UI + shared package name).

### Tunnel tips

- First tunnel run may install `@expo/ngrok` tooling.
- If the bundle fails, match Expo Go SDK to the project and retry with `--clear`.

### LAN tips

- Cloud VMs usually **cannot** reach your phone over LAN — use tunnel.

## When you outgrow Expo Go

Use a **Development Build** when adding native modules not in Expo Go.

Already configured under `apps/mobile`:

- `expo-dev-client`
- Config plugin in `app.config.ts`
- `eas.json` → `build.development.developmentClient: true`

**Consent required before:**

```bash
# DO NOT RUN unless the user explicitly approves paid EAS usage
cd apps/mobile
npx eas-cli@latest build --profile development --platform ios
npx eas-cli@latest build --profile development --platform android
```

## Verification checklist

- [ ] `npm run typecheck` passes (root)
- [ ] `npm run lint` passes (root / mobile)
- [ ] `npm run mobile` (or tunnel) serves the bundle
- [ ] Phone shows Stack Lab; HeroUI press works; Expo UI switch toggles

## References

- Expo monorepos: https://docs.expo.dev/guides/monorepos/
- Expo Go vs development builds: https://docs.expo.dev/develop/development-builds/introduction/
- Expo UI: https://docs.expo.dev/versions/latest/sdk/ui/
- HeroUI Native: https://heroui.com/docs/native/getting-started/quick-start
