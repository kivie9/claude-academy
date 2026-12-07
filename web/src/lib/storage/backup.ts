import { BACKUP_CURRENT_VERSION, STORAGE_KEYS, STUDY_DEFAULTS } from '../../constants/academy';
import type {
  LessonUserState,
  QuizAttemptState,
  StudyBackupPayload,
  StudyDailyLog,
  StudyPreferences,
} from '../../types/academy';
import {
  deriveLessonStatus,
  invalidateSnapshotCache,
  notifyStoreChange,
  safeParseJson,
} from './core';
import { getAllDailyLogs, getAllLessonStates } from './lessons';
import { getCourseTitlesVi, getPreferences, updatePreferences } from './preferences';

export interface MergeableStudyData {
  preferences?: Partial<StudyPreferences>;
  courseTitlesVi?: Record<string, string>;
  lessons?: Record<string, LessonUserState>;
  dailyLogs?: Record<string, StudyDailyLog>;
}

function mergeQuizResults(
  localQuiz?: QuizAttemptState,
  incQuiz?: QuizAttemptState
): QuizAttemptState | undefined {
  if (!localQuiz && !incQuiz) return undefined;
  const incIsNewer = (incQuiz?.lastAttemptAt || '') >= (localQuiz?.lastAttemptAt || '');
  const latest = incIsNewer ? incQuiz : localQuiz;

  return {
    bestScore: Math.max(localQuiz?.bestScore ?? 0, incQuiz?.bestScore ?? 0),
    totalQuestions: incQuiz?.totalQuestions ?? localQuiz?.totalQuestions ?? 0,
    bestPct: Math.max(localQuiz?.bestPct ?? 0, incQuiz?.bestPct ?? 0),
    passed: Boolean(localQuiz?.passed || incQuiz?.passed),
    attempts: Math.max(localQuiz?.attempts ?? 0, incQuiz?.attempts ?? 0),
    lastScore: latest?.lastScore ?? 0,
    lastPct: latest?.lastPct ?? 0,
    lastAnswers: latest?.lastAnswers,
    lastAttemptAt: latest?.lastAttemptAt ?? '',
  };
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
      const local = safeParseJson<LessonUserState>(
        localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + k)
      );
      const localUpdated = local?.updatedAt || '';
      const incUpdated = inc.updatedAt || '';

      if (!local || !localUpdated || incUpdated >= localUpdated) {
        const mergedQuiz = mergeQuizResults(local?.quizResult, inc.quizResult);
        const merged: LessonUserState = {
          ...local,
          ...inc,
          ...(mergedQuiz ? { quizResult: mergedQuiz } : {}),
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
