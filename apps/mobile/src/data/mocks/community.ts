import { PROTOTYPE_TODAY } from './dates';
import type { CommunityPost } from './types';

function hoursAgo(hours: number): string {
  return new Date(PROTOTYPE_TODAY.getTime() + 12 * 60 * 60 * 1000 - hours * 3_600_000).toISOString();
}

export const MOCK_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: 'Мария Аветисян',
    authorInitials: 'МА',
    authorRole: '2 курс · ИМИ',
    createdAt: hoursAgo(3),
    title: 'Где сдать курсовую по БД?',
    body: 'Подскажите, пожалуйста, в какую аудиторию нести печатную версию курсовой по базам данных? На сайте указан только срок.',
    tags: ['учёба', 'вопрос'],
    reactionCounts: { like: 12, fire: 2, clap: 4 },
  },
  {
    id: 'post-2',
    authorName: 'Студенческий совет',
    authorInitials: 'СС',
    authorRole: 'Организаторы',
    createdAt: hoursAgo(8),
    title: 'Вечер настольных игр в пятницу',
    body: 'Собираемся в коворкинге корпуса B с 18:00. Приносите любимые игры — чай и печенье будут.',
    tags: ['мероприятие'],
    reactionCounts: { like: 34, fire: 11, clap: 9 },
  },
  {
    id: 'post-3',
    authorName: 'Артём Оганесян',
    authorInitials: 'АО',
    authorRole: '3 курс · ФЭФ',
    createdAt: hoursAgo(20),
    title: 'Конспект по дискретной математике',
    body: 'Выложил конспект лекций 1–6 в общую папку группы. Если найдёте опечатки — пишите в комментарии.',
    tags: ['материалы'],
    reactionCounts: { like: 28, fire: 5, clap: 15 },
  },
  {
    id: 'post-4',
    authorName: 'Карине Даниелян',
    authorInitials: 'КД',
    authorRole: '1 курс · ФИЯ',
    createdAt: hoursAgo(40),
    title: 'Клуб разговорного английского',
    body: 'Ищем участников на среду 17:30. Уровень от B1, темы свободные. Пишите «+» в комментариях.',
    tags: ['клуб', 'язык'],
    reactionCounts: { like: 19, fire: 3, clap: 7 },
  },
];

export function getPostById(id: string): CommunityPost | undefined {
  return MOCK_POSTS.find((post) => post.id === id);
}
