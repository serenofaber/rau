import { Host, Switch as ExpoSwitch } from '@expo/ui';
import { Button, Card, Chip } from 'heroui-native';
import { useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_NAME, APP_TAGLINE } from '@rau/shared';

import { getPlatformKind } from '@/utils/platform';

/**
 * Minimal stack verification screen — not a product feature.
 * Confirms HeroUI Native + Expo UI mount together in this Expo Router app.
 *
 * Control intent on this screen:
 * - Primary HeroUI Button: increments pressCount (interactive test).
 * - Secondary HeroUI Button: no onPress — visual variant only.
 * - Chips: non-interactive labels.
 * - Expo UI Switch: toggles nativeToggle (interactive test).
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
            Cross-platform UI primitives via Uniwind. Primary button increments a counter; secondary
            is visual-only (no action).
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
            <Button.Label>Secondary (no action)</Button.Label>
          </Button>
        </Card.Body>
      </Card>

      <Card className="p-4 gap-3">
        <Card.Body className="gap-3">
          <Text className="text-lg font-semibold text-foreground">Expo UI (universal)</Text>
          <Text className="text-sm text-muted">
            Native controls via `@expo/ui`. Platform: {platform} ({Platform.OS}). Host follows the
            documented RN ScrollView pattern (matchContents + unlabeled Switch).
          </Text>
          {/*
            Official Host docs: inside RN ScrollView/View, wrap Switch in its own Host.
            Basic Switch example: Host matchContents + Switch value/onValueChange (no label).
            Android labeled Switch disables Compose onCheckedChange and relies on Row toggleable,
            which needs matchContents={{ vertical: true }} + width 100% — we use the basic pattern.
          */}
          <View className="flex-row items-center justify-between gap-3 py-1">
            <Text className="flex-1 text-sm text-foreground">
              Native switch ({nativeToggle ? 'on' : 'off'})
            </Text>
            <Host matchContents>
              <ExpoSwitch value={nativeToggle} onValueChange={setNativeToggle} />
            </Host>
          </View>
        </Card.Body>
      </Card>

      <Text className="text-xs text-muted text-center">
        Foundation only — monorepo apps/mobile. See docs/ARCHITECTURE.md.
      </Text>
    </ScrollView>
  );
}
