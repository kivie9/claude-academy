import type { LessonUserState } from '../../types/academy';

export type DashboardTab = 'inprogress' | 'review' | 'notes' | 'backup';

export interface LessonEntryItem {
  key: string;
  courseId: string;
  lessonSlug: string;
  courseTitle: string;
  state: LessonUserState;
}

export const DASHBOARD_TABS = [
  { id: 'inprogress', label: 'Đang học dở' },
  { id: 'review', label: 'Cần ôn lại' },
  { id: 'notes', label: 'Ghi chú' },
  { id: 'backup', label: 'Sao lưu & Khôi phục' },
] as const;
