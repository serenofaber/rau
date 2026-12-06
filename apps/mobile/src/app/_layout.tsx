import { Stack, ThemeProvider, DarkTheme, DefaultTheme } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { HeroUINativeProvider } from 'heroui-native';
import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

import { AppSettingsProvider } from '@/context/app-settings';
import { MOCK_PROFILE } from '@/data/mocks';

import '../../global.css';

function NavigationChrome({ children }: { children: ReactNode }) {
  const { theme } = useUniwind();

  return (
    <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      {children}
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HeroUINativeProvider>
          <AppSettingsProvider initialDisplayName={MOCK_PROFILE.fullName}>
            <NavigationChrome>
              <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="lesson/[id]"
                  options={{
                    title: 'Занятие',
                    headerBackTitle: 'Назад',
                  }}
                />
                <Stack.Screen
                  name="post/[id]"
                  options={{
                    title: 'Публикация',
                    headerBackTitle: 'Назад',
                  }}
                />
              </Stack>
            </NavigationChrome>
          </AppSettingsProvider>
        </HeroUINativeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
