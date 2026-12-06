import type { ReactNode } from 'react';
import { ScrollView, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenScrollProps = ScrollViewProps & {
  children: ReactNode;
  /** Extra top padding beyond safe area (headers from nested Stack already account for insets). */
  withTopInset?: boolean;
  contentClassName?: string;
};

/**
 * Shared scroll shell: background token, safe-area padding, keyboard-friendly defaults.
 */
export function ScreenScroll({
  children,
  withTopInset = true,
  contentContainerStyle,
  contentClassName,
  ...props
}: ScreenScrollProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-background"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={[
        {
          paddingTop: withTopInset ? insets.top + 16 : 16,
          paddingBottom: insets.bottom + 28,
          paddingHorizontal: 20,
          gap: 20,
        },
        contentContainerStyle,
      ]}
      {...props}
    >
      <View className={contentClassName ?? 'gap-5'}>{children}</View>
    </ScrollView>
  );
}
