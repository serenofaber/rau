import { addDays, PROTOTYPE_TODAY, toISODate } from './dates';
import type { Lesson } from './types';

const today = PROTOTYPE_TODAY;
const d = (offset: number) => toISODate(addDays(today, offset));

export const MOCK_LESSONS: Lesson[] = [
  {
    id: 'les-1',
    title: 'Алгебра и теория чисел',
    teacher: 'проф. Арутюнян С. В.',
    room: '314',
    building: 'Главный корпус',
    startTime: '09:00',
    endTime: '10:30',
    kind: 'lecture',
    date: d(0),
    notes: 'Принести конспект прошлой лекции.',
  },
  {
    id: 'les-2',
    title: 'Программирование на Python',
    teacher: 'ст. преп. Петросян А. К.',
    room: '205',
    building: 'Корпус B',
    startTime: '10:45',
    endTime: '12:15',
    kind: 'lab',
    date: d(0),
  },
  {
    id: 'les-3',
    title: 'История Армении',
    teacher: 'доц. Григорян М. А.',
    room: '112',
    building: 'Гуманитарный корпус',
    startTime: '13:00',
    endTime: '14:30',
    kind: 'seminar',
    date: d(0),
  },
  {
    id: 'les-4',
    title: 'Английский язык',
    teacher: 'преп. Смит Дж.',
    room: '418',
    building: 'Главный корпус',
    startTime: '09:00',
    endTime: '10:30',
    kind: 'practice',
    date: d(1),
  },
  {
    id: 'les-5',
    title: 'Дискретная математика',
    teacher: 'проф. Казарян Л. Н.',
    room: '301',
    building: 'Главный корпус',
    startTime: '10:45',
    endTime: '12:15',
    kind: 'lecture',
    date: d(1),
  },
  {
    id: 'les-6',
    title: 'Физическая культура',
    teacher: 'преп. Давтян Р. О.',
    room: 'Зал 1',
    building: 'Спорткомплекс',
    startTime: '14:00',
    endTime: '15:30',
    kind: 'practice',
    date: d(2),
  },
  {
    id: 'les-7',
    title: 'Базы данных',
    teacher: 'доц. Акопян В. С.',
    room: '210',
    building: 'Корпус B',
    startTime: '09:00',
    endTime: '10:30',
    kind: 'lecture',
    date: d(3),
  },
  {
    id: 'les-8',
    title: 'Базы данных (практика)',
    teacher: 'доц. Акопян В. С.',
    room: '210',
    building: 'Корпус B',
    startTime: '10:45',
    endTime: '12:15',
    kind: 'lab',
    date: d(3),
    notes: 'Сдать ER-диаграмму до конца недели.',
  },
  {
    id: 'les-9',
    title: 'Философия',
    teacher: 'проф. Меликян Т. Г.',
    room: '101',
    building: 'Гуманитарный корпус',
    startTime: '13:00',
    endTime: '14:30',
    kind: 'seminar',
    date: d(4),
  },
];

export const LESSON_KIND_LABEL: Record<Lesson['kind'], string> = {
  lecture: 'Лекция',
  seminar: 'Семинар',
  lab: 'Лабораторная',
  practice: 'Практика',
};

export function getLessonsForDate(isoDate: string): Lesson[] {
  return MOCK_LESSONS.filter((lesson) => lesson.date === isoDate).sort((a, b) =>
    a.startTime.localeCompare(b.startTime),
  );
}

export function getLessonById(id: string): Lesson | undefined {
  return MOCK_LESSONS.find((lesson) => lesson.id === id);
}

export function getUpcomingLessons(isoDate: string, limit = 3): Lesson[] {
  const todayLessons = getLessonsForDate(isoDate);
  if (todayLessons.length > 0) {
    return todayLessons.slice(0, limit);
  }

  const later = MOCK_LESSONS.filter((lesson) => lesson.date > isoDate)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
    .slice(0, limit);

  return later;
}

export function getNearestLesson(isoDate: string): Lesson | undefined {
  return getUpcomingLessons(isoDate, 1)[0];
}
