import type { ExpoConfig, ConfigContext } from 'expo/config';

/**
 * App config for RAU.
 * Prefer config plugins + Continuous Native Generation over checked-in ios/android folders.
 * Do not run paid EAS cloud builds without explicit user consent.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'RAU',
  slug: 'rau',
  version: '0.1.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'rau',
  userInterfaceStyle: 'automatic',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.rau.app',
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#0B1220',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    package: 'com.rau.app',
    predictiveBackGestureEnabled: false,
    softwareKeyboardLayoutMode: 'resize',
  },
  web: {
    favicon: './assets/favicon.png',
    bundler: 'metro',
  },
  plugins: ['expo-router', 'expo-dev-client'],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    eas: {
      // Project ID is created later when the user links EAS — leave unset for now.
      projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID,
    },
  },
});
