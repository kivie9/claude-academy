import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Download,
  ExternalLink,
  FileQuestion,
  ListChecks,
  ScrollText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CourseCheatSheet } from '../components/CourseCheatSheet';
import { CourseAcademyOverview } from '../components/course/CourseAcademyOverview';
import { renderCourseIcon } from '../components/CourseIcon';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { COURSE_REVIEW_QUIZ_SLUG, ROUTES } from '../constants/academy';
import { useCourse } from '../hooks/useCourse';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates, useStudyPreferences } from '../hooks/useStudyStore';
import { useAuthSync } from '../lib/AuthSyncProvider';
import { getCourseVisualMeta } from '../lib/courseSections';
import { decodeHtmlAmp } from '../lib/markdown';
import {
  downloadCourseForOffline,
  isCourseCachedOffline,
  OFFLINE_CACHE_EVENT,
} from '../lib/offline';
import {
  deriveLessonStatus,
  getCourseProgressCounts,
  lessonStorageKey,
  toggleLessonCompleted,
  toggleLessonNeedsReview,
} from '../lib/storage';
import { shortCategoryLabel, shortCertLabel, shortRoleLabel } from '../lib/tracks';

interface GalleryImageItem {
  url: string;
  alt: string;
  moduleTitle: string;
  width?: number;
  height?: number;
  globalIdx: number;
}

interface LearnItem {
  heading: string;
  detail?: string;
}

type CourseLang = 'vi' | 'en';
const COURSE_LANG_STORAGE_KEY = 'ca_course_lang';

const POLYGON_SEAL_POINTS =
  '100,12 144,24 176,56 188,100 176,144 144,176 100,188 56,176 24,144 12,100 24,56 56,24';

function readInitialCourseLang(defaultMode: string): CourseLang {
  try {
    const saved = window.localStorage.getItem(COURSE_LANG_STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    // ignore storage access errors
  }
  return defaultMode === 'en' ? 'en' : 'vi';
}

export const CoursePage: React.FC = () => {
  const { courseId = '' } = useParams();
  const { hash } = useLocation();
  const { course, error, loading } = useCourse(courseId);
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const { user } = useAuthSync();
  const isOnline = useOnlineStatus();

  const [lang, setLang] = useState<CourseLang>(() => readInitialCourseLang(prefs.readingMode));
  const [mobileTab, setMobileTab] = useState<'outline' | 'overview'>('outline');
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Set<number>>(() => new Set());
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [cheatSheetExpandSignal, setCheatSheetExpandSignal] = useState(0);
  const [isCachedOffline, setIsCachedOffline] = useState(false);
  const [savingOffline, setSavingOffline] = useState(false);

  const isEn = lang === 'en';

  useEffect(() => {
    let active = true;
    const check = (): void => {
      void isCourseCachedOffline(courseId).then((cached) => {
        if (active) setIsCachedOffline(cached);
      });
    };
    check();
    window.addEventListener(OFFLINE_CACHE_EVENT, check);
    return () => {
      active = false;
      window.removeEventListener(OFFLINE_CACHE_EVENT, check);
    };
  }, [courseId]);

  const handleSaveCourseOffline = async (): Promise<void> => {
    if (!course || isCachedOffline || savingOffline || !isOnline) return;
    setSavingOffline(true);
    try {
      await downloadCourseForOffline(course.id);
      setIsCachedOffline(true);
    } finally {
      setSavingOffline(false);
    }
  };

  const setCourseLang = (next: CourseLang): void => {
    setLang(next);
    try {
      window.localStorage.setItem(COURSE_LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage access errors
    }
  };

  useEffect(() => {
    setMobileTab(hash === '#cheatsheet' ? 'overview' : 'outline');
    setAboutExpanded(false);
    setLightboxIdx(null);
    setCheatSheetExpandSignal(0);
  }, [courseId, hash]);

  useEffect(() => {
    if (hash === '#cheatsheet' && course?.cheatSheet) {
      setMobileTab('overview');
      setCheatSheetExpandSignal((n) => n + 1);
      const id = window.setTimeout(() => {
        document.getElementById('cheatsheet')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
      return () => window.clearTimeout(id);
    }
  }, [hash, course?.id, course?.cheatSheet]);

  const { galleryImages, moduleImageOffsets } = useMemo(() => {
    const list: GalleryImageItem[] = [];
    const offsets: number[] = [];

    for (const mod of course?.insideCourse || []) {
      const modTitle = isEn ? mod.title || mod.titleVi : mod.titleVi || mod.title;
      offsets.push(list.length);
      for (const img of mod.images || []) {
        list.push({
          url: img.url,
          alt: img.alt,
          moduleTitle: modTitle,
          width: img.width,
          height: img.height,
          globalIdx: list.length,
        });
      }
    }
    return { galleryImages: list, moduleImageOffsets: offsets };
  }, [course?.insideCourse, isEn]);

  useEffect(() => {
    if (lightboxIdx === null || galleryImages.length === 0) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, galleryImages.length]);

  usePageMeta(
    course ? (isEn ? course.title : course.titleVi || course.title) : null,
    course
      ? isEn
        ? course.tagline || course.taglineVi
        : course.taglineVi || course.tagline
      : null
  );

  const progress = useMemo(() => {
    if (!course) return { completedCount: 0, translatedLessonsCount: 0, notesCount: 0 };
    return getCourseProgressCounts(course.id, allStates);
  }, [course, allStates]);

  const nextLesson = useMemo(() => {
    if (!course) {
      return {
        slug: '',
        shortTitle: '',
        resume: false,
        thumbnail: undefined as string | undefined,
        durationMinutes: undefined as number | undefined,
        globalNumber: 1,
      };
    }
    let latestInProgress: {
      slug: string;
      shortTitle: string;
      visitedAt: string;
      thumbnail?: string;
      durationMinutes?: number;
      globalNumber: number;
    } | null = null;
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        const st = allStates[lessonStorageKey(course.id, les.slug)];
        if (deriveLessonStatus(st) === 'in_progress') {
          const visitedAt = st?.lastVisitedAt || st?.updatedAt || '';
          if (!latestInProgress || visitedAt > latestInProgress.visitedAt) {
            latestInProgress = {
              slug: les.slug,
              shortTitle: isEn ? les.title || les.titleVi : les.titleVi || les.title,
              visitedAt,
              thumbnail: les.thumbnail,
              durationMinutes: les.durationMinutes,
              globalNumber: les.globalIndex,
            };
          }
        }
      }
    }
    if (latestInProgress) {
      return {
        slug: latestInProgress.slug,
        shortTitle: latestInProgress.shortTitle,
        resume: true,
        thumbnail: latestInProgress.thumbnail,
        durationMinutes: latestInProgress.durationMinutes,
        globalNumber: latestInProgress.globalNumber,
      };
    }
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        const st = allStates[lessonStorageKey(course.id, les.slug)];
        if (!st?.completed) {
          return {
            slug: les.slug,
            shortTitle: isEn ? les.title || les.titleVi : les.titleVi || les.title,
            resume: false,
            thumbnail: les.thumbnail,
            durationMinutes: les.durationMinutes,
            globalNumber: les.globalIndex,
          };
        }
      }
    }
    const firstLes = course.sections[0]?.lessons[0];
    return {
      slug: course.firstLessonSlug,
      shortTitle: firstLes ? (isEn ? firstLes.title || firstLes.titleVi : firstLes.titleVi || firstLes.title) : '',
      resume: false,
      thumbnail: firstLes?.thumbnail,
      durationMinutes: firstLes?.durationMinutes,
      globalNumber: firstLes?.globalIndex || 1,
    };
  }, [course, allStates, isEn]);

  useEffect(() => {
    if (!course) {
      setCollapsedSections(new Set());
      return;
    }
    if (course.totalLessons > 20 && course.sections.length > 3) {
      const keepOpen = new Set<number>();
      if (course.sections[0]) keepOpen.add(course.sections[0].index);
      if (nextLesson.slug) {
        const targetSec = course.sections.find((s) =>
          s.lessons.some((l) => l.slug === nextLesson.slug)
        );
        if (targetSec) keepOpen.add(targetSec.index);
      }
      setCollapsedSections(
        new Set(course.sections.filter((s) => !keepOpen.has(s.index)).map((s) => s.index))
      );
    } else {
      setCollapsedSections(new Set());
    }
  }, [course?.id]);

  if (error) {
    return (
      <ErrorBanner
        message={error}
        backTo={ROUTES.HOME}
        backLabel="Quay lại danh sách khóa học"
      />
    );
  }

  if (loading && !course) {
    return <PageSkeleton />;
  }

  if (!course) {
    return (
      <ErrorBanner
        message="Không tìm thấy dữ liệu khóa học."
        backTo={ROUTES.HOME}
        backLabel="Quay lại danh sách khóa học"
      />
    );
  }

  const isLongCourse = course.totalLessons > 20 && course.sections.length > 3;

  const toggleSection = (secIndex: number): void => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(secIndex)) next.delete(secIndex);
      else next.add(secIndex);
      return next;
    });
  };

  const allCollapsed =
    course.sections.length > 0 && course.sections.every((s) => collapsedSections.has(s.index));

  const toggleAllSections = (): void => {
    if (allCollapsed) {
      setCollapsedSections(new Set());
    } else {
      setCollapsedSections(new Set(course.sections.map((s) => s.index)));
    }
  };

  const jumpToSection = (secIndex: number): void => {
    setMobileTab('outline');
    setCollapsedSections((prev) => {
      if (!prev.has(secIndex)) return prev;
      const next = new Set(prev);
      next.delete(secIndex);
      return next;
    });
    window.setTimeout(() => {
      document.getElementById(`outline-section-${secIndex}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 50);
  };

  const handleOpenCheatSheet = (): void => {
    setMobileTab('overview');
    setCheatSheetExpandSignal((n) => n + 1);
    window.setTimeout(() => {
      document.getElementById('cheatsheet')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const { tone, icon } = getCourseVisualMeta(course);
  const currentTitleVi = course.titleVi;
  const effectiveTranslatedCount = Math.max(
    progress.translatedLessonsCount,
    course.preTranslatedLessons || 0
  );
  const completedPct =
    course.totalLessons > 0 ? Math.round((progress.completedCount / course.totalLessons) * 100) : 0;

  const finalQuizTarget = course.finalQuizLessonSlug
    ? ROUTES.lessonPath(course.id, course.finalQuizLessonSlug)
    : course.courseQuiz
      ? ROUTES.courseQuizPath(course.id)
      : null;
  const finalQuizKey = course.finalQuizLessonSlug || COURSE_REVIEW_QUIZ_SLUG;
  const finalQuizAttempt = allStates[lessonStorageKey(course.id, finalQuizKey)]?.quizResult;

  const quizCount =
    course.stats?.quizzes || (course.finalQuizLessonSlug ? course.quizCount || 1 : 0);
  const hasCertificate =
    Boolean(course.stats?.certificate) || (course.certifications?.length ?? 0) > 0;
  const hasAcademyCardsLayout = Boolean(course.outcomes && course.outcomes.length > 0);

  const thumbUrl = course.thumbnail
    ? prefs.theme === 'dark'
      ? course.thumbnail.dark
      : course.thumbnail.light
    : null;

  const insideModules = course.insideCourse || [];
  const aboutParagraphs = isEn
    ? course.about.length
      ? course.about
      : course.aboutVi
    : course.aboutVi.length
      ? course.aboutVi
      : course.about;
  const visibleAboutParagraphs =
    aboutParagraphs.length > 3 && !aboutExpanded ? aboutParagraphs.slice(0, 3) : aboutParagraphs;
  const prerequisitesList = isEn
    ? course.prerequisites.length
      ? course.prerequisites
      : course.prerequisitesVi
    : course.prerequisitesVi.length
      ? course.prerequisitesVi
      : course.prerequisites;
  const audienceList = isEn
    ? course.audience.length
      ? course.audience
      : course.audienceVi
    : course.audienceVi.length
      ? course.audienceVi
      : course.audience;

  const explicitObjectives = isEn
    ? course.learningObjectives.length
      ? course.learningObjectives
      : course.learningObjectivesVi
    : course.learningObjectivesVi.length
      ? course.learningObjectivesVi
      : course.learningObjectives;
  const isExplicitObjectives = explicitObjectives.length > 0;

  const learnItems: LearnItem[] = isExplicitObjectives
    ? explicitObjectives.map((obj) => ({ heading: obj }))
    : insideModules.length > 0
      ? insideModules.map((mod) => ({
          heading: isEn ? mod.title || mod.titleVi : mod.titleVi || mod.title,
          detail: isEn ? mod.description || mod.descriptionVi : mod.descriptionVi || mod.description,
        }))
      : course.sections.map((sec) => ({
          heading: isEn
            ? decodeHtmlAmp(sec.title) || sec.titleVi
            : sec.titleVi || decodeHtmlAmp(sec.title),
          detail: isEn
            ? sec.summary ||
              sec.summaryVi ||
              sec.lessons
                .slice(0, 3)
                .map((l) => l.title || l.titleVi)
                .join(' · ')
            : sec.summaryVi ||
              sec.summary ||
              sec.lessons
                .slice(0, 3)
                .map((l) => l.titleVi || l.title)
                .join(' · '),
        }));

  const primaryCtaLabel = isEn
    ? progress.completedCount > 0 || nextLesson.resume
      ? 'Continue course'
      : 'Start course'
    : progress.completedCount > 0 || nextLesson.resume
      ? 'Tiếp tục học'
      : 'Bắt đầu khóa học';

  const heroBandBg = `var(--hero-${tone}-bg)`;
  const heroSealFill = `var(--hero-${tone}-seal)`;

  return (
    <div>
      {/* Full-Bleed Pastel Hero Band */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundColor: heroBandBg,
          boxShadow: 'var(--hero-edge-shadow)',
        }}
      >
        <div className="mx-auto flex w-full max-w-[1160px] items-stretch gap-8 lg:gap-12 px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-9 lg:pb-12 lg:min-h-[348px]">
          <div className="min-w-0 flex-1 lg:max-w-[740px] flex flex-col">
            <div className="mb-5 lg:mb-8 flex items-center justify-between gap-3">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-[13px] font-medium min-w-0"
                style={{ color: 'var(--hero-ink-secondary)' }}
              >
                <Link
                  to={ROUTES.HOME}
                  className="inline-flex shrink-0 items-center gap-1.5 no-underline transition-colors hover:underline"
                  style={{ color: 'var(--hero-ink-secondary)' }}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{isEn ? 'Courses' : 'Khóa học'}</span>
                </Link>
                <span className="shrink-0" style={{ color: 'var(--hero-ink-muted)' }}>
                  /
                </span>
                <span className="truncate">{shortCategoryLabel(course.category)}</span>
              </nav>

              <div
                role="tablist"
                aria-label={isEn ? 'Course page language' : 'Ngôn ngữ trang khóa học'}
                className="inline-flex shrink-0 items-center rounded-full border p-0.5 text-[11.5px] font-semibold"
                style={{
                  backgroundColor: 'var(--hero-chip-bg)',
                  borderColor: 'var(--hero-chip-border)',
                }}
              >
                {(['vi', 'en'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCourseLang(code)}
                      className="rounded-full px-2.5 py-0.5 uppercase tracking-wide transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--hero-cta-bg)' : 'transparent',
                        color: active ? 'var(--hero-cta-ink)' : 'var(--hero-ink-secondary)',
                      }}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h1
                  className="font-serif-editorial text-[28px] sm:text-[34px] lg:text-[38px] font-medium leading-[1.15] tracking-[-0.025em]"
                  style={{ color: 'var(--hero-ink)' }}
                >
                  {course.title}
                </h1>
                {!isEn && currentTitleVi && currentTitleVi !== course.title && (
                  <p
                    className="mt-1 text-[15px] font-medium"
                    style={{ color: 'var(--hero-ink-secondary)' }}
                  >
                    {currentTitleVi}
                  </p>
                )}
              </div>

              {/* Compact mobile medallion */}
              <div className="shrink-0 lg:hidden">
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={course.title}
                    className="h-16 w-16 object-contain select-none"
                  />
                ) : (
                  <div className="relative flex h-16 w-16 items-center justify-center">
                    <svg
                      viewBox="0 0 200 200"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <polygon points={POLYGON_SEAL_POINTS} fill={heroSealFill} />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center">
                      {renderCourseIcon(icon, 'h-6 w-6', 'var(--hero-ink)', 1.5)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {(course.taglineVi || course.tagline) && (
              <p
                className="mt-3 max-w-[42em] text-[15.5px] sm:text-[17px] leading-[1.56]"
                style={{ color: 'var(--hero-ink-secondary)' }}
              >
                {isEn ? course.tagline || course.taglineVi : course.taglineVi || course.tagline}
              </p>
            )}

            {/* Metadata Pill Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium"
                style={{
                  backgroundColor: 'var(--hero-chip-bg)',
                  borderColor: 'var(--hero-chip-border)',
                  color: 'var(--hero-ink-secondary)',
                }}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--hero-ink)' }} />
                <span>
                  {course.totalLessons} {isEn ? 'lessons' : 'bài học'}
                </span>
              </span>

              {course.stats?.video_hours && (
                <span
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--hero-chip-bg)',
                    borderColor: 'var(--hero-chip-border)',
                    color: 'var(--hero-ink-secondary)',
                  }}
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--hero-ink)' }} />
                  <span>
                    {course.stats.video_hours} {isEn ? 'hr' : 'giờ'}
                  </span>
                </span>
              )}

              {quizCount > 0 && (
                <span
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--hero-chip-bg)',
                    borderColor: 'var(--hero-chip-border)',
                    color: 'var(--hero-ink-secondary)',
                  }}
                >
                  <ListChecks className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--hero-ink)' }} />
                  <span>
                    {quizCount} {isEn && quizCount > 1 ? 'quizzes' : 'quiz'}
                  </span>
                </span>
              )}

              {hasCertificate && (
                <span
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--hero-chip-bg)',
                    borderColor: 'var(--hero-chip-border)',
                    color: 'var(--hero-ink-secondary)',
                  }}
                >
                  <Award className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--hero-ink)' }} />
                  <span>{isEn ? 'Completion badge' : 'Chứng chỉ hoàn thành'}</span>
                </span>
              )}

              {course.isPartner ? (
                <span
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--hero-chip-bg)',
                    borderColor: 'var(--hero-chip-border)',
                    color: 'var(--hero-ink-secondary)',
                  }}
                >
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: 'var(--hero-ink)' }}
                  />
                  <span>Partner Academy</span>
                </span>
              ) : course.isNewOnAcademy ? (
                <span
                  className="inline-flex h-7 items-center rounded-full border px-2.5 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--hero-chip-bg)',
                    borderColor: 'var(--hero-chip-border)',
                    color: 'var(--hero-ink)',
                  }}
                >
                  {isEn ? 'New' : 'Mới'}
                </span>
              ) : null}
            </div>

            {/* Certifications & Roles Tag Links */}
            {((course.certifications && course.certifications.length > 0) ||
              (course.roles && course.roles.length > 0)) && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {(course.certifications || []).map((cid) => (
                  <Link
                    key={cid}
                    to={ROUTES.certificationPath(cid)}
                    className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium no-underline transition-colors hover:underline"
                    style={{
                      backgroundColor: 'var(--hero-chip-bg)',
                      borderColor: 'var(--hero-chip-border)',
                      color: 'var(--hero-ink)',
                    }}
                  >
                    <Award className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--hero-ink)' }} />
                    <span>
                      {isEn ? 'Certification' : 'Chứng chỉ'}: {shortCertLabel(cid)}
                    </span>
                  </Link>
                ))}
                {(course.roles || []).map((rid) => (
                  <Link
                    key={rid}
                    to={ROUTES.rolePath(rid)}
                    className="inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium no-underline transition-colors hover:underline"
                    style={{
                      backgroundColor: 'var(--hero-chip-bg)',
                      borderColor: 'var(--hero-chip-border)',
                      color: 'var(--hero-ink-secondary)',
                    }}
                  >
                    <Briefcase
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: 'var(--hero-ink)' }}
                    />
                    <span>
                      {isEn ? 'Role' : 'Vai trò'}: {shortRoleLabel(rid)}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {/* Progress Track */}
            <div className="mt-5 max-w-[390px]">
              <div
                className="h-[5px] w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--hero-track)' }}
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${completedPct}%`,
                    minWidth: progress.completedCount > 0 ? '8px' : undefined,
                    backgroundColor:
                      completedPct === 100 ? 'var(--success)' : 'var(--hero-progress)',
                  }}
                />
              </div>

              <p
                className="mt-2 text-[12.5px] leading-snug"
                style={{ color: 'var(--hero-ink-secondary)' }}
              >
                {isEn ? (
                  <>
                    <strong className="font-semibold" style={{ color: 'var(--hero-ink)' }}>
                      {progress.completedCount}
                    </strong>{' '}
                    of {course.totalLessons} completed
                    {completedPct === 100
                      ? ' · Course completed'
                      : nextLesson.shortTitle
                        ? ` · Next: ${nextLesson.shortTitle}`
                        : ''}
                  </>
                ) : (
                  <>
                    <strong className="font-semibold" style={{ color: 'var(--hero-ink)' }}>
                      {progress.completedCount}
                    </strong>{' '}
                    / {course.totalLessons} bài hoàn thành
                    {completedPct === 100
                      ? ' · Đã hoàn thành khóa học'
                      : nextLesson.shortTitle
                        ? ` · Tiếp theo: ${nextLesson.shortTitle}`
                        : ''}
                  </>
                )}
              </p>

              <p className="mt-1 text-[12px]" style={{ color: 'var(--hero-ink-muted)' }}>
                {isEn ? (
                  <>
                    {user ? 'Synced to your personal account' : 'Progress saved in this browser'} ·{' '}
                    Course {course.code}
                  </>
                ) : (
                  <>
                    {user
                      ? 'Đang đồng bộ trên tài khoản cá nhân'
                      : 'Lưu tiến độ cục bộ trên trình duyệt'}{' '}
                    ·{' '}
                    {effectiveTranslatedCount > 0
                      ? `Đã dịch VI ${effectiveTranslatedCount}/${course.totalLessons}`
                      : 'Bản gốc EN'}{' '}
                    · Khóa {course.code}
                  </>
                )}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {nextLesson.slug && (
                <Link
                  to={`${ROUTES.lessonPath(course.id, nextLesson.slug)}${nextLesson.resume ? '?resume=1' : ''}`}
                  className="hero-cta inline-flex h-11 sm:h-10 max-sm:w-full items-center justify-center gap-2 rounded-[10px] px-4 text-[13.5px] font-medium no-underline transition-colors"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              )}

              {finalQuizTarget && (
                <Link
                  to={finalQuizTarget}
                  className="hero-ghost-btn inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] px-3.5 text-[13.5px] font-medium no-underline transition-colors"
                >
                  <FileQuestion className="h-4 w-4 shrink-0" />
                  <span>{isEn ? 'Practice Quiz' : 'Ôn tập Quiz'}</span>
                  {finalQuizAttempt ? (
                    <span className="font-mono-tabular text-xs font-semibold">
                      · {finalQuizAttempt.bestPct}%
                      {finalQuizAttempt.passed ? (isEn ? ' Pass' : ' Đạt') : ''}
                    </span>
                  ) : course.courseQuiz ? (
                    <span className="font-mono-tabular text-xs opacity-75">
                      ({course.courseQuiz.questions.length})
                    </span>
                  ) : null}
                </Link>
              )}

              {course.cheatSheet && (
                <button
                  type="button"
                  onClick={handleOpenCheatSheet}
                  className="hero-ghost-btn inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] px-3.5 text-[13.5px] font-medium transition-colors"
                >
                  <ScrollText className="h-4 w-4 shrink-0" />
                  <span>Cheat Sheet</span>
                  <span className="font-mono-tabular text-xs opacity-75">
                    ({course.cheatSheet.totalItems})
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => void handleSaveCourseOffline()}
                disabled={isCachedOffline || savingOffline || !isOnline}
                className="hero-ghost-btn inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] px-3.5 text-[13.5px] font-medium transition-colors disabled:opacity-75"
                title={
                  isCachedOffline
                    ? isEn
                      ? 'Saved for offline reading'
                      : 'Khóa học này đã sẵn sàng đọc offline'
                    : isEn
                      ? 'Save this course for offline reading'
                      : 'Tải khóa học này để đọc khi ngoại tuyến'
                }
              >
                {isCachedOffline ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />
                    <span>{isEn ? 'Saved offline' : 'Đã lưu offline'}</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 shrink-0" />
                    <span>
                      {savingOffline
                        ? isEn
                          ? 'Saving...'
                          : 'Đang lưu...'
                        : isEn
                          ? 'Save offline'
                          : 'Lưu offline'}
                    </span>
                  </>
                )}
              </button>

              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1 px-2 text-[13px] font-medium no-underline hover:underline"
                style={{ color: 'var(--hero-ink-secondary)' }}
              >
                <span>{isEn ? 'Original page' : 'Mở trang gốc'}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Decorative Illustration / Next-Lesson Preview Card */}
          <div className="hidden lg:flex w-[320px] xl:w-[390px] shrink-0 items-center justify-center relative">
            <div
              className="hero-dot-halo pointer-events-none absolute -inset-x-8 -top-10 -bottom-14"
              aria-hidden="true"
            />
            {nextLesson.thumbnail && nextLesson.slug ? (
              <Link
                to={`${ROUTES.lessonPath(course.id, nextLesson.slug)}${nextLesson.resume ? '?resume=1' : ''}`}
                className="group relative z-10 block w-full aspect-video overflow-hidden rounded-2xl border shadow-md no-underline"
                style={{
                  borderColor: 'var(--hero-chip-border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <img
                  src={nextLesson.thumbnail}
                  alt={nextLesson.shortTitle || course.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-3.5 text-white">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-white/85">
                    <span>
                      {isEn
                        ? `Lesson ${nextLesson.globalNumber}`
                        : `Bài ${nextLesson.globalNumber}`}
                    </span>
                    {nextLesson.durationMinutes && (
                      <span className="font-mono-tabular">
                        {nextLesson.durationMinutes} {isEn ? 'min' : 'phút'}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 truncate text-sm font-semibold">
                    {nextLesson.shortTitle}
                  </div>
                </div>
              </Link>
            ) : thumbUrl ? (
              <img
                src={thumbUrl}
                alt={course.title}
                className="relative z-10 w-[238px] xl:w-[258px] h-auto object-contain select-none pointer-events-none"
              />
            ) : (
              <div className="relative z-10 flex h-[204px] w-[204px] items-center justify-center">
                <svg
                  width={204}
                  height={204}
                  viewBox="0 0 200 200"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <polygon points={POLYGON_SEAL_POINTS} fill={heroSealFill} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center">
                  {renderCourseIcon(icon, 'h-14 w-14', 'var(--hero-ink)', 1.35)}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {hasAcademyCardsLayout ? (
        <CourseAcademyOverview
          course={course}
          isEn={isEn}
          allStates={allStates}
          nextLessonSlug={nextLesson.slug}
          aboutParagraphs={aboutParagraphs}
          prerequisitesList={prerequisitesList}
          audienceList={audienceList}
          explicitObjectives={explicitObjectives}
          cheatSheetExpandSignal={cheatSheetExpandSignal}
          initialTab={hash === '#cheatsheet' ? 'about' : 'lessons'}
        />
      ) : (
      <>
      {/* Mobile-Only Sticky Tab Switcher */}
      <div
        className="sticky top-14 z-20 border-b px-4 py-2 backdrop-blur-md lg:hidden"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'color-mix(in srgb, var(--bg) 92%, transparent)',
        }}
      >
        <div
          role="tablist"
          aria-label={isEn ? 'Course sections view' : 'Chế độ xem khóa học'}
          className="grid w-full grid-cols-2 rounded-lg border p-1 gap-1"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'outline'}
            onClick={() => setMobileTab('outline')}
            className="inline-flex min-h-[36px] items-center justify-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: mobileTab === 'outline' ? 'var(--surface)' : 'transparent',
              color: mobileTab === 'outline' ? 'var(--accent)' : 'var(--ink-secondary)',
              boxShadow: mobileTab === 'outline' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>{isEn ? 'Lessons' : 'Bài học'}</span>
            <span
              className="font-mono-tabular rounded-full px-1.5 py-0.5 text-[11px]"
              style={{
                backgroundColor:
                  mobileTab === 'outline' ? 'var(--accent-soft)' : 'var(--surface)',
                color: mobileTab === 'outline' ? 'var(--accent)' : 'var(--ink-muted)',
              }}
            >
              {course.totalLessons}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'overview'}
            onClick={() => setMobileTab('overview')}
            className="inline-flex min-h-[36px] items-center justify-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: mobileTab === 'overview' ? 'var(--surface)' : 'transparent',
              color: mobileTab === 'overview' ? 'var(--accent)' : 'var(--ink-secondary)',
              boxShadow: mobileTab === 'overview' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <ListChecks className="h-4 w-4 shrink-0" />
            <span>{isEn ? 'Overview' : 'Tổng quan'}</span>
            {(galleryImages.length > 0 || course.cheatSheet) && (
              <span
                className="font-mono-tabular rounded-full px-1.5 py-0.5 text-[11px]"
                style={{
                  backgroundColor:
                    mobileTab === 'overview' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: mobileTab === 'overview' ? 'var(--accent)' : 'var(--ink-muted)',
                }}
              >
                {galleryImages.length > 0
                  ? `${galleryImages.length}`
                  : course.cheatSheet?.totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Below-the-Fold 2-Column Editorial Body */}
      <div className="mx-auto flex w-full max-w-[1160px] flex-col lg:flex-row items-start gap-8 lg:gap-12 px-4 py-6 sm:px-6 lg:px-8 lg:py-11">
        {/* Left Main Column */}
        <div
          className={`${mobileTab === 'overview' ? 'block' : 'hidden'} lg:block min-w-0 w-full lg:flex-1 lg:max-w-[740px] space-y-8`}
        >
          {/* "What you'll learn" Card */}
          {learnItems.length > 0 && (
            <section className="card-ring px-5 py-5 sm:px-6 sm:py-6">
              <h2
                className="font-serif-editorial text-[16.5px] font-medium"
                style={{ color: 'var(--ink)' }}
              >
                {isEn ? "What you'll learn" : 'Bạn sẽ học được gì'}
              </h2>
              <p className="mt-0.5 text-[13px]" style={{ color: 'var(--ink-muted)' }}>
                {isEn
                  ? isExplicitObjectives
                    ? "By the end of this course, you'll be able to"
                    : `Key topics across ${course.totalSections} sections`
                  : isExplicitObjectives
                    ? 'Sau khi hoàn thành khóa học này, bạn sẽ có thể'
                    : `Nội dung trọng tâm qua ${course.totalSections} chương học`}
              </p>

              <ul className="mt-4 space-y-3">
                {learnItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <ChevronRight
                      className="mt-[3px] h-3.5 w-3.5 shrink-0"
                      style={{ color: 'var(--ink-muted)' }}
                    />
                    <div className="min-w-0 flex-1 text-[14.5px] leading-[1.55]">
                      {item.detail ? (
                        <>
                          <span className="font-medium" style={{ color: 'var(--ink)' }}>
                            {item.heading}
                          </span>
                          <span style={{ color: 'var(--ink-secondary)' }}> — {item.detail}</span>
                        </>
                      ) : (
                        <span style={{ color: 'var(--ink)' }}>{item.heading}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Editorial Prose Block */}
          {(aboutParagraphs.length > 0 ||
            prerequisitesList.length > 0 ||
            audienceList.length > 0) && (
            <section className="space-y-4">
              {aboutParagraphs.length > 0 && (
                <div
                  className="space-y-3.5 text-[15.5px] leading-[1.7]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {visibleAboutParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {aboutParagraphs.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setAboutExpanded((prev) => !prev)}
                      className="text-xs font-semibold hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      {isEn
                        ? aboutExpanded
                          ? 'Show less'
                          : `Read more (${aboutParagraphs.length - 3} more)`
                        : aboutExpanded
                          ? 'Thu gọn'
                          : `Đọc thêm (${aboutParagraphs.length - 3} đoạn nữa)`}
                    </button>
                  )}
                </div>
              )}

              {prerequisitesList.length > 0 && (
                <div>
                  <h2
                    className="font-serif-editorial mt-9 mb-3 text-[21px] sm:text-[22px] font-medium tracking-tight"
                    style={{ color: 'var(--ink)' }}
                  >
                    {isEn ? 'Prerequisites' : 'Yêu cầu trước khi học'}
                  </h2>
                  <ul
                    className="list-disc pl-5 space-y-2 text-[15px] leading-[1.65]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {prerequisitesList.map((pre, idx) => (
                      <li key={idx}>{pre}</li>
                    ))}
                  </ul>
                </div>
              )}

              {audienceList.length > 0 && (
                <div>
                  <h2
                    className="font-serif-editorial mt-9 mb-3 text-[21px] sm:text-[22px] font-medium tracking-tight"
                    style={{ color: 'var(--ink)' }}
                  >
                    {isEn ? 'Who this course is for' : 'Khóa học này dành cho ai'}
                  </h2>
                  {audienceList.length === 1 ? (
                    <p
                      className="text-[15px] leading-[1.68]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {audienceList[0]}
                    </p>
                  ) : (
                    <ul
                      className="list-disc pl-5 space-y-2 text-[15px] leading-[1.65]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {audienceList.map((aud, idx) => (
                        <li key={idx}>{aud}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Inside this course / Visual Previews */}
          {insideModules.length > 0 && (
            <section className="border-t pt-7" style={{ borderColor: 'var(--border)' }}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2
                  className="font-serif-editorial text-[21px] sm:text-[22px] font-medium tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {isEn ? 'Inside this course' : 'Bên trong khóa học'}
                </h2>
                {galleryImages.length > 0 && (
                  <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {isEn ? 'Click any image to enlarge' : 'Bấm vào ảnh để phóng to'}
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-7">
                {insideModules.map((mod, mIdx) => {
                  const modImages = mod.images || [];
                  const startImgIdx = moduleImageOffsets[mIdx] ?? 0;
                  const modTitle = isEn ? mod.title || mod.titleVi : mod.titleVi || mod.title;
                  const modDesc = isEn
                    ? mod.description || mod.descriptionVi
                    : mod.descriptionVi || mod.description;
                  const localizedCount = mod.lessonCountLabel
                    ? isEn
                      ? mod.lessonCountLabel
                      : mod.lessonCountLabel.replace(/\blessons?\b/i, 'bài học')
                    : '';
                  const gridCols =
                    modImages.length === 3 || (modImages.length >= 5 && modImages.length % 3 === 0)
                      ? 'grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-2';

                  return (
                    <div key={mIdx} className="space-y-2.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3
                          className="font-serif-editorial text-[17px] font-medium"
                          style={{ color: 'var(--ink)' }}
                        >
                          {mod.sectionIndex !== null ? (
                            <button
                              type="button"
                              onClick={() => jumpToSection(mod.sectionIndex as number)}
                              className="text-left hover:underline"
                              style={{ color: 'var(--ink)' }}
                            >
                              {modTitle}
                            </button>
                          ) : (
                            modTitle
                          )}
                          {!isEn && mod.titleVi && mod.titleVi !== mod.title && (
                            <span
                              className="ml-2 text-xs font-normal"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              ({mod.title})
                            </span>
                          )}
                        </h3>
                        {localizedCount && (
                          <span
                            className="font-mono-tabular shrink-0 text-xs"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {localizedCount}
                          </span>
                        )}
                      </div>

                      {modDesc && (
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {modDesc}
                        </p>
                      )}

                      {modImages.length > 0 && (
                        <div className={`grid gap-2.5 sm:gap-3.5 pt-1 ${gridCols}`}>
                          {modImages.map((img, iIdx) => {
                            const globalIdx = startImgIdx + iIdx;
                            return (
                              <button
                                key={img.url + iIdx}
                                type="button"
                                onClick={() => setLightboxIdx(globalIdx)}
                                aria-label={img.alt || modTitle}
                                title={isEn ? 'Click to enlarge' : 'Bấm để phóng to ảnh'}
                                className="group overflow-hidden rounded-xl border text-left transition-shadow hover:shadow-md"
                                style={{
                                  borderColor: 'var(--border)',
                                  backgroundColor: 'var(--surface)',
                                  boxShadow: 'var(--shadow-card)',
                                }}
                              >
                                <img
                                  src={img.url}
                                  alt={img.alt}
                                  width={img.width}
                                  height={img.height}
                                  loading="lazy"
                                  className="block h-auto w-full transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Cheat Sheet */}
          {course.cheatSheet && (
            <section id="cheatsheet" className="scroll-mt-24">
              <CourseCheatSheet
                courseId={course.id}
                courseCode={course.code}
                courseTitle={isEn ? course.title : course.titleVi || course.title}
                cheatSheet={course.cheatSheet}
                defaultExpanded={hash === '#cheatsheet'}
                expandTrigger={cheatSheetExpandSignal}
              />
            </section>
          )}
        </div>

        {/* Right Sidebar — Course Outline */}
        <aside
          aria-label={isEn ? 'Course outline' : 'Danh sách bài học'}
          className={`${mobileTab === 'outline' ? 'block' : 'hidden'} lg:block w-full lg:w-[300px] xl:w-[320px] shrink-0 self-start`}
        >
          <div>
            {/* Mobile-only summary + Expand/Collapse all */}
            <div className="mb-3 flex items-center justify-between gap-2 lg:hidden">
              <div className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                  {course.totalSections} {isEn ? 'sections' : 'chương'} · {course.totalLessons}{' '}
                  {isEn ? 'lessons' : 'bài'}
                </span>
                <span className="hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
                  {' '}
                  · {isEn ? 'Tap ○ to check off' : 'Chạm ○ để đánh dấu'}
                </span>
              </div>
              {course.sections.length > 1 && (
                <button
                  type="button"
                  onClick={toggleAllSections}
                  className="shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {isEn
                    ? allCollapsed
                      ? 'Expand all'
                      : 'Collapse all'
                    : allCollapsed
                      ? 'Mở tất cả'
                      : 'Thu gọn tất cả'}
                </button>
              )}
            </div>

            {isLongCourse && (
              <div
                className="mb-3 hidden lg:flex items-center justify-between px-2 text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                <span className="font-mono-tabular">
                  {course.totalSections} {isEn ? 'sections' : 'chương'} · {course.totalLessons}{' '}
                  {isEn ? 'lessons' : 'bài'}
                </span>
                <button
                  type="button"
                  onClick={toggleAllSections}
                  className="font-medium hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {isEn
                    ? allCollapsed
                      ? 'Expand all'
                      : 'Collapse'
                    : allCollapsed
                      ? 'Mở tất cả'
                      : 'Thu gọn'}
                </button>
              </div>
            )}

            <nav
              aria-label={isEn ? 'Course outline' : 'Đề cương khóa học'}
              className="space-y-3.5 lg:space-y-5"
            >
              {course.sections.map((sec) => {
                const doneInSection = sec.lessons.reduce(
                  (acc, les) =>
                    deriveLessonStatus(allStates[lessonStorageKey(course.id, les.slug)]) ===
                    'completed'
                      ? acc + 1
                      : acc,
                  0
                );
                const isMobileCollapsed = collapsedSections.has(sec.index);
                const isDesktopCollapsed = isLongCourse && collapsedSections.has(sec.index);
                const sectionTitle = isEn
                  ? decodeHtmlAmp(sec.title) || sec.titleVi
                  : sec.titleVi || decodeHtmlAmp(sec.title);
                const sectionCompleted = sec.lessonCount > 0 && doneInSection === sec.lessonCount;

                return (
                  <div
                    key={sec.index}
                    id={`outline-section-${sec.index}`}
                    className="scroll-mt-28 max-lg:overflow-hidden max-lg:rounded-xl max-lg:bg-[var(--surface)] max-lg:shadow-[0_0_0_1px_var(--border)]"
                  >
                    {/* Mobile collapsible chapter header */}
                    <button
                      type="button"
                      onClick={() => toggleSection(sec.index)}
                      aria-expanded={!isMobileCollapsed}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors lg:hidden ${
                        isMobileCollapsed ? '' : 'border-b'
                      }`}
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--surface-tint)',
                      }}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <ChevronDown
                          className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-150 ${
                            isMobileCollapsed ? '-rotate-90' : ''
                          }`}
                          style={{ color: 'var(--ink-muted)' }}
                        />
                        <div className="min-w-0">
                          <span
                            className="font-mono-tabular block text-[11px] font-medium uppercase tracking-wider"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {isEn ? `Section ${sec.index}` : `Chương ${sec.index}`}
                          </span>
                          <span
                            className="block text-[14.5px] font-semibold leading-snug"
                            style={{ color: 'var(--ink)' }}
                          >
                            {sectionTitle}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-mono-tabular shrink-0 text-xs font-medium"
                        style={{
                          color: sectionCompleted
                            ? 'var(--success)'
                            : doneInSection > 0
                              ? 'var(--accent)'
                              : 'var(--ink-muted)',
                        }}
                      >
                        {doneInSection > 0
                          ? `${doneInSection}/${sec.lessonCount}`
                          : `${sec.lessonCount} ${isEn ? 'lessons' : 'bài'}`}
                      </span>
                    </button>

                    {/* Desktop borderless header */}
                    {isLongCourse ? (
                      <button
                        type="button"
                        onClick={() => toggleSection(sec.index)}
                        aria-expanded={!isDesktopCollapsed}
                        className="hidden lg:flex w-full items-center justify-between gap-2 px-2 pb-1 text-left text-[12px] font-medium leading-snug"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <span className="flex items-center gap-1 min-w-0">
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                              isDesktopCollapsed ? '-rotate-90' : ''
                            }`}
                          />
                          <span className="truncate">{sectionTitle}</span>
                        </span>
                        {doneInSection > 0 && (
                          <span
                            className="font-mono-tabular shrink-0 text-[11px]"
                            style={{
                              color: sectionCompleted ? 'var(--success)' : 'var(--accent)',
                            }}
                          >
                            {doneInSection}/{sec.lessonCount}
                          </span>
                        )}
                      </button>
                    ) : (
                      <h3
                        className="hidden lg:flex items-center justify-between gap-2 px-2 pb-1 text-[12px] font-medium leading-snug"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <span>{sectionTitle}</span>
                        {doneInSection > 0 && (
                          <span
                            className="font-mono-tabular shrink-0 text-[11px]"
                            style={{
                              color: sectionCompleted ? 'var(--success)' : 'var(--accent)',
                            }}
                          >
                            {doneInSection}/{sec.lessonCount}
                          </span>
                        )}
                      </h3>
                    )}

                    <ul
                      className={`${isMobileCollapsed ? 'hidden' : 'block'} ${
                        isDesktopCollapsed ? 'lg:hidden' : 'lg:block'
                      } max-lg:divide-y lg:space-y-0.5`}
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {sec.lessons.map((les) => {
                        const st = allStates[lessonStorageKey(course.id, les.slug)];
                        const status = deriveLessonStatus(st);
                        const done = status === 'completed';
                        const inProgress = status === 'in_progress';
                        const needsReview = Boolean(st?.needsReview);
                        const scrollPct = st?.scrollPercent || 0;
                        const hasUpdates = les.academyUpdates.length > 0;

                        return (
                          <li
                            key={les.slug}
                            className="group flex items-center lg:items-start gap-1 lg:gap-2 px-1.5 py-1.5 lg:rounded-[6px] lg:px-2 lg:py-1.5 transition-colors outline-row max-lg:min-h-[54px] max-lg:active:bg-black/[0.04] dark:max-lg:active:bg-white/[0.05]"
                            style={{ borderColor: 'var(--border)' }}
                          >
                            <button
                              type="button"
                              onClick={() => toggleLessonCompleted(course.id, les.slug)}
                              aria-label={`Đánh dấu bài ${les.title} ${done ? 'chưa xong' : 'đã xong'}`}
                              className="flex h-10 w-10 lg:h-5 lg:w-5 lg:mt-[2px] shrink-0 items-center justify-center rounded-full"
                            >
                              {done ? (
                                <CheckCircle2
                                  className="h-5 w-5 lg:h-4 lg:w-4"
                                  style={{ color: 'var(--success)' }}
                                />
                              ) : inProgress ? (
                                <Clock
                                  className="h-5 w-5 lg:h-4 lg:w-4"
                                  style={{ color: 'var(--accent)' }}
                                />
                              ) : (
                                <Circle
                                  className="h-5 w-5 lg:h-4 lg:w-4"
                                  strokeWidth={1.5}
                                  style={{ color: 'var(--border-strong)' }}
                                />
                              )}
                            </button>

                            <Link
                              to={`${ROUTES.lessonPath(course.id, les.slug)}${inProgress ? '?resume=1' : ''}`}
                              className="min-w-0 flex-1 flex items-center justify-between gap-2 py-1.5 pr-1 lg:block lg:py-0 lg:pr-0 no-underline"
                            >
                              <div className="min-w-0 flex-1">
                                <span
                                  className={`font-mono-tabular mr-1.5 text-xs font-normal lg:hidden`}
                                  style={{ color: 'var(--ink-muted)' }}
                                >
                                  {sec.index}.{les.index}
                                </span>
                                <span
                                  className={`text-[14.5px] font-medium lg:text-[13.5px] lg:font-normal leading-[1.4] transition-colors group-hover:text-[var(--ink)] ${
                                    done
                                      ? 'text-[var(--ink-muted)]'
                                      : 'text-[var(--ink)] lg:text-[var(--ink-secondary)]'
                                  }`}
                                >
                                  {isEn ? les.title || les.titleVi : les.titleVi || les.title}
                                </span>

                                {(les.quiz || les.isQuiz) && (
                                  <span
                                    className="ml-1.5 inline-flex items-center gap-1 rounded px-1.5 py-[1px] text-[11px] font-medium align-middle"
                                    style={{
                                      backgroundColor: st?.quizResult?.passed
                                        ? 'var(--success-soft)'
                                        : 'var(--bg-subtle)',
                                      color: st?.quizResult?.passed
                                        ? 'var(--success)'
                                        : 'var(--ink-secondary)',
                                    }}
                                  >
                                    <FileQuestion className="h-3 w-3" />
                                    <span>
                                      {st?.quizResult
                                        ? `${st.quizResult.bestScore}/${st.quizResult.totalQuestions}`
                                        : 'Quiz'}
                                    </span>
                                  </span>
                                )}

                                {inProgress && scrollPct > 0 && (
                                  <span
                                    className="font-mono-tabular ml-1.5 inline-block rounded px-1 py-[1px] text-[10.5px] font-medium align-middle"
                                    style={{
                                      backgroundColor: 'var(--accent-soft)',
                                      color: 'var(--accent)',
                                    }}
                                  >
                                    {scrollPct}%
                                  </span>
                                )}

                                {hasUpdates && (
                                  <span
                                    title={
                                      isEn
                                        ? 'Lesson has SDK/Model update notes'
                                        : 'Bài học có cảnh báo cập nhật SDK/Model mới'
                                    }
                                    className="ml-1 inline-flex align-middle"
                                  >
                                    <AlertTriangle
                                      className="h-3 w-3"
                                      style={{ color: 'var(--callout-border)' }}
                                    />
                                  </span>
                                )}
                              </div>

                              <ChevronRight
                                className="h-4 w-4 shrink-0 lg:hidden"
                                style={{ color: 'var(--ink-muted)' }}
                              />
                            </Link>

                            <button
                              type="button"
                              onClick={() => toggleLessonNeedsReview(course.id, les.slug)}
                              aria-label={
                                needsReview ? 'Bỏ đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'
                              }
                              title={needsReview ? 'Đang đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'}
                              className={`flex h-9 w-9 lg:h-5 lg:w-5 lg:mt-[1px] shrink-0 items-center justify-center rounded-full lg:rounded transition-opacity ${
                                needsReview
                                  ? 'opacity-100'
                                  : 'opacity-55 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100'
                              }`}
                              style={{
                                color: needsReview ? 'var(--callout-border)' : 'var(--ink-muted)',
                              }}
                            >
                              <Bookmark
                                className="h-4 w-4 lg:h-3.5 lg:w-3.5"
                                fill={needsReview ? 'currentColor' : 'none'}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              {/* Standalone Course Quiz Row (if not already a lesson) */}
              {course.courseQuiz && !course.finalQuizLessonSlug && (
                <div className="pt-1">
                  <Link
                    to={ROUTES.courseQuizPath(course.id)}
                    className="flex items-center justify-between gap-2 rounded-[6px] px-2 py-1.5 text-[13.5px] no-underline transition-colors outline-row max-lg:min-h-[48px] max-lg:rounded-xl max-lg:bg-[var(--surface)] max-lg:px-4 max-lg:py-3 max-lg:shadow-[0_0_0_1px_var(--border)]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <FileQuestion
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ink-muted)' }}
                      />
                      <span className="truncate font-medium lg:font-normal">
                        {isEn ? 'Course quiz' : 'Bài kiểm tra cuối khóa'}
                      </span>
                    </span>
                    <span
                      className="font-mono-tabular shrink-0 rounded px-1.5 py-[1px] text-[11px] font-medium"
                      style={{
                        backgroundColor: finalQuizAttempt?.passed
                          ? 'var(--success-soft)'
                          : 'var(--bg-subtle)',
                        color: finalQuizAttempt?.passed
                          ? 'var(--success)'
                          : 'var(--ink-secondary)',
                      }}
                    >
                      {finalQuizAttempt
                        ? `${finalQuizAttempt.bestScore}/${finalQuizAttempt.totalQuestions}`
                        : 'Quiz'}
                    </span>
                  </Link>
                </div>
              )}

              {/* Completion Certificate Row */}
              {hasCertificate && (
                <div className="pt-1">
                  {finalQuizTarget || (course.certifications && course.certifications[0]) ? (
                    <Link
                      to={
                        finalQuizTarget ||
                        ROUTES.certificationPath(course.certifications![0])
                      }
                      className="flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-[13.5px] no-underline transition-colors outline-row max-lg:min-h-[48px] max-lg:rounded-xl max-lg:bg-[var(--surface)] max-lg:px-4 max-lg:py-3 max-lg:shadow-[0_0_0_1px_var(--border)]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                      <span className="font-medium lg:font-normal">
                        {isEn ? 'Completion badge' : 'Chứng chỉ hoàn thành'}
                      </span>
                    </Link>
                  ) : (
                    <div
                      className="flex items-center gap-2 px-2 py-1.5 text-[13.5px] max-lg:min-h-[48px] max-lg:rounded-xl max-lg:bg-[var(--surface)] max-lg:px-4 max-lg:py-3 max-lg:shadow-[0_0_0_1px_var(--border)]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Award className="h-4 w-4 shrink-0" />
                      <span className="font-medium lg:font-normal">
                        {isEn ? 'Completion badge' : 'Chứng chỉ hoàn thành'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </nav>
          </div>
        </aside>
      </div>
      </>
      )}

      {/* Lightbox Modal for Course Preview Images */}
      {lightboxIdx !== null && galleryImages[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh minh họa khóa học"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Đóng ảnh"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + galleryImages.length) % galleryImages.length);
                }}
                aria-label="Ảnh trước"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % galleryImages.length);
                }}
                aria-label="Ảnh tiếp theo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <img
            src={galleryImages[lightboxIdx].url}
            alt={galleryImages[lightboxIdx].alt}
            className="max-h-[82vh] max-w-[90vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <div
            className="mt-3 max-w-2xl text-center text-xs text-white/85 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono-tabular text-white/60 mr-2">
              {lightboxIdx + 1}/{galleryImages.length}
            </span>
            <span>{galleryImages[lightboxIdx].alt || galleryImages[lightboxIdx].moduleTitle}</span>
          </div>
        </div>
      )}
    </div>
  );
};
