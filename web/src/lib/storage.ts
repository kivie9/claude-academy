import {
  BACKUP_CURRENT_VERSION,
  FONT_SIZE,
  STORAGE_KEYS,
  STUDY_DEFAULTS,
} from '../constants/academy';
import type {
  CourseProgressCounts,
  LessonStatus,
  LessonUserState,
  ReadingMode,
  StudyBackupPayload,
  StudyDailyLog,
  StudyPreferences,
} from '../types/academy';

const DEFAULT_PREFS: StudyPreferences = {
  theme: 'light',
  readingMode: 'vi',
  fontSize: FONT_SIZE.DEFAULT,
  sidebarOpen: true,
  activeRoadmapId: null,
  weeklyLessonGoal: STUDY_DEFAULTS.WEEKLY_LESSON_GOAL,
  dailyMinutesGoal: STUDY_DEFAULTS.DAILY_MINUTES_GOAL,
  recentLessons: [],
};

export type StoreMutation =
  | { type: 'prefs' }
  | { type: 'courseTitles' }
  | { type: 'lesson'; key: string }
  | { type: 'dailyLog'; date: string }
  | { type: 'all' };

type MutationListener = (mutation: StoreMutation) => void;
const mutationListeners = new Set<MutationListener>();
const storeSubscribers = new Set<() => void>();
let storageListenerAttached = false;

const EMPTY_LESSON_STATE: LessonUserState = Object.freeze({});
let cachedPrefs: StudyPreferences | null = null;
let cachedAllStates: Record<string, LessonUserState> | null = null;
const cachedLessonStates = new Map<string, LessonUserState>();
let cachedDailyLogs: Record<string, StudyDailyLog> | null = null;
let cachedCompletedCount: number | null = null;

type CacheScope = 'prefs' | 'lesson' | 'dailyLog' | 'all';

function invalidateSnapshotCache(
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
      if (cachedCompletedCount !== null && prevLesson) {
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

function notifyStoreChange(mutation?: StoreMutation): void {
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

export function getPreferences(): StudyPreferences {
  if (cachedPrefs) return cachedPrefs;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
    const themeAttr = document.documentElement.getAttribute('data-theme');
    const detectedTheme = themeAttr === 'dark' ? 'dark' : 'light';
    if (!raw) {
      cachedPrefs = { ...DEFAULT_PREFS, theme: detectedTheme };
      return cachedPrefs;
    }
    const parsed = JSON.parse(raw) as Partial<StudyPreferences>;
    cachedPrefs = {
      ...DEFAULT_PREFS,
      ...parsed,
      theme: detectedTheme,
      readingMode:
        parsed.readingModeUserSet === true && parsed.readingMode ? parsed.readingMode : 'vi',
      weeklyLessonGoal:
        typeof parsed.weeklyLessonGoal === 'number' && parsed.weeklyLessonGoal > 0
          ? parsed.weeklyLessonGoal
          : DEFAULT_PREFS.weeklyLessonGoal,
      dailyMinutesGoal:
        typeof parsed.dailyMinutesGoal === 'number' && parsed.dailyMinutesGoal > 0
          ? parsed.dailyMinutesGoal
          : DEFAULT_PREFS.dailyMinutesGoal,
      recentLessons: Array.isArray(parsed.recentLessons) ? parsed.recentLessons : [],
    };
    return cachedPrefs;
  } catch {
    cachedPrefs = { ...DEFAULT_PREFS };
    return cachedPrefs;
  }
}

export function updatePreferences(
  patch: Partial<StudyPreferences>,
  silent = false
): StudyPreferences {
  const next: StudyPreferences = {
    ...getPreferences(),
    ...patch,
    updatedAt: patch.updatedAt || new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(next));
    if (patch.theme) {
      localStorage.setItem(STORAGE_KEYS.THEME, patch.theme);
      if (patch.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    }
  } catch {
    // ignore quota errors
  }
  cachedPrefs = next;
  notifyStoreChange(silent ? undefined : { type: 'prefs' });
  return next;
}

export function setReadingMode(mode: ReadingMode): void {
  updatePreferences({ readingMode: mode, readingModeUserSet: true });
}

export function setActiveRoadmap(roadmapId: string | null): void {
  updatePreferences({ activeRoadmapId: roadmapId });
}

export function setWeeklyLessonGoal(goal: number): void {
  const clamped = Math.max(
    STUDY_DEFAULTS.WEEKLY_GOAL_MIN,
    Math.min(STUDY_DEFAULTS.WEEKLY_GOAL_MAX, Math.round(goal))
  );
  updatePreferences({ weeklyLessonGoal: clamped });
}

export function lessonStorageKey(courseId: string, lessonSlug: string): string {
  return `${courseId}/${lessonSlug}`;
}

export function getLessonState(courseId: string, lessonSlug: string): LessonUserState {
  if (!courseId || !lessonSlug) return EMPTY_LESSON_STATE;
  const key = lessonStorageKey(courseId, lessonSlug);
  const existing = cachedLessonStates.get(key);
  if (existing) return existing;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + key);
    if (!raw) {
      cachedLessonStates.set(key, EMPTY_LESSON_STATE);
      return EMPTY_LESSON_STATE;
    }
    const parsed = JSON.parse(raw) as LessonUserState;
    cachedLessonStates.set(key, parsed);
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
  if (cachedDailyLogs) return cachedDailyLogs;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DAILY_LOGS);
    if (!raw) {
      cachedDailyLogs = {};
      return cachedDailyLogs;
    }
    const parsed = JSON.parse(raw) as Record<string, StudyDailyLog>;
    cachedDailyLogs = parsed && typeof parsed === 'object' ? parsed : {};
    return cachedDailyLogs;
  } catch {
    cachedDailyLogs = {};
    return cachedDailyLogs;
  }
}

function updateDailyLog(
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
  cachedDailyLogs = all;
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

export function getAllLessonStates(): Record<string, LessonUserState> {
  if (cachedAllStates) return cachedAllStates;
  const out: Record<string, LessonUserState> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_KEYS.LESSON_PREFIX)) {
        const raw = localStorage.getItem(k);
        if (raw) {
          out[k.slice(STORAGE_KEYS.LESSON_PREFIX.length)] = JSON.parse(raw) as LessonUserState;
        }
      }
    }
  } catch {
    // ignore storage/parse errors
  }
  cachedAllStates = out;
  return cachedAllStates;
}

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
    accumulateCourseProgress(counts, st);
  }

  return counts;
}

export function getCompletedLessonsCount(): number {
  if (cachedCompletedCount !== null) return cachedCompletedCount;
  const all = getAllLessonStates();
  let count = 0;
  for (const st of Object.values(all)) {
    if (st.completed) count++;
  }
  cachedCompletedCount = count;
  return count;
}

export type CourseProgressEntry = CourseProgressCounts;

export function buildCourseProgressMap(
  allStates: Record<string, LessonUserState>
): Map<string, CourseProgressCounts> {
  const map = new Map<string, CourseProgressCounts>();
  for (const [key, st] of Object.entries(allStates)) {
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

export function getCourseTitlesVi(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COURSE_TITLES);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function setCourseTitleVi(courseId: string, titleVi: string, silent = false): void {
  const current = getCourseTitlesVi();
  if (titleVi.trim()) {
    current[courseId] = titleVi.trim();
  } else {
    delete current[courseId];
  }
  try {
    localStorage.setItem(STORAGE_KEYS.COURSE_TITLES, JSON.stringify(current));
  } catch {
    // ignore quota errors
  }
  notifyStoreChange(silent ? undefined : { type: 'courseTitles' });
}

export interface MergeableStudyData {
  preferences?: Partial<StudyPreferences>;
  courseTitlesVi?: Record<string, string>;
  lessons?: Record<string, LessonUserState>;
  dailyLogs?: Record<string, StudyDailyLog>;
}

/**
 * Smart LWW + additive merge used by both Cloud Sync and JSON Backup Import.
 * When `silent` is true (e.g. applying remote sync), it does not trigger local mutation listeners.
 */
export function mergeStudyData(
  incoming: MergeableStudyData,
  options: { silent?: boolean } = {}
): { mergedLessons: number } {
  const silent = Boolean(options.silent);

  if (incoming.preferences && typeof incoming.preferences === 'object') {
    const localPrefs = getPreferences();
    const localUpdated = localPrefs.updatedAt || '';
    const incUpdated = incoming.preferences.updatedAt || '';
    if (!localUpdated || !incUpdated || incUpdated >= localUpdated) {
      updatePreferences(
        {
          ...incoming.preferences,
          theme: localPrefs.theme,
        },
        silent
      );
    }
  }

  if (incoming.courseTitlesVi && typeof incoming.courseTitlesVi === 'object') {
    const mergedTitles = { ...getCourseTitlesVi(), ...incoming.courseTitlesVi };
    try {
      localStorage.setItem(STORAGE_KEYS.COURSE_TITLES, JSON.stringify(mergedTitles));
    } catch {
      // ignore quota errors
    }
  }

  let mergedLessons = 0;
  if (incoming.lessons && typeof incoming.lessons === 'object') {
    for (const [k, inc] of Object.entries(incoming.lessons)) {
      if (!inc || typeof inc !== 'object') continue;
      const localRaw = localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + k);
      const local = localRaw ? (JSON.parse(localRaw) as LessonUserState) : null;
      const localUpdated = local?.updatedAt || '';
      const incUpdated = inc.updatedAt || '';

      if (!local || !localUpdated || incUpdated >= localUpdated) {
        const merged: LessonUserState = {
          ...local,
          ...inc,
          timeSpentSec: Math.max(local?.timeSpentSec || 0, inc.timeSpentSec || 0),
          status: deriveLessonStatus({ ...local, ...inc }),
        };
        try {
          localStorage.setItem(STORAGE_KEYS.LESSON_PREFIX + k, JSON.stringify(merged));
          mergedLessons++;
        } catch {
          // ignore quota errors
        }
      }
    }
  }

  if (incoming.dailyLogs && typeof incoming.dailyLogs === 'object') {
    const localLogs = { ...getAllDailyLogs() };
    for (const [dateKey, inc] of Object.entries(incoming.dailyLogs)) {
      if (!inc || typeof inc !== 'object') continue;
      const prev = localLogs[dateKey];
      localLogs[dateKey] = {
        date: dateKey,
        minutesSpent: Math.max(prev?.minutesSpent || 0, inc.minutesSpent || 0),
        lessonsCompleted: Math.max(prev?.lessonsCompleted || 0, inc.lessonsCompleted || 0),
        lessonsVisited: Math.max(prev?.lessonsVisited || 0, inc.lessonsVisited || 0),
        updatedAt:
          (inc.updatedAt || '') >= (prev?.updatedAt || '')
            ? inc.updatedAt || new Date().toISOString()
            : prev?.updatedAt || new Date().toISOString(),
      };
    }
    try {
      localStorage.setItem(STORAGE_KEYS.DAILY_LOGS, JSON.stringify(localLogs));
    } catch {
      // ignore quota errors
    }
  }

  invalidateSnapshotCache('all');
  notifyStoreChange(silent ? undefined : { type: 'all' });
  return { mergedLessons };
}

export function clearLocalUserStudyData(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_KEYS.LESSON_PREFIX)) {
        keysToRemove.push(k);
      }
    }
    for (const k of keysToRemove) {
      localStorage.removeItem(k);
    }
    localStorage.removeItem(STORAGE_KEYS.DAILY_LOGS);
    localStorage.removeItem(STORAGE_KEYS.COURSE_TITLES);

    const prefs = getPreferences();
    updatePreferences(
      {
        theme: prefs.theme,
        readingMode: prefs.readingMode,
        readingModeUserSet: prefs.readingModeUserSet,
        fontSize: prefs.fontSize,
        sidebarOpen: prefs.sidebarOpen,
        activeRoadmapId: null,
        weeklyLessonGoal: STUDY_DEFAULTS.WEEKLY_LESSON_GOAL,
        dailyMinutesGoal: STUDY_DEFAULTS.DAILY_MINUTES_GOAL,
        lastVisited: undefined,
        recentLessons: [],
        updatedAt: undefined,
      },
      true
    );
  } catch {
    // ignore
  }
  invalidateSnapshotCache('all');
  notifyStoreChange();
}

export function exportStudyBackup(): StudyBackupPayload {
  return {
    version: BACKUP_CURRENT_VERSION,
    exportedAt: new Date().toISOString(),
    preferences: getPreferences(),
    courseTitlesVi: getCourseTitlesVi(),
    lessons: getAllLessonStates(),
    dailyLogs: getAllDailyLogs(),
  };
}

export function importStudyBackup(payload: StudyBackupPayload): { importedLessons: number } {
  if (
    !payload ||
    (payload.version !== 1 && payload.version !== 2) ||
    typeof payload.lessons !== 'object'
  ) {
    throw new Error('File sao lưu JSON không đúng định dạng Claude Academy.');
  }
  const res = mergeStudyData(
    {
      preferences: payload.preferences,
      courseTitlesVi: payload.courseTitlesVi,
      lessons: payload.lessons,
      dailyLogs: payload.dailyLogs,
    },
    { silent: false }
  );
  return { importedLessons: res.mergedLessons };
}
