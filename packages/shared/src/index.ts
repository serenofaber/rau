/**
 * @rau/shared — cross-platform primitives for RAU.
 *
 * Safe to import from apps/mobile (Expo) and future apps/web (Next.js).
 * Keep this package free of React Native / Next.js / HeroUI imports.
 * Platform UI stays in each app; shared code is types, constants, validation, API clients.
 */

export const APP_NAME = 'RAU' as const;

export const APP_TAGLINE = 'University mobile foundation' as const;

/**
 * Reserved for future shared domain types (user, schedule, campus, …).
 * Prefer adding named exports here over deep path imports until packages grow.
 */
export type PlatformTarget = 'mobile' | 'web';
