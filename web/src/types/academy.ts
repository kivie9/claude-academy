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

export type QuizSource = 'academy' | 'partner' | 'generated_review';

export interface QuizOption {
  id: string;
  text: string;
  textVi: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  textVi: string;
  multipleAnswers?: boolean;
  options: QuizOption[];
  correctOptionId: string;
  explanationEn: string;
  explanationVi: string;
}

export interface QuizData {
  quizId: string;
  source: QuizSource;
  title: string;
  titleVi: string;
  academyUrl?: string;
  passingPercentage: number;
  durationMinutes?: number;
  questions: QuizQuestion[];
}

export interface QuizAttemptState {
  bestScore: number;
  totalQuestions: number;
  bestPct: number;
  passed: boolean;
  attempts: number;
  lastScore: number;
  lastPct: number;
  lastAnswers?: Record<string, string>;
  lastAttemptAt: string;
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
  quiz?: QuizData;
  thumbnail?: string;
  durationMinutes?: number;
  lessonType?: string;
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

export interface CourseThumbnail {
  light: string;
  dark: string;
}

export interface CoursePreviewImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface InsideCourseModule {
  title: string;
  titleVi: string;
  sectionIndex: number | null;
  lessonCountLabel: string;
  description: string;
  descriptionVi: string;
  images: CoursePreviewImage[];
}

export interface CheatSheetItem {
  term: string;
  termVi?: string;
  summaryVi: string;
  lessonSlug?: string;
  lessonTitle?: string;
  lessonTitleVi?: string;
  sectionIndex?: number;
  lessonIndex?: number;
}

export interface CheatSheetGroup {
  titleVi: string;
  titleEn?: string;
  items: CheatSheetItem[];
}

export interface CourseCheatSheet {
  summaryVi: string;
  highlights: string[];
  totalItems: number;
  groups: CheatSheetGroup[];
}

export interface CheatSheetIndexEntry {
  courseId: string;
  code: string;
  title: string;
  titleVi: string;
  category: string;
  isPartner: boolean;
  isNewOnAcademy: boolean;
  certifications: string[];
  roles: string[];
  totalLessons: number;
  cheatSheet: CourseCheatSheet;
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
  thumbnail?: CourseThumbnail | null;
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
  quizCount?: number;
  totalQuizQuestions?: number;
  finalQuizLessonSlug?: string | null;
  hasCourseQuiz?: boolean;
  firstLessonSlug: string;
  sectionTitles?: { index: number; title: string; titleVi?: string; lessonCount: number }[];
  cheatSheetHighlights?: string[];
  cheatSheetTerms?: string[];
  cheatSheetCount?: number;
}

export interface CourseOutcomeCard {
  number: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  lessonRange: string;
  lessonRangeVi: string;
  startLessonSlug: string;
  startLabel: string;
  startLabelVi: string;
}

export interface CourseFull extends CourseSummary {
  insideCourse?: InsideCourseModule[];
  courseQuiz?: QuizData | null;
  sections: SectionData[];
  cheatSheet?: CourseCheatSheet | null;
  outcomes?: CourseOutcomeCard[];
  whoThisIsForShort?: string;
  whoThisIsForShortVi?: string;
  beforeYouStartShort?: string;
  beforeYouStartShortVi?: string;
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
  totalQuizzes?: number;
  totalQuizQuestions?: number;
  totalCheatSheetTerms?: number;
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
  keywords?: string[];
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
  quizResult?: QuizAttemptState;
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
