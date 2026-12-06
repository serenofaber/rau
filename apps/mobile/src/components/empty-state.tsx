import { Surface } from 'heroui-native';
import { Text } from 'react-native';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Surface variant="secondary" className="items-center gap-2 rounded-2xl p-6">
      <Text className="text-base font-medium text-foreground">{title}</Text>
      <Text className="text-center text-sm text-muted">{description}</Text>
    </Surface>
  );
}
