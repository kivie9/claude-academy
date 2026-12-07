import { COURSE_REVIEW_QUIZ_SLUG, STORAGE_KEYS } from '../../constants/academy';
import type {
  LessonStatus,
  LessonUserState,
  StudyDailyLog,
  StudyPreferences,
} from '../../types/academy';

export type StoreMutation =
  | { type: 'prefs' }
  | { type: 'courseTitles' }
  | { type: 'lesson'; key: string }
  | { type: 'dailyLog'; date: string }
  | { type: 'all' };

export type CacheScope = 'prefs' | 'lesson' | 'dailyLog' | 'all';

type MutationListener = (mutation: StoreMutation) => void;
const mutationListeners = new Set<MutationListener>();
const storeSubscribers = new Set<() => void>();
let storageListenerAttached = false;

export const EMPTY_LESSON_STATE: LessonUserState = Object.freeze({});

let cachedPrefs: StudyPreferences | null = null;
let cachedAllStates: Record<string, LessonUserState> | null = null;
const cachedLessonStates = new Map<string, LessonUserState>();
let cachedDailyLogs: Record<string, StudyDailyLog> | null = null;
let cachedCompletedCount: number | null = null;

export function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function getCachedPrefs(): StudyPreferences | null {
  return cachedPrefs;
}

export function setCachedPrefs(prefs: StudyPreferences | null): void {
  cachedPrefs = prefs;
}

export function getCachedAllStates(): Record<string, LessonUserState> | null {
  return cachedAllStates;
}

export function setCachedAllStates(states: Record<string, LessonUserState> | null): void {
  cachedAllStates = states;
}

export function getCachedLessonState(key: string): LessonUserState | undefined {
  return cachedLessonStates.get(key);
}

export function setCachedLessonState(key: string, state: LessonUserState): void {
  cachedLessonStates.set(key, state);
}

export function getCachedDailyLogs(): Record<string, StudyDailyLog> | null {
  return cachedDailyLogs;
}

export function setCachedDailyLogs(logs: Record<string, StudyDailyLog> | null): void {
  cachedDailyLogs = logs;
}

export function getCachedCompletedCount(): number | null {
  return cachedCompletedCount;
}

export function setCachedCompletedCount(count: number | null): void {
  cachedCompletedCount = count;
}

export function invalidateSnapshotCache(
  scope: CacheScope = 'all',
  lessonKey?: string,
  prevLesson?: LessonUserState,
  nextLesson?: LessonUserState
): void {
  if (scope === 'prefs') {
    cachedPrefs = null;
    return;
  }

  if (scope === 'dailyLog') {
    cachedDailyLogs = null;
    return;
  }

  if (scope === 'lesson' && lessonKey) {
    if (nextLesson) {
      cachedLessonStates.set(lessonKey, nextLesson);
      if (cachedAllStates) {
        cachedAllStates = { ...cachedAllStates, [lessonKey]: nextLesson };
      }
      if (
        cachedCompletedCount !== null &&
        prevLesson &&
        !lessonKey.endsWith(`/${COURSE_REVIEW_QUIZ_SLUG}`)
      ) {
        const wasCompleted = Boolean(prevLesson.completed);
        const isCompleted = Boolean(nextLesson.completed);
        if (wasCompleted !== isCompleted) {
          cachedCompletedCount += isCompleted ? 1 : -1;
        }
      }
    } else {
      cachedLessonStates.delete(lessonKey);
      cachedAllStates = null;
      cachedCompletedCount = null;
    }
    return;
  }

  cachedPrefs = null;
  cachedAllStates = null;
  cachedLessonStates.clear();
  cachedDailyLogs = null;
  cachedCompletedCount = null;
}

function handleStorageEvent(event: StorageEvent): void {
  if (event.key === null) {
    invalidateSnapshotCache('all');
  } else if (event.key === STORAGE_KEYS.PREFS || event.key === STORAGE_KEYS.THEME) {
    invalidateSnapshotCache('prefs');
  } else if (event.key === STORAGE_KEYS.DAILY_LOGS) {
    invalidateSnapshotCache('dailyLog');
  } else if (event.key.startsWith(STORAGE_KEYS.LESSON_PREFIX)) {
    invalidateSnapshotCache('lesson', event.key.slice(STORAGE_KEYS.LESSON_PREFIX.length));
  }
  for (const subscriber of storeSubscribers) {
    subscriber();
  }
}

export function registerMutationListener(listener: MutationListener): () => void {
  mutationListeners.add(listener);
  return () => {
    mutationListeners.delete(listener);
  };
}

export function notifyStoreChange(mutation?: StoreMutation): void {
  for (const subscriber of storeSubscribers) {
    subscriber();
  }
  if (mutation) {
    for (const listener of mutationListeners) {
      listener(mutation);
    }
  }
}

export function subscribeStore(cb: () => void): () => void {
  if (!storageListenerAttached && typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorageEvent);
    storageListenerAttached = true;
  }
  storeSubscribers.add(cb);
  return () => {
    storeSubscribers.delete(cb);
  };
}

export function getTodayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function deriveLessonStatus(st?: LessonUserState | null): LessonStatus {
  if (!st) return 'not_started';
  if (st.completed) return 'completed';
  if (st.status === 'in_progress' || (st.scrollPercent ?? 0) > 0 || Boolean(st.lastVisitedAt)) {
    return 'in_progress';
  }
  return 'not_started';
}

export function lessonStorageKey(courseId: string, lessonSlug: string): string {
  return `${courseId}/${lessonSlug}`;
}
