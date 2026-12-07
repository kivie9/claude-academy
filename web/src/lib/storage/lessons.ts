import { COURSE_REVIEW_QUIZ_SLUG, STORAGE_KEYS, STUDY_DEFAULTS } from '../../constants/academy';
import type { LessonUserState, QuizAttemptState, StudyDailyLog } from '../../types/academy';
import {
  deriveLessonStatus,
  EMPTY_LESSON_STATE,
  getCachedAllStates,
  getCachedDailyLogs,
  getCachedLessonState,
  getTodayDateKey,
  invalidateSnapshotCache,
  lessonStorageKey,
  notifyStoreChange,
  safeParseJson,
  setCachedAllStates,
  setCachedDailyLogs,
  setCachedLessonState,
} from './core';
import { getPreferences, updatePreferences } from './preferences';

export function getLessonState(courseId: string, lessonSlug: string): LessonUserState {
  if (!courseId || !lessonSlug) return EMPTY_LESSON_STATE;
  const key = lessonStorageKey(courseId, lessonSlug);
  const existing = getCachedLessonState(key);
  if (existing) return existing;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + key);
    const parsed = safeParseJson<LessonUserState>(raw);
    if (!parsed) {
      setCachedLessonState(key, EMPTY_LESSON_STATE);
      return EMPTY_LESSON_STATE;
    }
    setCachedLessonState(key, parsed);
    return parsed;
  } catch {
    return EMPTY_LESSON_STATE;
  }
}

export function saveLessonState(
  courseId: string,
  lessonSlug: string,
  updater: (prev: LessonUserState) => LessonUserState,
  silent = false
): LessonUserState {
  const shortKey = lessonStorageKey(courseId, lessonSlug);
  const key = STORAGE_KEYS.LESSON_PREFIX + shortKey;
  const prev = getLessonState(courseId, lessonSlug);
  const updated = updater(prev);
  const next: LessonUserState = {
    ...updated,
    status: deriveLessonStatus(updated),
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
  invalidateSnapshotCache('lesson', shortKey, prev, next);
  notifyStoreChange(silent ? undefined : { type: 'lesson', key: shortKey });
  return next;
}

export function getAllDailyLogs(): Record<string, StudyDailyLog> {
  const cached = getCachedDailyLogs();
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DAILY_LOGS);
    const parsed = safeParseJson<Record<string, StudyDailyLog>>(raw);
    const next = parsed && typeof parsed === 'object' ? parsed : {};
    setCachedDailyLogs(next);
    return next;
  } catch {
    const empty = {};
    setCachedDailyLogs(empty);
    return empty;
  }
}

export function updateDailyLog(
  dateKey: string,
  updater: (prev: StudyDailyLog) => StudyDailyLog,
  silent = false
): StudyDailyLog {
  const all = { ...getAllDailyLogs() };
  const prev: StudyDailyLog = all[dateKey] || {
    date: dateKey,
    minutesSpent: 0,
    lessonsCompleted: 0,
    lessonsVisited: 0,
    updatedAt: new Date().toISOString(),
  };
  const next: StudyDailyLog = {
    ...updater(prev),
    date: dateKey,
    updatedAt: new Date().toISOString(),
  };
  all[dateKey] = next;
  try {
    localStorage.setItem(STORAGE_KEYS.DAILY_LOGS, JSON.stringify(all));
  } catch {
    // ignore quota errors
  }
  setCachedDailyLogs(all);
  notifyStoreChange(silent ? undefined : { type: 'dailyLog', date: dateKey });
  return next;
}

export function recordLessonVisit(
  courseId: string,
  courseTitle: string,
  lessonSlug: string,
  lessonTitle: string
): void {
  const now = new Date().toISOString();
  const prevLesson = getLessonState(courseId, lessonSlug);
  const prevRecent = getPreferences().recentLessons || [];
  const filteredRecent = prevRecent.filter(
    (r) => !(r.courseId === courseId && r.lessonSlug === lessonSlug)
  );
  const nextRecent = [
    {
      courseId,
      courseTitle,
      lessonSlug,
      lessonTitle,
      visitedAt: now,
      scrollPercent: prevLesson.scrollPercent || 0,
    },
    ...filteredRecent,
  ].slice(0, STUDY_DEFAULTS.RECENT_LESSONS_LIMIT);

  updatePreferences({
    lastVisited: {
      courseId,
      courseTitle,
      lessonSlug,
      lessonTitle,
      visitedAt: now,
    },
    recentLessons: nextRecent,
  });

  saveLessonState(courseId, lessonSlug, (prev) => ({
    ...prev,
    lastVisitedAt: now,
    status: prev.completed ? 'completed' : 'in_progress',
  }));

  const today = getTodayDateKey();
  updateDailyLog(today, (prev) => ({
    ...prev,
    lessonsVisited: prev.lessonsVisited + 1,
  }));
}

export function recordLastVisited(
  courseId: string,
  courseTitle: string,
  lessonSlug: string,
  lessonTitle: string
): void {
  recordLessonVisit(courseId, courseTitle, lessonSlug, lessonTitle);
}

export function updateLessonReadingPosition(
  courseId: string,
  lessonSlug: string,
  scrollPercent: number,
  lastSectionId?: string
): void {
  const clamped = Math.max(0, Math.min(100, Math.round(scrollPercent)));
  const prev = getLessonState(courseId, lessonSlug);
  const prevPct = prev.scrollPercent ?? 0;
  const prevSec = prev.lastSectionId ?? '';
  const nextSec = lastSectionId ?? prevSec;
  if (Math.abs(clamped - prevPct) < STUDY_DEFAULTS.SCROLL_SAVE_MIN_DELTA_PCT && nextSec === prevSec) {
    return;
  }

  saveLessonState(courseId, lessonSlug, (st) => ({
    ...st,
    scrollPercent: clamped,
    lastSectionId: nextSec || undefined,
    status: st.completed ? 'completed' : 'in_progress',
  }));
}

export function recordStudySeconds(
  courseId: string,
  lessonSlug: string,
  deltaSeconds: number
): void {
  if (deltaSeconds <= 0) return;
  const prev = getLessonState(courseId, lessonSlug);
  const prevSec = prev.timeSpentSec || 0;
  const nextSec = prevSec + deltaSeconds;

  saveLessonState(courseId, lessonSlug, (st) => ({
    ...st,
    timeSpentSec: (st.timeSpentSec || 0) + deltaSeconds,
  }));

  const prevMin = Math.floor(prevSec / 60);
  const nextMin = Math.floor(nextSec / 60);
  const deltaMin = Math.max(1, nextMin - prevMin);
  if (nextMin > prevMin || deltaSeconds >= 60) {
    const today = getTodayDateKey();
    updateDailyLog(today, (log) => ({
      ...log,
      minutesSpent: log.minutesSpent + deltaMin,
    }));
  }
}

export function toggleLessonCompleted(courseId: string, lessonSlug: string): boolean {
  const prev = getLessonState(courseId, lessonSlug);
  const wasCompleted = Boolean(prev.completed);
  const nextCompleted = !wasCompleted;

  saveLessonState(courseId, lessonSlug, (st) => ({
    ...st,
    completed: nextCompleted,
    status: nextCompleted ? 'completed' : deriveLessonStatus({ ...st, completed: false }),
    completedAt: nextCompleted ? new Date().toISOString() : undefined,
    scrollPercent: nextCompleted ? 100 : st.scrollPercent,
  }));

  const today = getTodayDateKey();
  updateDailyLog(today, (log) => ({
    ...log,
    lessonsCompleted: Math.max(0, log.lessonsCompleted + (nextCompleted ? 1 : -1)),
  }));

  return nextCompleted;
}

export function toggleLessonNeedsReview(courseId: string, lessonSlug: string): boolean {
  const next = saveLessonState(courseId, lessonSlug, (prev) => {
    const needsReview = !prev.needsReview;
    return {
      ...prev,
      needsReview,
      reviewMarkedAt: needsReview ? new Date().toISOString() : undefined,
    };
  });
  return Boolean(next.needsReview);
}

export function saveQuizAttempt(
  courseId: string,
  lessonSlug: string,
  payload: {
    score: number;
    totalQuestions: number;
    passingPercentage: number;
    answers: Record<string, string>;
    autoCompleteLesson?: boolean;
  }
): QuizAttemptState {
  const now = new Date().toISOString();
  const totalQuestions = Math.max(payload.totalQuestions, 1);
  const pct = Math.round((payload.score / totalQuestions) * 100);
  const passedNow = pct >= payload.passingPercentage;

  const prev = getLessonState(courseId, lessonSlug);
  const prevQuiz = prev.quizResult;
  const shouldMarkCompleted =
    passedNow &&
    Boolean(payload.autoCompleteLesson) &&
    !prev.completed &&
    lessonSlug !== COURSE_REVIEW_QUIZ_SLUG;

  const nextQuiz: QuizAttemptState = {
    bestScore: Math.max(prevQuiz?.bestScore ?? 0, payload.score),
    totalQuestions,
    bestPct: Math.max(prevQuiz?.bestPct ?? 0, pct),
    passed: Boolean(prevQuiz?.passed || passedNow),
    attempts: (prevQuiz?.attempts ?? 0) + 1,
    lastScore: payload.score,
    lastPct: pct,
    lastAnswers: payload.answers,
    lastAttemptAt: now,
  };

  saveLessonState(courseId, lessonSlug, (st) => ({
    ...st,
    quizResult: nextQuiz,
    ...(shouldMarkCompleted
      ? {
          completed: true,
          status: 'completed',
          completedAt: now,
          scrollPercent: 100,
        }
      : {}),
  }));

  if (shouldMarkCompleted) {
    const today = getTodayDateKey();
    updateDailyLog(today, (log) => ({
      ...log,
      lessonsCompleted: log.lessonsCompleted + 1,
    }));
  }

  return nextQuiz;
}

export function getAllLessonStates(): Record<string, LessonUserState> {
  const cached = getCachedAllStates();
  if (cached) return cached;
  const out: Record<string, LessonUserState> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_KEYS.LESSON_PREFIX)) {
        const parsed = safeParseJson<LessonUserState>(localStorage.getItem(k));
        if (parsed && typeof parsed === 'object') {
          out[k.slice(STORAGE_KEYS.LESSON_PREFIX.length)] = parsed;
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  setCachedAllStates(out);
  return out;
}
