export interface GalleryImageItem {
  url: string;
  alt: string;
  moduleTitle: string;
  width?: number;
  height?: number;
  globalIdx: number;
}

export type CourseTab = 'syllabus' | 'cheatsheet' | 'overview';

export interface NextLessonTarget {
  slug: string;
  label: string;
  resume: boolean;
}

export interface LessonTranslationStat {
  translatableCount: number;
  viCount: number;
}
