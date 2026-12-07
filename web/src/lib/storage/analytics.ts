import { COURSE_REVIEW_QUIZ_SLUG, STUDY_DEFAULTS } from '../../constants/academy';
import type { CourseProgressCounts, LessonUserState, StudyDailyLog } from '../../types/academy';
import {
  deriveLessonStatus,
  getCachedCompletedCount,
  getTodayDateKey,
  setCachedCompletedCount,
} from './core';
import { getAllLessonStates } from './lessons';

export type CourseProgressEntry = CourseProgressCounts;

function hasLessonTranslation(st: LessonUserState): boolean {
  const hasBlockVi = Boolean(
    st.blocksVi && Object.values(st.blocksVi).some((v) => v.trim().length > 0)
  );
  const hasTrVi = Boolean(
    st.transcriptVi && Object.values(st.transcriptVi).some((v) => v.trim().length > 0)
  );
  const hasTitleVi = Boolean(st.titleVi && st.titleVi.trim().length > 0);
  return hasBlockVi || hasTrVi || hasTitleVi;
}

function accumulateCourseProgress(entry: CourseProgressCounts, st: LessonUserState): void {
  const status = deriveLessonStatus(st);
  if (status === 'completed') entry.completedCount++;
  else if (status === 'in_progress') entry.inProgressCount++;
  if (st.needsReview) entry.reviewCount++;
  if (hasLessonTranslation(st)) entry.translatedLessonsCount++;
  if (st.notes && st.notes.trim().length > 0) entry.notesCount++;
}

export function getCourseProgressCounts(
  courseId: string,
  allStates: Record<string, LessonUserState>
): CourseProgressCounts {
  const prefix = `${courseId}/`;
  const counts: CourseProgressCounts = {
    completedCount: 0,
    inProgressCount: 0,
    reviewCount: 0,
    translatedLessonsCount: 0,
    notesCount: 0,
  };

  for (const [key, st] of Object.entries(allStates)) {
    if (!key.startsWith(prefix)) continue;
    if (key.endsWith(`/${COURSE_REVIEW_QUIZ_SLUG}`)) continue;
    accumulateCourseProgress(counts, st);
  }

  return counts;
}

export function getCompletedLessonsCount(): number {
  const cached = getCachedCompletedCount();
  if (cached !== null) return cached;
  const all = getAllLessonStates();
  let count = 0;
  for (const [key, st] of Object.entries(all)) {
    if (key.endsWith(`/${COURSE_REVIEW_QUIZ_SLUG}`)) continue;
    if (st.completed) count++;
  }
  setCachedCompletedCount(count);
  return count;
}

export function buildCourseProgressMap(
  allStates: Record<string, LessonUserState>
): Map<string, CourseProgressCounts> {
  const map = new Map<string, CourseProgressCounts>();
  for (const [key, st] of Object.entries(allStates)) {
    if (key.endsWith(`/${COURSE_REVIEW_QUIZ_SLUG}`)) continue;
    const slash = key.indexOf('/');
    if (slash <= 0) continue;
    const courseId = key.slice(0, slash);
    let entry = map.get(courseId);
    if (!entry) {
      entry = {
        completedCount: 0,
        inProgressCount: 0,
        reviewCount: 0,
        translatedLessonsCount: 0,
        notesCount: 0,
      };
      map.set(courseId, entry);
    }
    accumulateCourseProgress(entry, st);
  }
  return map;
}

export function computeStudyStreak(dailyLogs: Record<string, StudyDailyLog>): {
  currentStreak: number;
  longestStreak: number;
  studiedToday: boolean;
  thisWeekLessons: number;
  thisWeekMinutes: number;
  totalMinutes: number;
  activeDaysCount: number;
} {
  const isActiveDay = (log?: StudyDailyLog): boolean =>
    Boolean(log && (log.lessonsCompleted > 0 || log.minutesSpent > 0));

  const today = new Date();
  const todayKey = getTodayDateKey(today);
  const studiedToday = isActiveDay(dailyLogs[todayKey]);

  let currentStreak = 0;
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!studiedToday) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (isActiveDay(dailyLogs[getTodayDateKey(cursor)])) {
    currentStreak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const activeDates = Object.values(dailyLogs)
    .filter(isActiveDay)
    .map((l) => l.date)
    .sort();

  let longestStreak = 0;
  let run = 0;
  let prevTime: number | null = null;
  for (const dStr of activeDates) {
    const [y, m, d] = dStr.split('-').map(Number);
    const t = new Date(y, m - 1, d).getTime();
    if (prevTime !== null && Math.round((t - prevTime) / STUDY_DEFAULTS.MS_PER_DAY) === 1) {
      run++;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevTime = t;
  }

  const dayOfWeek = (today.getDay() + 6) % 7;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayOfWeek);
  let thisWeekLessons = 0;
  let thisWeekMinutes = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const log = dailyLogs[getTodayDateKey(d)];
    if (log) {
      thisWeekLessons += log.lessonsCompleted;
      thisWeekMinutes += log.minutesSpent;
    }
  }

  let totalMinutes = 0;
  for (const log of Object.values(dailyLogs)) {
    totalMinutes += log.minutesSpent || 0;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    studiedToday,
    thisWeekLessons,
    thisWeekMinutes,
    totalMinutes,
    activeDaysCount: activeDates.length,
  };
}
