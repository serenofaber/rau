/**
 * Design-token entry point.
 * Visual language is owned by HeroUI Native + Uniwind CSS variables.
 * Add app-specific semantic tokens here when product design lands.
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export type SpacingToken = keyof typeof spacing;
