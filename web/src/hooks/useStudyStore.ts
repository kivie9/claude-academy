import { useCallback, useSyncExternalStore } from 'react';
import {
  getAllDailyLogs,
  getAllLessonStates,
  getCompletedLessonsCount,
  getLessonState,
  getPreferences,
  subscribeStore,
} from '../lib/storage';
import type { LessonUserState, StudyDailyLog, StudyPreferences } from '../types/academy';

export function useStudyPreferences(): StudyPreferences {
  return useSyncExternalStore(subscribeStore, getPreferences);
}

export function useAllLessonStates(): Record<string, LessonUserState> {
  return useSyncExternalStore(subscribeStore, getAllLessonStates);
}

export function useLessonState(courseId: string, lessonSlug: string): LessonUserState {
  const getSnapshot = useCallback(
    () => getLessonState(courseId, lessonSlug),
    [courseId, lessonSlug]
  );
  return useSyncExternalStore(subscribeStore, getSnapshot);
}

export function useCompletedLessonsCount(): number {
  return useSyncExternalStore(subscribeStore, getCompletedLessonsCount);
}

export function useDailyLogs(): Record<string, StudyDailyLog> {
  return useSyncExternalStore(subscribeStore, getAllDailyLogs);
}
