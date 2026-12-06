import { Button } from 'heroui-native';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { EmptyState } from '@/components/empty-state';
import { LessonCard } from '@/components/lesson-card';
import { ScreenScroll } from '@/components/screen-scroll';
import { WeekDayStrip } from '@/components/week-day-strip';
import {
  formatLongRuDate,
  getLessonsForDate,
  parseISODate,
  PROTOTYPE_TODAY,
  shiftWeek,
  toISODate,
  weekDaysAround,
} from '@/data/mocks';

export function ScheduleScreen() {
  const router = useRouter();
  const todayIso = toISODate(PROTOTYPE_TODAY);
  const [weekAnchor, setWeekAnchor] = useState(PROTOTYPE_TODAY);
  const [selectedDate, setSelectedDate] = useState(todayIso);

  const days = useMemo(() => weekDaysAround(weekAnchor), [weekAnchor]);
  const lessons = useMemo(() => getLessonsForDate(selectedDate), [selectedDate]);
  const selectedLabel = formatLongRuDate(parseISODate(selectedDate));

  return (
    <ScreenScroll>
      <View className="gap-1">
        <Text className="text-3xl font-bold tracking-tight text-foreground">Расписание</Text>
        <Text className="text-base capitalize text-muted">{selectedLabel}</Text>
      </View>

      <View className="flex-row gap-2">
        <Button
          size="sm"
          variant="secondary"
          className="flex-1"
          onPress={() => {
            const next = shiftWeek(weekAnchor, -1);
            setWeekAnchor(next);
            setSelectedDate(toISODate(weekDaysAround(next)[0] ?? next));
          }}
        >
          <Button.Label>← Неделя</Button.Label>
        </Button>
        <Button
          size="sm"
          variant="secondary"
          className="flex-1"
          onPress={() => {
            setWeekAnchor(PROTOTYPE_TODAY);
            setSelectedDate(todayIso);
          }}
        >
          <Button.Label>Сегодня</Button.Label>
        </Button>
        <Button
          size="sm"
          variant="secondary"
          className="flex-1"
          onPress={() => {
            const next = shiftWeek(weekAnchor, 1);
            setWeekAnchor(next);
            setSelectedDate(toISODate(weekDaysAround(next)[0] ?? next));
          }}
        >
          <Button.Label>Неделя →</Button.Label>
        </Button>
      </View>

      <WeekDayStrip
        days={days}
        selectedDate={selectedDate}
        todayDate={todayIso}
        onSelect={setSelectedDate}
      />

      {lessons.length === 0 ? (
        <EmptyState
          title="Занятий нет"
          description="На выбранный день в локальном расписании пусто. Переключите день или неделю."
        />
      ) : (
        <View className="gap-3">
          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}
        </View>
      )}
    </ScreenScroll>
  );
}
