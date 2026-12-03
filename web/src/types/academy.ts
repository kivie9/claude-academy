export type ReadingMode = 'side-by-side' | 'interleaved' | 'en' | 'vi';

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

export interface LessonUserState {
  completed?: boolean;
  completedAt?: string;
  titleVi?: string;
  blocksVi?: Record<string, string>;
  transcriptVi?: Record<string, string>;
  notes?: string;
  updatedAt?: string;
}

export interface StudyPreferences {
  theme: 'light' | 'dark';
  readingMode: ReadingMode;
  readingModeUserSet?: boolean;
  fontSize: number; // px, 14..20
  sidebarOpen: boolean;
  lastVisited?: {
    courseId: string;
    courseTitle: string;
    lessonSlug: string;
    lessonTitle: string;
    visitedAt: string;
  };
}

export interface StudyBackupPayload {
  version: 1;
  exportedAt: string;
  preferences: StudyPreferences;
  courseTitlesVi: Record<string, string>;
  lessons: Record<string, LessonUserState>; // key = `${courseId}/${lessonSlug}`
}
