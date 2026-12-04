export type ReadingMode = 'side-by-side' | 'interleaved' | 'en' | 'vi' | 'peek';

export interface LessonBlock {
  id: string;
  type: 'heading' | 'prose' | 'code' | 'hr';
  en: string;
  vi: string;
}

export interface TranscriptItem {
  id: string;
  timestamp?: string;
  en: string;
  vi: string;
}

export interface AttachmentItem {
  label: string;
  filename: string;
}

export interface LessonData {
  index: number;
  globalIndex: number;
  sectionIndex: number;
  sectionTitle: string;
  sectionTitleVi?: string;
  slug: string;
  title: string;
  titleVi: string;
  url: string;
  skilljarUrl: string;
  isQuiz: boolean;
  youtubeId: string | null;
  videoLabels: string[];
  attachments: AttachmentItem[];
  academyUpdates: string[];
  academyUpdatesVi?: string[];
  blocks: LessonBlock[];
  transcript: TranscriptItem[];
}

export interface SectionData {
  index: number;
  title: string;
  titleVi: string;
  summary: string;
  summaryVi: string;
  lessonCount: number;
  lessons: LessonData[];
}

export interface CourseSummary {
  id: string;
  code: string;
  slug: string;
  title: string;
  titleVi: string;
  category: string;
  pathTitle: string | null;
  isNewOnAcademy: boolean;
  sourcePlatform?: string;
  isPartner?: boolean;
  certifications?: string[];
  roles?: string[];
  url: string;
  stats: {
    price?: string;
    lectures?: number;
    video_hours?: number;
    quizzes?: number;
    certificate?: boolean;
  };
  tagline: string;
  taglineVi: string;
  about: string[];
  aboutVi: string[];
  learningObjectives: string[];
  learningObjectivesVi: string[];
  prerequisites: string[];
  prerequisitesVi: string[];
  audience: string[];
  audienceVi: string[];
  totalSections: number;
  totalLessons: number;
  totalTranscripts: number;
  totalUpdates: number;
  preTranslatedLessons?: number;
  firstLessonSlug: string;
  sectionTitles?: { index: number; title: string; titleVi?: string; lessonCount: number }[];
}

export interface CourseFull extends CourseSummary {
  sections: SectionData[];
}

export interface TrackCourseRef {
  courseId: string;
  code: string;
  slug: string;
  title: string;
  titleVi: string;
  isPartner: boolean;
}

export interface CertificationSpec {
  id: string;
  title: string;
  titleVi: string;
  role: string;
  level: 'foundations' | 'professional' | 'badge';
  url: string;
  examUrl: string | null;
  description: string;
  descriptionVi: string;
  courseCount: number;
  courses: TrackCourseRef[];
}

export interface RoleSpec {
  id: string;
  title: string;
  titleVi: string;
  url: string;
  description: string;
  descriptionVi: string;
  targetCertifications: string[];
  courseCount: number;
  courses: TrackCourseRef[];
}

export interface RoleGuideSpec {
  id: string;
  title: string;
  titleVi: string;
  url: string;
  recommendedRole: string;
  descriptionVi: string;
}

export interface RoadmapSpec {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  courseCodes: string[];
}

export interface BreakingChangeSpec {
  topic: string;
  legacy: string;
  updated: string;
}

export interface CatalogData {
  generatedAt: string;
  totalCourses: number;
  totalLessons: number;
  totalTranscripts: number;
  totalUpdates: number;
  totalPreTranslatedLessons?: number;
  roadmaps: RoadmapSpec[];
  certifications: CertificationSpec[];
  roles: RoleSpec[];
  roleGuides: RoleGuideSpec[];
  breakingChanges: BreakingChangeSpec[];
  courses: CourseSummary[];
}

export interface SearchIndexItem {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  courseTitleVi?: string;
  category: string;
  sectionIndex: number;
  sectionTitle: string;
  sectionTitleVi?: string;
  lessonIndex: number;
  lessonSlug: string;
  lessonTitle: string;
  lessonTitleVi: string;
  headings: string[];
  excerpt: string;
  hasVideo: boolean;
  hasTranscript: boolean;
  hasUpdates: boolean;
  isQuiz: boolean;
  isPartner?: boolean;
}

export interface UpdatesIndexItem {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  sectionTitle: string;
  lessonSlug: string;
  lessonTitle: string;
  updates: string[];
}

export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export interface LessonUserState {
  status?: LessonStatus;
  completed?: boolean;
  completedAt?: string;
  needsReview?: boolean;
  reviewMarkedAt?: string;
  scrollPercent?: number;
  lastSectionId?: string;
  titleVi?: string;
  blocksVi?: Record<string, string>;
  transcriptVi?: Record<string, string>;
  notes?: string;
  timeSpentSec?: number;
  lastVisitedAt?: string;
  updatedAt?: string;
}

export interface RecentLessonItem {
  courseId: string;
  courseTitle: string;
  lessonSlug: string;
  lessonTitle: string;
  visitedAt: string;
  scrollPercent?: number;
}

export interface StudyDailyLog {
  date: string; // YYYY-MM-DD (local timezone)
  minutesSpent: number;
  lessonsCompleted: number;
  lessonsVisited: number;
  updatedAt: string;
}

export interface StudyPreferences {
  theme: 'light' | 'dark';
  readingMode: ReadingMode;
  readingModeUserSet?: boolean;
  fontSize: number; // px, 14..20
  sidebarOpen: boolean;
  activeRoadmapId?: string | null;
  weeklyLessonGoal?: number;
  dailyMinutesGoal?: number;
  lastVisited?: {
    courseId: string;
    courseTitle: string;
    lessonSlug: string;
    lessonTitle: string;
    visitedAt: string;
  };
  recentLessons?: RecentLessonItem[];
  updatedAt?: string;
}

export interface StudyBackupPayload {
  version: 1 | 2;
  exportedAt: string;
  preferences: StudyPreferences;
  courseTitlesVi: Record<string, string>;
  lessons: Record<string, LessonUserState>; // key = `${courseId}/${lessonSlug}`
  dailyLogs?: Record<string, StudyDailyLog>;
}

export type SyncStatus = 'guest' | 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

export interface CourseProgressCounts {
  completedCount: number;
  inProgressCount: number;
  reviewCount: number;
  translatedLessonsCount: number;
  notesCount: number;
}

export interface FlatLessonRef {
  sectionIndex: number;
  sectionTitle: string;
  lesson: LessonData;
}
