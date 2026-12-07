import { FONT_SIZE, STORAGE_KEYS, STUDY_DEFAULTS } from '../../constants/academy';
import type { ReadingMode, StudyPreferences } from '../../types/academy';
import {
  getCachedPrefs,
  notifyStoreChange,
  safeParseJson,
  setCachedPrefs,
} from './core';

export const DEFAULT_PREFS: StudyPreferences = {
  theme: 'light',
  readingMode: 'vi',
  fontSize: FONT_SIZE.DEFAULT,
  sidebarOpen: true,
  activeRoadmapId: null,
  weeklyLessonGoal: STUDY_DEFAULTS.WEEKLY_LESSON_GOAL,
  dailyMinutesGoal: STUDY_DEFAULTS.DAILY_MINUTES_GOAL,
  recentLessons: [],
};

export function getPreferences(): StudyPreferences {
  const cached = getCachedPrefs();
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
    const themeAttr = document.documentElement.getAttribute('data-theme');
    const detectedTheme = themeAttr === 'dark' ? 'dark' : 'light';
    if (!raw) {
      const next: StudyPreferences = { ...DEFAULT_PREFS, theme: detectedTheme };
      setCachedPrefs(next);
      return next;
    }
    const parsed = safeParseJson<Partial<StudyPreferences>>(raw) || {};
    const next: StudyPreferences = {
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
    setCachedPrefs(next);
    return next;
  } catch {
    const fallback = { ...DEFAULT_PREFS };
    setCachedPrefs(fallback);
    return fallback;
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
  setCachedPrefs(next);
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

export function getCourseTitlesVi(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COURSE_TITLES);
    return safeParseJson<Record<string, string>>(raw) || {};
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
