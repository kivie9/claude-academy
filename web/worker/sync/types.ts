export interface SyncLessonInput {
  status?: 'not_started' | 'in_progress' | 'completed';
  completed?: boolean;
  completedAt?: string;
  needsReview?: boolean;
  reviewMarkedAt?: string;
  reviewFlaggedAt?: string;
  scrollPercent?: number;
  scrollPct?: number;
  lastSectionId?: string;
  notes?: string;
  tags?: string[];
  titleVi?: string;
  blocksVi?: Record<string, string>;
  transcriptVi?: Record<string, string>;
  timeSpentSec?: number;
  lastVisitedAt?: string;
  updatedAt?: string;
}

export interface SyncDailyLogInput {
  date?: string;
  lessonsCompleted?: number;
  minutesSpent?: number;
  updatedAt?: string;
}

export interface SyncPostBody {
  profile?: {
    preferences?: Record<string, unknown>;
    courseTitlesVi?: Record<string, string>;
    updatedAt?: string;
  };
  lessons?: Record<string, SyncLessonInput>;
  dailyLogs?: Record<string, SyncDailyLogInput>;
  since?: string;
  fullPull?: boolean;
}

export interface LessonRow {
  lesson_key: string;
  status: string;
  completed: number;
  completed_at: string | null;
  needs_review: number;
  review_flagged_at: string | null;
  scroll_pct: number;
  last_section_id: string | null;
  notes: string;
  tags_json: string;
  title_vi: string | null;
  blocks_vi_json: string | null;
  transcript_vi_json: string | null;
  time_spent_sec: number;
  last_visited_at: string | null;
  updated_at: string;
}

export interface DailyLogRow {
  study_date: string;
  lessons_completed: number;
  minutes_spent: number;
  updated_at: string;
}

export interface ProfileRow {
  preferences_json: string;
  course_titles_vi_json: string;
  updated_at: string;
}

export const MAX_LESSONS_BATCH = 600;
export const MAX_DAILY_LOGS_BATCH = 400;
export const D1_BATCH_SIZE = 100;
export const MAX_LAST_SECTION_ID_LEN = 200;
export const MAX_NOTES_LEN = 50_000;
export const MAX_TAG_LEN = 40;
export const MAX_TAGS_COUNT = 20;
export const MAX_TITLE_VI_LEN = 300;
export const MAX_TIME_SPENT_SEC = 1_000_000;
export const MAX_DAILY_LESSONS = 1000;
export const MAX_DAILY_MINUTES = 1440;
export const MIN_IN_PROGRESS_SCROLL_PCT = 10;
export const MIN_ISO_LENGTH = 10;
export const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
export const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' } as const;

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function clampInt(val: unknown, min: number, max: number, fallback = 0): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function normalizeIso(val: unknown, fallback: string): string {
  if (
    typeof val === 'string' &&
    val.trim().length >= MIN_ISO_LENGTH &&
    !Number.isNaN(Date.parse(val))
  ) {
    return val;
  }
  return fallback;
}
