import { STORAGE_KEYS } from '../constants/academy';
import type {
  LessonUserState,
  StudyDailyLog,
  StudyPreferences,
  SyncStatus,
} from '../types/academy';
import {
  getAllDailyLogs,
  getCourseTitlesVi,
  getLessonState,
  getPreferences,
} from './storage';

export interface SyncMeta {
  userId: string;
  lastSyncedAt: string | null;
}

export interface SyncSnapshot {
  status: SyncStatus;
  lastSyncedAt: string | null;
  errorMessage: string;
  pendingCount: number;
}

export interface SyncProfilePayload {
  preferences?: Partial<StudyPreferences>;
  courseTitlesVi?: Record<string, string>;
  updatedAt?: string;
}

export interface SyncApiResponse {
  serverTime: string;
  profile?: SyncProfilePayload | null;
  lessons?: Record<string, LessonUserState>;
  dailyLogs?: Record<string, StudyDailyLog>;
  pull?: {
    profile?: SyncProfilePayload | null;
    lessons?: Record<string, LessonUserState>;
    dailyLogs?: Record<string, StudyDailyLog>;
  } | null;
}

export function readSyncMeta(): SyncMeta | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SYNC_META);
    if (!raw) return null;
    return JSON.parse(raw) as SyncMeta;
  } catch {
    return null;
  }
}

export function writeSyncMeta(meta: SyncMeta | null): void {
  try {
    if (!meta) {
      localStorage.removeItem(STORAGE_KEYS.SYNC_META);
    } else {
      localStorage.setItem(STORAGE_KEYS.SYNC_META, JSON.stringify(meta));
    }
  } catch {
    // ignore storage errors
  }
}

export function buildDirtyPayload(
  lessonKeys: Iterable<string>,
  logDates: Iterable<string>,
  includePrefs: boolean,
  since?: string
): Record<string, unknown> {
  const lessonsPayload: Record<string, LessonUserState> = {};
  for (const key of lessonKeys) {
    const slash = key.indexOf('/');
    if (slash > 0) {
      lessonsPayload[key] = getLessonState(key.slice(0, slash), key.slice(slash + 1));
    }
  }

  const allLogs = getAllDailyLogs();
  const logsPayload: Record<string, StudyDailyLog> = {};
  for (const d of logDates) {
    if (allLogs[d]) logsPayload[d] = allLogs[d];
  }

  const payload: Record<string, unknown> = {};
  if (since) {
    payload.since = since;
  }
  if (includePrefs) {
    const prefs = getPreferences();
    payload.profile = {
      preferences: prefs,
      courseTitlesVi: getCourseTitlesVi(),
      updatedAt: prefs.updatedAt || new Date().toISOString(),
    };
  }
  if (Object.keys(lessonsPayload).length > 0) payload.lessons = lessonsPayload;
  if (Object.keys(logsPayload).length > 0) payload.dailyLogs = logsPayload;
  return payload;
}
