import { Button, Card, Chip, Separator } from 'heroui-native';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { EmptyState } from '@/components/empty-state';
import { ScreenScroll } from '@/components/screen-scroll';
import {
  formatLongRuDate,
  getLessonById,
  LESSON_KIND_LABEL,
  parseISODate,
} from '@/data/mocks';

export function LessonDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = typeof id === 'string' ? getLessonById(id) : undefined;

  if (!lesson) {
    return (
      <ScreenScroll withTopInset={false}>
        <EmptyState
          title="Занятие не найдено"
          description="Вернитесь к расписанию и выберите занятие из списка."
        />
        <Button variant="secondary" onPress={() => router.back()}>
          <Button.Label>Назад</Button.Label>
        </Button>
      </ScreenScroll>
    );
  }

  return (
    <ScreenScroll withTopInset={false}>
      <View className="gap-2">
        <Chip size="sm" variant="soft" color="accent">
          <Chip.Label>{LESSON_KIND_LABEL[lesson.kind]}</Chip.Label>
        </Chip>
        <Text className="text-2xl font-bold text-foreground">{lesson.title}</Text>
        <Text className="capitalize text-muted">
          {formatLongRuDate(parseISODate(lesson.date))}
        </Text>
      </View>

      <Card>
        <Card.Body className="gap-3 p-4">
          <DetailRow label="Время" value={`${lesson.startTime}–${lesson.endTime}`} />
          <Separator />
          <DetailRow label="Аудитория" value={`${lesson.room}, ${lesson.building}`} />
          <Separator />
          <DetailRow label="Преподаватель" value={lesson.teacher} />
          {lesson.notes ? (
            <>
              <Separator />
              <DetailRow label="Заметка" value={lesson.notes} />
            </>
          ) : null}
        </Card.Body>
      </Card>

      <Button variant="secondary" onPress={() => router.back()}>
        <Button.Label>Назад</Button.Label>
      </Button>
    </ScreenScroll>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="gap-1">
      <Text className="text-xs uppercase tracking-wide text-muted">{label}</Text>
      <Text className="text-base text-foreground">{value}</Text>
    </View>
  );
}
