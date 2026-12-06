import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Uniwind } from 'uniwind';

import type { ReactionKey } from '@/data/mocks';

export type ThemePreference = 'system' | 'light' | 'dark';

type ReactionState = Record<string, Partial<Record<ReactionKey, boolean>>>;

type AppSettingsContextValue = {
  themePreference: ThemePreference;
  setThemePreference: (value: ThemePreference) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (value: boolean) => void;
  displayName: string;
  setDisplayName: (value: string) => void;
  reactions: ReactionState;
  toggleReaction: (postId: string, key: ReactionKey) => void;
  hasReaction: (postId: string, key: ReactionKey) => boolean;
};

const AppSettingsContext = createContext<AppSettingsContextValue | null>(null);

const THEME_LABELS: Record<ThemePreference, string> = {
  system: 'Как в системе',
  light: 'Светлая',
  dark: 'Тёмная',
};

export function themePreferenceLabel(value: ThemePreference): string {
  return THEME_LABELS[value];
}

export function AppSettingsProvider({
  children,
  initialDisplayName,
}: {
  children: ReactNode;
  initialDisplayName: string;
}) {
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>('system');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [reactions, setReactions] = useState<ReactionState>({});

  useEffect(() => {
    Uniwind.setTheme(themePreference);
  }, [themePreference]);

  const setThemePreference = useCallback((value: ThemePreference) => {
    setThemePreferenceState(value);
  }, []);

  const toggleReaction = useCallback((postId: string, key: ReactionKey) => {
    setReactions((prev) => {
      const post = prev[postId] ?? {};
      const nextValue = !post[key];
      return {
        ...prev,
        [postId]: {
          ...post,
          [key]: nextValue,
        },
      };
    });
  }, []);

  const hasReaction = useCallback(
    (postId: string, key: ReactionKey) => Boolean(reactions[postId]?.[key]),
    [reactions],
  );

  const value = useMemo(
    () => ({
      themePreference,
      setThemePreference,
      notificationsEnabled,
      setNotificationsEnabled,
      displayName,
      setDisplayName,
      reactions,
      toggleReaction,
      hasReaction,
    }),
    [
      themePreference,
      setThemePreference,
      notificationsEnabled,
      displayName,
      reactions,
      toggleReaction,
      hasReaction,
    ],
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings(): AppSettingsContextValue {
  const context = useContext(AppSettingsContext);
  if (!context) {
    throw new Error('useAppSettings must be used within AppSettingsProvider');
  }
  return context;
}
