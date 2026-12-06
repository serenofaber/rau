import { Host, Switch as ExpoSwitch, Text as ExpoText, Column } from '@expo/ui';
import { Button, Card, Chip } from 'heroui-native';
import { useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_NAME, APP_TAGLINE } from '@rau/shared';

import { getPlatformKind } from '@/utils/platform';

/**
 * Minimal stack verification screen — not a product feature.
 * Confirms HeroUI Native + Expo UI mount together in this Expo Router app.
 */
export function StackLabScreen() {
  const insets = useSafeAreaInsets();
  const [nativeToggle, setNativeToggle] = useState(false);
  const [pressCount, setPressCount] = useState(0);
  const platform = getPlatformKind();

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingTop: insets.top + 24,
        paddingBottom: insets.bottom + 32,
        paddingHorizontal: 20,
        gap: 20,
      }}
    >
      <View className="gap-2">
        <Text className="text-4xl font-bold text-foreground tracking-tight">{APP_NAME}</Text>
        <Text className="text-base text-muted">{APP_TAGLINE}</Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          <Chip size="sm" variant="soft">
            <Chip.Label>Expo SDK 58</Chip.Label>
          </Chip>
          <Chip size="sm" variant="soft">
            <Chip.Label>HeroUI Native</Chip.Label>
          </Chip>
          <Chip size="sm" variant="soft">
            <Chip.Label>Expo UI</Chip.Label>
          </Chip>
        </View>
      </View>

      <Card className="p-4 gap-3">
        <Card.Body className="gap-2">
          <Text className="text-lg font-semibold text-foreground">HeroUI Native</Text>
          <Text className="text-sm text-muted">
            Cross-platform UI primitives via Uniwind. Press to verify gesture + press feedback.
          </Text>
          <Button
            variant="primary"
            onPress={() => {
              setPressCount((count) => count + 1);
            }}
          >
            <Button.Label>Pressed {pressCount} times</Button.Label>
          </Button>
          <Button variant="secondary">
            <Button.Label>Secondary action</Button.Label>
          </Button>
        </Card.Body>
      </Card>

      <Card className="p-4 gap-3">
        <Card.Body className="gap-3">
          <Text className="text-lg font-semibold text-foreground">Expo UI (universal)</Text>
          <Text className="text-sm text-muted">
            Native SwiftUI / Jetpack Compose controls through `@expo/ui`. Universal components work
            in Expo Go on SDK 56+. Platform: {platform} ({Platform.OS}).
          </Text>
          <Host matchContents style={{ minHeight: 72 }}>
            <Column spacing={12}>
              <ExpoText>Native switch via Expo UI</ExpoText>
              <ExpoSwitch
                value={nativeToggle}
                onValueChange={setNativeToggle}
                label={nativeToggle ? 'On' : 'Off'}
              />
            </Column>
          </Host>
          <Text className="text-sm text-muted">
            Toggle state (React): {nativeToggle ? 'on' : 'off'}
          </Text>
        </Card.Body>
      </Card>

      <Text className="text-xs text-muted text-center">
        Foundation only — monorepo apps/mobile. See docs/ARCHITECTURE.md.
      </Text>
    </ScrollView>
  );
}
