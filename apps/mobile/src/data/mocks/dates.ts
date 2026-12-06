/** Date helpers for prototype mocks — no calendar library. */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Stable “today” for the session so mock schedules stay coherent. */
export const PROTOTYPE_TODAY = startOfDay(new Date());

export function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseISODate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return startOfDay(new Date(year ?? 0, (month ?? 1) - 1, day ?? 1));
}

export function addDays(date: Date, amount: number): Date {
  return new Date(date.getTime() + amount * DAY_MS);
}

export function formatLongRuDate(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export function formatShortWeekday(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(date);
}

export function formatDayNumber(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric' }).format(date);
}

export function formatTimeRu(isoDateTime: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoDateTime));
}

export function formatRelativeRu(isoDateTime: string, now = new Date()): string {
  const target = new Date(isoDateTime);
  const diffMs = now.getTime() - target.getTime();
  const diffMinutes = Math.round(diffMs / 60_000);

  if (diffMinutes < 1) return 'только что';
  if (diffMinutes < 60) return `${diffMinutes} мин назад`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} ч назад`;

  const diffDays = Math.round(diffHours / 24);
  if (diffDays === 1) return 'вчера';
  if (diffDays < 7) return `${diffDays} дн назад`;

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
  }).format(target);
}

/** Monday-based week containing `anchor`. */
export function weekDaysAround(anchor: Date): Date[] {
  const day = anchor.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = addDays(startOfDay(anchor), mondayOffset);
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

export function shiftWeek(anchor: Date, weeks: number): Date {
  return addDays(anchor, weeks * 7);
}
