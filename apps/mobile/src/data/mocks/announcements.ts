import { addDays, PROTOTYPE_TODAY } from './dates';
import type { Announcement } from './types';

function hoursAgo(hours: number): string {
  return new Date(PROTOTYPE_TODAY.getTime() + 10 * 60 * 60 * 1000 - hours * 3_600_000).toISOString();
}

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Изменение аудитории',
    body: 'Занятие по алгебре сегодня перенесено в аудиторию 314 главного корпуса.',
    source: 'Деканат ИМИ',
    publishedAt: hoursAgo(2),
    priority: 'important',
  },
  {
    id: 'ann-2',
    title: 'Регистрация на олимпиаду',
    body: 'До 12 декабря открыта регистрация на университетскую олимпиаду по информатике.',
    source: 'Студенческий совет',
    publishedAt: hoursAgo(18),
    priority: 'normal',
  },
  {
    id: 'ann-3',
    title: 'Библиотека: продление часов',
    body: 'В сессию читальный зал работает до 22:00 по будням.',
    source: 'Научная библиотека',
    publishedAt: addDays(PROTOTYPE_TODAY, -2).toISOString(),
    priority: 'normal',
  },
];
