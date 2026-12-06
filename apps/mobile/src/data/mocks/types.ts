/** Domain types for the interactive UI prototype (local mocks only). */

export type LessonKind = 'lecture' | 'seminar' | 'lab' | 'practice';

export type Lesson = {
  id: string;
  title: string;
  teacher: string;
  room: string;
  building: string;
  startTime: string;
  endTime: string;
  kind: LessonKind;
  /** ISO date `YYYY-MM-DD` */
  date: string;
  notes?: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  source: string;
  /** ISO datetime */
  publishedAt: string;
  priority: 'normal' | 'important';
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  /** ISO datetime */
  createdAt: string;
  read: boolean;
  category: 'schedule' | 'community' | 'system';
};

export type ReactionKey = 'like' | 'fire' | 'clap';

export type CommunityPost = {
  id: string;
  authorName: string;
  authorInitials: string;
  authorRole: string;
  /** ISO datetime */
  createdAt: string;
  title: string;
  body: string;
  tags: string[];
  reactionCounts: Record<ReactionKey, number>;
};

export type StudentProfile = {
  fullName: string;
  initials: string;
  university: string;
  faculty: string;
  course: number;
  group: string;
  email: string;
};
