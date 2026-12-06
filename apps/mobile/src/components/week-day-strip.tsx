import { PressableFeedback } from 'heroui-native';
import { Text, View } from 'react-native';

import { formatDayNumber, formatShortWeekday, toISODate } from '@/data/mocks';

export function WeekDayStrip({
  days,
  selectedDate,
  todayDate,
  onSelect,
}: {
  days: Date[];
  selectedDate: string;
  todayDate: string;
  onSelect: (isoDate: string) => void;
}) {
  return (
    <View className="flex-row justify-between gap-1">
      {days.map((day) => {
        const iso = toISODate(day);
        const selected = iso === selectedDate;
        const isToday = iso === todayDate;

        return (
          <PressableFeedback
            key={iso}
            onPress={() => onSelect(iso)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className="flex-1"
          >
            <View
              className={`items-center gap-1 rounded-2xl px-1 py-2 ${
                selected ? 'bg-accent' : isToday ? 'bg-accent/15' : 'bg-surface-secondary'
              }`}
            >
              <Text
                className={`text-xs capitalize ${selected ? 'text-accent-foreground' : 'text-muted'}`}
              >
                {formatShortWeekday(day)}
              </Text>
              <Text
                className={`text-base font-semibold ${
                  selected ? 'text-accent-foreground' : 'text-foreground'
                }`}
              >
                {formatDayNumber(day)}
              </Text>
            </View>
          </PressableFeedback>
        );
      })}
    </View>
  );
}
