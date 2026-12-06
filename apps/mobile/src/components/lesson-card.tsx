import { Card, Chip, PressableFeedback } from 'heroui-native';
import { Text, View } from 'react-native';

import { LESSON_KIND_LABEL, type Lesson } from '@/data/mocks';

export function LessonCard({
  lesson,
  onPress,
  emphasize,
}: {
  lesson: Lesson;
  onPress?: () => void;
  emphasize?: boolean;
}) {
  return (
    <PressableFeedback onPress={onPress} accessibilityRole="button">
      <Card className={emphasize ? 'border border-accent/30' : undefined}>
        <Card.Body className="gap-2 p-4">
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1 gap-1">
              <Text className="text-base font-semibold text-foreground">{lesson.title}</Text>
              <Text className="text-sm text-muted">
                {lesson.startTime}–{lesson.endTime} · ауд. {lesson.room}
              </Text>
            </View>
            <Chip size="sm" variant="soft" color="accent">
              <Chip.Label>{LESSON_KIND_LABEL[lesson.kind]}</Chip.Label>
            </Chip>
          </View>
          <Text className="text-sm text-muted">
            {lesson.teacher} · {lesson.building}
          </Text>
        </Card.Body>
      </Card>
    </PressableFeedback>
  );
}
