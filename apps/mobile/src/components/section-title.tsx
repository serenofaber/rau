import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

export function SectionTitle({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <Text className="text-lg font-semibold text-foreground">{title}</Text>
      {action}
    </View>
  );
}
