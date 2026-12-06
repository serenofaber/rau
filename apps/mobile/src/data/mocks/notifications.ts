import { PROTOTYPE_TODAY } from './dates';
import type { NotificationItem } from './types';

function hoursAgo(hours: number): string {
  return new Date(PROTOTYPE_TODAY.getTime() + 11 * 60 * 60 * 1000 - hours * 3_600_000).toISOString();
}

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'ntf-1',
    title: 'Скоро занятие',
    body: 'Алгебра и теория чисел начнётся через 45 минут в ауд. 314.',
    createdAt: hoursAgo(1),
    read: false,
    category: 'schedule',
  },
  {
    id: 'ntf-2',
    title: 'Новый ответ в сообществе',
    body: 'Анна ответила в обсуждении «Где сдать курсовую?»',
    createdAt: hoursAgo(5),
    read: false,
    category: 'community',
  },
  {
    id: 'ntf-3',
    title: 'Обновление расписания',
    body: 'На следующей неделе изменён порядок лабораторных по базам данных.',
    createdAt: hoursAgo(26),
    read: true,
    category: 'system',
  },
];
