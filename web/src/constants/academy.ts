import type { ReadingMode } from '../types/academy';

export const SITE_META = {
  NAME: 'Claude Academy',
  DEFAULT_TITLE: 'Claude Academy · Học & Dịch Song ngữ EN / VI',
  DEFAULT_DESCRIPTION:
    'Nền tảng tự học trọn bộ 80 khóa học (995 bài giảng) từ Anthropic & Partner Academy, sắp xếp theo 6 Chứng chỉ, 5 Vai trò và đọc song ngữ EN / VI.',
  META_DESCRIPTION_MAX_LENGTH: 160,
  OG_IMAGE_PATH: '/og-image.png',
  ACADEMY_ORIGIN_URL: 'https://academy.claude.com',
  PARTNER_ACADEMY_URL: 'https://anthropic-partners.skilljar.com',
} as const;

export const STORAGE_KEYS = {
  PREFS: 'ca_study_prefs_v1',
  THEME: 'ca_theme',
  COURSE_TITLES: 'ca_course_titles_vi_v1',
  LESSON_PREFIX: 'ca_lesson_v1:',
  DAILY_LOGS: 'ca_daily_logs_v1',
  SYNC_META: 'ca_sync_meta_v1',
  STORE_EVENT: 'ca-study-store-change',
} as const;

export const DEFAULT_STATS = {
  TOTAL_COURSES: 80,
  TOTAL_LESSONS: 995,
  TOTAL_ROADMAPS: 5,
  TOTAL_CERTIFICATIONS: 6,
  TOTAL_ROLES: 5,
  QUICK_START_COURSE_ID: '02-claude-code-101',
} as const;

export const FONT_SIZE = {
  MIN: 14,
  DEFAULT: 16,
  MAX: 20,
} as const;

export const STUDY_DEFAULTS = {
  WEEKLY_LESSON_GOAL: 5,
  WEEKLY_GOAL_MIN: 1,
  WEEKLY_GOAL_MAX: 100,
  WEEKLY_GOAL_OPTIONS: [3, 5, 7, 10, 15],
  DAILY_MINUTES_GOAL: 20,
  RECENT_LESSONS_LIMIT: 8,
  SCROLL_SAVE_MIN_DELTA_PCT: 2,
  HEATMAP_WEEKS: 16,
  MS_PER_DAY: 86_400_000,
} as const;

export const READING_TRACKING = {
  AUTO_RESUME_MIN_PCT: 10,
  AUTO_RESUME_MAX_PCT: 95,
  BANNER_MIN_PCT: 12,
  SCROLL_SKIP_MS: 900,
  RESUME_DELAY_MS: 120,
  SCROLL_SAVE_DEBOUNCE_MS: 1000,
  STUDY_HEARTBEAT_SEC: 15,
  ANCHOR_TOP_OFFSET_PX: 160,
} as const;

export const SYNC_CONFIG = {
  ENDPOINT: '/api/sync',
  PUSH_DEBOUNCE_MS: 1500,
  MIN_PULL_INTERVAL_MS: 25_000,
} as const;

export const AUTH_RULES = {
  MIN_PASSWORD_LENGTH: 8,
} as const;

export const READING_MODE_OPTIONS: readonly { id: ReadingMode; label: string }[] = [
  { id: 'vi', label: 'Tiếng Việt (VI)' },
  { id: 'peek', label: 'Soi gốc (EN)' },
  { id: 'side-by-side', label: 'Song song (EN | VI)' },
  { id: 'interleaved', label: 'Xen kẽ (EN ↓ VI)' },
  { id: 'en', label: 'Tiếng Anh (EN)' },
];

export const ROUTES = {
  HOME: '/',
  CERTIFICATIONS: '/certifications',
  CERTIFICATION_PATTERN: '/certifications/:certId',
  ROADMAPS: '/roadmaps',
  ROLE_PATTERN: '/roadmaps/role/:roleId',
  UPDATES: '/updates',
  CHEATSHEETS: '/cheatsheets',
  DASHBOARD: '/dashboard',
  NOTEBOOK: '/notebook',
  ACCOUNT: '/account',
  COURSE_PATTERN: '/course/:courseId',
  COURSE_QUIZ_PATTERN: '/course/:courseId/quiz',
  LESSON_PATTERN: '/course/:courseId/:lessonSlug',
  certificationPath: (certId: string): string => `/certifications/${certId}`,
  rolePath: (roleId: string): string => `/roadmaps/role/${roleId}`,
  coursePath: (courseId: string): string => `/course/${courseId}`,
  courseCheatSheetPath: (courseId: string): string => `/course/${courseId}#cheatsheet`,
  courseQuizPath: (courseId: string): string => `/course/${courseId}/quiz`,
  lessonPath: (courseId: string, lessonSlug: string): string =>
    `/course/${courseId}/${lessonSlug}`,
} as const;

export const COURSE_REVIEW_QUIZ_SLUG = '__course_review_quiz__' as const;

export const NAV_ITEMS = [
  {
    to: ROUTES.HOME,
    label: 'Khóa học',
    mobileLabel: 'Kho 80 Khóa học',
    end: true,
    iconKey: 'courses',
  },
  {
    to: ROUTES.CERTIFICATIONS,
    label: 'Chứng chỉ',
    mobileLabel: 'Chứng chỉ & Huy hiệu',
    end: false,
    iconKey: 'certifications',
  },
  {
    to: ROUTES.ROADMAPS,
    label: 'Lộ trình & Vai trò',
    mobileLabel: 'Lộ trình theo Vai trò & Chủ đề',
    end: false,
    iconKey: 'roadmaps',
  },
  {
    to: ROUTES.UPDATES,
    label: 'Cập nhật SDK',
    mobileLabel: 'Cập nhật SDK & Model',
    end: false,
    iconKey: 'updates',
  },
  {
    to: ROUTES.CHEATSHEETS,
    label: 'Cheat Sheet',
    mobileLabel: 'Thư viện Cheat Sheet (80 khóa)',
    end: false,
    iconKey: 'cheatsheets',
  },
  {
    to: ROUTES.DASHBOARD,
    label: 'Tiến độ & Sổ tay',
    mobileLabel: 'Tiến độ & Sổ tay',
    end: false,
    iconKey: 'dashboard',
  },
] as const;

export const FEATURED_COURSES = [
  { id: '01-claude-101', label: 'Claude 101' },
  { id: '02-claude-code-101', label: 'Claude Code 101' },
  { id: '03-claude-platform-101', label: 'Claude Platform 101' },
  { id: '06-ai-fluency-framework-foundations', label: 'AI Fluency Foundations' },
] as const;

export const FILTER_ALL = 'ALL' as const;
export const BACKUP_VERSIONS = [1, 2] as const;
export const BACKUP_CURRENT_VERSION = 2 as const;
export const YOUTUBE_EMBED_BASE_URL = 'https://www.youtube-nocookie.com/embed' as const;

export const UI_TIMING = {
  COPY_FEEDBACK_MS: 1800,
  NOTES_AUTOSAVE_MS: 300,
  SEARCH_FOCUS_DELAY_MS: 30,
} as const;

export const SEARCH_CONFIG = {
  DEFAULT_LIMIT: 14,
  MAX_RESULTS: 28,
  WEIGHTS: {
    BASE: 1,
    EXACT_TITLE: 12,
    ALL_TITLE_TERMS: 6,
    COURSE_MATCH: 4,
    HEADING_MATCH: 3,
    KEYWORD_MATCH: 8,
  },
} as const;

export const TOC_CONFIG = {
  ROOT_MARGIN: '-115px 0px -65% 0px',
  THRESHOLD: 0.01,
  MIN_ITEMS: 2,
} as const;

export const HOME_SKELETON_COUNT = 6 as const;
