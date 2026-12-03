import type {
  LessonUserState,
  ReadingMode,
  StudyBackupPayload,
  StudyPreferences,
} from '../types/academy';

const PREFS_KEY = 'ca_study_prefs_v1';
const COURSE_TITLES_KEY = 'ca_course_titles_vi_v1';
const LESSON_PREFIX = 'ca_lesson_v1:';
const STORE_EVENT = 'ca-study-store-change';

const DEFAULT_PREFS: StudyPreferences = {
  theme: 'light',
  readingMode: 'vi',
  fontSize: 16,
  sidebarOpen: true,
};

function notifyStoreChange() {
  window.dispatchEvent(new CustomEvent(STORE_EVENT));
}

export function subscribeStore(cb: () => void): () => void {
  const handler = () => cb();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

export function getPreferences(): StudyPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    const themeAttr = document.documentElement.getAttribute('data-theme');
    const detectedTheme = themeAttr === 'dark' ? 'dark' : 'light';
    if (!raw) return { ...DEFAULT_PREFS, theme: detectedTheme };
    const parsed = JSON.parse(raw) as Partial<StudyPreferences>;
    return {
      ...DEFAULT_PREFS,
      ...parsed,
      theme: detectedTheme,
      readingMode: parsed.readingModeUserSet === true && parsed.readingMode ? parsed.readingMode : 'vi',
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function updatePreferences(patch: Partial<StudyPreferences>): StudyPreferences {
  const next = { ...getPreferences(), ...patch };
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    if (patch.theme) {
      localStorage.setItem('ca_theme', patch.theme);
      if (patch.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    }
  } catch {
    // ignore quota errors
  }
  notifyStoreChange();
  return next;
}

export function setReadingMode(mode: ReadingMode) {
  updatePreferences({ readingMode: mode, readingModeUserSet: true });
}

export function recordLastVisited(
  courseId: string,
  courseTitle: string,
  lessonSlug: string,
  lessonTitle: string
) {
  updatePreferences({
    lastVisited: {
      courseId,
      courseTitle,
      lessonSlug,
      lessonTitle,
      visitedAt: new Date().toISOString(),
    },
  });
}

export function lessonStorageKey(courseId: string, lessonSlug: string): string {
  return `${courseId}/${lessonSlug}`;
}

export function getLessonState(courseId: string, lessonSlug: string): LessonUserState {
  try {
    const raw = localStorage.getItem(LESSON_PREFIX + lessonStorageKey(courseId, lessonSlug));
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveLessonState(
  courseId: string,
  lessonSlug: string,
  updater: (prev: LessonUserState) => LessonUserState
): LessonUserState {
  const key = LESSON_PREFIX + lessonStorageKey(courseId, lessonSlug);
  const prev = getLessonState(courseId, lessonSlug);
  const next = {
    ...updater(prev),
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // ignore
  }
  notifyStoreChange();
  return next;
}

export function toggleLessonCompleted(courseId: string, lessonSlug: string): boolean {
  const next = saveLessonState(courseId, lessonSlug, (prev) => {
    const completed = !prev.completed;
    return {
      ...prev,
      completed,
      completedAt: completed ? new Date().toISOString() : undefined,
    };
  });
  return Boolean(next.completed);
}

export function getAllLessonStates(): Record<string, LessonUserState> {
  const out: Record<string, LessonUserState> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(LESSON_PREFIX)) {
        const raw = localStorage.getItem(k);
        if (raw) {
          out[k.slice(LESSON_PREFIX.length)] = JSON.parse(raw);
        }
      }
    }
  } catch {
    // ignore
  }
  return out;
}

export function getCourseProgressCounts(
  courseId: string,
  allStates: Record<string, LessonUserState>
): { completedCount: number; translatedLessonsCount: number; notesCount: number } {
  const prefix = `${courseId}/`;
  let completedCount = 0;
  let translatedLessonsCount = 0;
  let notesCount = 0;
  for (const [key, st] of Object.entries(allStates)) {
    if (!key.startsWith(prefix)) continue;
    if (st.completed) completedCount++;
    const hasBlockVi = st.blocksVi && Object.values(st.blocksVi).some((v) => v.trim().length > 0);
    const hasTrVi =
      st.transcriptVi && Object.values(st.transcriptVi).some((v) => v.trim().length > 0);
    if (hasBlockVi || hasTrVi || (st.titleVi && st.titleVi.trim().length > 0)) {
      translatedLessonsCount++;
    }
    if (st.notes && st.notes.trim().length > 0) notesCount++;
  }
  return { completedCount, translatedLessonsCount, notesCount };
}

export function getCourseTitlesVi(): Record<string, string> {
  try {
    const raw = localStorage.getItem(COURSE_TITLES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setCourseTitleVi(courseId: string, titleVi: string) {
  const current = getCourseTitlesVi();
  if (titleVi.trim()) {
    current[courseId] = titleVi.trim();
  } else {
    delete current[courseId];
  }
  try {
    localStorage.setItem(COURSE_TITLES_KEY, JSON.stringify(current));
  } catch {
    // ignore
  }
  notifyStoreChange();
}

export function exportStudyBackup(): StudyBackupPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    preferences: getPreferences(),
    courseTitlesVi: getCourseTitlesVi(),
    lessons: getAllLessonStates(),
  };
}

export function importStudyBackup(payload: StudyBackupPayload): { importedLessons: number } {
  if (!payload || payload.version !== 1 || typeof payload.lessons !== 'object') {
    throw new Error('File sao lưu JSON không đúng định dạng Claude Academy.');
  }
  if (payload.preferences) {
    updatePreferences(payload.preferences);
  }
  if (payload.courseTitlesVi && typeof payload.courseTitlesVi === 'object') {
    localStorage.setItem(COURSE_TITLES_KEY, JSON.stringify(payload.courseTitlesVi));
  }
  let importedLessons = 0;
  for (const [k, st] of Object.entries(payload.lessons)) {
    if (st && typeof st === 'object') {
      localStorage.setItem(LESSON_PREFIX + k, JSON.stringify(st));
      importedLessons++;
    }
  }
  notifyStoreChange();
  return { importedLessons };
}
