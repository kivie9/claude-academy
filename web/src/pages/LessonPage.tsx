import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FileDown,
  Video,
  X,
} from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { MarkdownView } from '../components/MarkdownView';
import { PageSkeleton } from '../components/PageSkeleton';
import { LessonNavigation } from '../components/lesson/LessonNavigation';
import { LessonNotes } from '../components/lesson/LessonNotes';
import { LessonSectionView } from '../components/lesson/LessonSectionView';
import { LessonSidebar } from '../components/lesson/LessonSidebar';
import { LessonToc } from '../components/lesson/LessonToc';
import { LessonToolbar } from '../components/lesson/LessonToolbar';
import { LessonTranscript } from '../components/lesson/LessonTranscript';
import { FONT_SIZE, READING_TRACKING, ROUTES, YOUTUBE_EMBED_BASE_URL } from '../constants/academy';
import { useCourse } from '../hooks/useCourse';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  useAllLessonStates,
  useLessonState,
  useStudyPreferences,
} from '../hooks/useStudyStore';
import { downloadTextFile } from '../lib/download';
import { parseLessonSections } from '../lib/lessonSections';
import { buildBilingualMarkdownExport } from '../lib/markdown';
import {
  getLessonState,
  getPreferences,
  recordLastVisited,
  recordStudySeconds,
  setReadingMode,
  toggleLessonCompleted,
  toggleLessonNeedsReview,
  updateLessonReadingPosition,
  updatePreferences,
} from '../lib/storage';
import type { FlatLessonRef, ReadingMode } from '../types/academy';

const SHORTCUT_MODES: Record<string, ReadingMode> = {
  '1': 'side-by-side',
  '2': 'interleaved',
  '3': 'en',
  '4': 'vi',
  '5': 'peek',
};

export const LessonPage: React.FC = () => {
  const { courseId = '', lessonSlug = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { course, error, loading } = useCourse(courseId);
  const prefs = useStudyPreferences();
  const allStates = useAllLessonStates();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [resumeBannerPct, setResumeBannerPct] = useState<number | null>(null);
  const resumeSectionRef = useRef<string | undefined>(undefined);
  const skipScrollSaveUntilRef = useRef<number>(0);

  const flatLessons = useMemo<FlatLessonRef[]>(() => {
    if (!course) return [];
    const arr: FlatLessonRef[] = [];
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        arr.push({ sectionIndex: sec.index, sectionTitle: sec.title, lesson: les });
      }
    }
    return arr;
  }, [course]);

  const currentIdx = useMemo(
    () => flatLessons.findIndex((x) => x.lesson.slug === lessonSlug),
    [flatLessons, lessonSlug]
  );

  const currentRef = currentIdx >= 0 ? flatLessons[currentIdx] : flatLessons[0] || null;
  const lesson = currentRef?.lesson || null;
  const prevRef = currentIdx > 0 ? flatLessons[currentIdx - 1] : null;
  const nextRef =
    currentIdx >= 0 && currentIdx < flatLessons.length - 1 ? flatLessons[currentIdx + 1] : null;

  const lessonState = useLessonState(course?.id ?? '', lesson?.slug ?? '');
  const parsed = useMemo(() => parseLessonSections(lesson?.blocks || []), [lesson?.blocks]);

  usePageMeta(
    lesson && course ? `${lesson.titleVi || lesson.title} – ${course.titleVi || course.title}` : null,
    course ? course.taglineVi || course.tagline : null,
    'article'
  );

  useEffect(() => {
    if (!course || !lesson) return;
    setMobileDrawerOpen(false);
    const saved = getLessonState(course.id, lesson.slug);
    const savedPct = saved.scrollPercent || 0;
    resumeSectionRef.current = saved.lastSectionId;
    recordLastVisited(course.id, course.title, lesson.slug, lesson.title);

    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (hashId) {
      skipScrollSaveUntilRef.current = Date.now() + READING_TRACKING.SCROLL_SKIP_MS;
      setResumeBannerPct(null);
      const timerId = window.setTimeout(() => {
        const targetEl = document.getElementById(hashId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }, READING_TRACKING.RESUME_DELAY_MS);
      return () => window.clearTimeout(timerId);
    }

    const shouldAutoResume =
      searchParams.get('resume') === '1' &&
      !saved.completed &&
      savedPct >= READING_TRACKING.AUTO_RESUME_MIN_PCT &&
      savedPct < READING_TRACKING.AUTO_RESUME_MAX_PCT;

    if (shouldAutoResume) {
      skipScrollSaveUntilRef.current = Date.now() + READING_TRACKING.SCROLL_SKIP_MS;
      setResumeBannerPct(null);
      const timerId = window.setTimeout(() => {
        const targetEl = saved.lastSectionId ? document.getElementById(saved.lastSectionId) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo({ top: Math.round((savedPct / 100) * maxScroll), behavior: 'smooth' });
        }
        setSearchParams({}, { replace: true });
      }, READING_TRACKING.RESUME_DELAY_MS);
      return () => window.clearTimeout(timerId);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setResumeBannerPct(
      !saved.completed &&
        savedPct >= READING_TRACKING.BANNER_MIN_PCT &&
        savedPct < READING_TRACKING.AUTO_RESUME_MAX_PCT
        ? savedPct
        : null
    );
  }, [course, lesson]);

  // Track active section + debounced reading position save (zero React state updates on scroll)
  useEffect(() => {
    if (!course || !lesson) return;
    let timer: number | null = null;
    const onScroll = (): void => {
      if (Date.now() < skipScrollSaveUntilRef.current) return;
      if (timer !== null) return;
      timer = window.setTimeout(() => {
        timer = null;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.max(0, Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
        const anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-section-anchor]'));
        let activeSecId: string | undefined;
        for (const el of anchors) {
          if (el.getBoundingClientRect().top <= READING_TRACKING.ANCHOR_TOP_OFFSET_PX) {
            activeSecId = el.id;
          }
        }
        updateLessonReadingPosition(course.id, lesson.slug, pct, activeSecId);
      }, READING_TRACKING.SCROLL_SAVE_DEBOUNCE_MS);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [course, lesson]);

  // Active study time tracker (every 15s while tab is visible)
  useEffect(() => {
    if (!course || !lesson) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        recordStudySeconds(course.id, lesson.slug, READING_TRACKING.STUDY_HEARTBEAT_SEC);
      }
    }, READING_TRACKING.STUDY_HEARTBEAT_SEC * 1000);
    return () => window.clearInterval(id);
  }, [course, lesson]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && mobileDrawerOpen) {
        setMobileDrawerOpen(false);
        return;
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.altKey && SHORTCUT_MODES[e.key]) {
        e.preventDefault();
        setReadingMode(SHORTCUT_MODES[e.key]);
      } else if (e.key === '[' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        updatePreferences({ sidebarOpen: !getPreferences().sidebarOpen });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen]);

  const handleExportMarkdown = useCallback(() => {
    if (!course || !lesson) return;
    const md = buildBilingualMarkdownExport(course.title, lesson, lessonState);
    downloadTextFile(md, `${lesson.slug}.bilingual.md`, 'text/markdown;charset=utf-8');
  }, [course, lesson, lessonState]);

  const handleToggleSidebar = useCallback(() => {
    updatePreferences({ sidebarOpen: !prefs.sidebarOpen });
  }, [prefs.sidebarOpen]);

  const handleOpenMobileDrawer = useCallback(() => {
    setMobileDrawerOpen(true);
  }, []);

  const handleDecreaseFont = useCallback(() => {
    updatePreferences({ fontSize: Math.max(FONT_SIZE.MIN, prefs.fontSize - 1) });
  }, [prefs.fontSize]);

  const handleIncreaseFont = useCallback(() => {
    updatePreferences({ fontSize: Math.min(FONT_SIZE.MAX, prefs.fontSize + 1) });
  }, [prefs.fontSize]);

  const handleCompleteAndNext = useCallback(() => {
    if (!course || !lesson || !nextRef) return;
    if (!lessonState.completed) {
      toggleLessonCompleted(course.id, lesson.slug);
    }
    navigate(ROUTES.lessonPath(course.id, nextRef.lesson.slug));
  }, [course, lesson, nextRef, lessonState.completed, navigate]);

  if (error) {
    return (
      <ErrorBanner
        message={error}
        backTo={ROUTES.HOME}
        backLabel="Về danh sách khóa học"
      />
    );
  }

  if (loading && !course) {
    return <PageSkeleton maxWidthClass="max-w-6xl" />;
  }

  if (!course || !lesson) {
    return (
      <ErrorBanner
        message={
          !course
            ? 'Không tìm thấy dữ liệu khóa học.'
            : `Không tìm thấy bài học "${lessonSlug}" trong khóa học này.`
        }
        backTo={course ? ROUTES.coursePath(course.id) : ROUTES.HOME}
        backLabel={course ? 'Quay lại trang khóa học' : 'Về danh sách khóa học'}
      />
    );
  }

  const preferVi = prefs.readingMode === 'vi' || prefs.readingMode === 'peek';
  const isSideBySide = prefs.readingMode === 'side-by-side';

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      {prefs.sidebarOpen && (
        <aside
          className="hidden lg:block w-[276px] shrink-0 border-r sticky top-14 h-[calc(100vh-56px)]"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <LessonSidebar
            course={course}
            flatLessons={flatLessons}
            currentLessonSlug={lesson.slug}
            preferVi={preferVi}
            allStates={allStates}
          />
        </aside>
      )}

      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục bài học"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="h-full w-[85vw] max-w-[320px] border-r flex flex-col"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end border-b px-3 py-2" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Đóng mục lục"
                className="flex h-9 w-9 items-center justify-center rounded-md"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <LessonSidebar
                course={course}
                flatLessons={flatLessons}
                currentLessonSlug={lesson.slug}
                preferVi={preferVi}
                allStates={allStates}
              />
            </div>
          </div>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <LessonToolbar
          sidebarOpen={prefs.sidebarOpen}
          readingMode={prefs.readingMode}
          fontSize={prefs.fontSize}
          onToggleSidebar={handleToggleSidebar}
          onOpenMobileDrawer={handleOpenMobileDrawer}
          onChangeReadingMode={setReadingMode}
          onDecreaseFont={handleDecreaseFont}
          onIncreaseFont={handleIncreaseFont}
          onExportMarkdown={handleExportMarkdown}
        />

        <div
          className={
            isSideBySide
              ? 'mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10'
              : 'mx-auto flex max-w-[1140px] justify-center gap-10 px-4 py-8 sm:px-8 sm:py-10'
          }
        >
          <article className={isSideBySide ? 'min-w-0' : 'min-w-0 flex-1 max-w-[760px]'}>
            <header className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className="flex flex-wrap items-center gap-1.5 text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <Link
                    to={ROUTES.coursePath(course.id)}
                    className="font-medium no-underline hover:underline"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    ← {preferVi && course.titleVi ? course.titleVi : course.title}
                  </Link>
                  <span>/</span>
                  <span>
                    Chương {lesson.sectionIndex} ·{' '}
                    {preferVi && lesson.sectionTitleVi
                      ? lesson.sectionTitleVi
                      : lesson.sectionTitle}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleLessonNeedsReview(course.id, lesson.slug)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: lessonState.needsReview
                        ? 'var(--callout-border)'
                        : 'var(--border-strong)',
                      backgroundColor: lessonState.needsReview
                        ? 'var(--callout-bg)'
                        : 'var(--surface)',
                      color: lessonState.needsReview ? 'var(--callout-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5"
                      fill={lessonState.needsReview ? 'currentColor' : 'none'}
                    />
                    <span>{lessonState.needsReview ? 'Cần ôn lại' : 'Ôn lại'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLessonCompleted(course.id, lesson.slug)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: lessonState.completed ? 'var(--success)' : 'var(--border-strong)',
                      backgroundColor: lessonState.completed ? 'var(--success-soft)' : 'var(--surface)',
                      color: lessonState.completed ? 'var(--success)' : 'var(--ink)',
                    }}
                  >
                    {lessonState.completed ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Đã hoàn thành</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-3.5 w-3.5" />
                        <span>Đánh dấu hoàn thành</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <h1
                className="font-serif-editorial mt-4 text-3xl font-medium leading-[1.18] tracking-tight sm:text-[2.3rem]"
                style={{ color: 'var(--ink)' }}
              >
                {preferVi && lesson.titleVi ? lesson.titleVi : lesson.title}
              </h1>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span className="font-mono-tabular">
                    Bài {lesson.sectionIndex}.{lesson.index}
                  </span>
                </span>

                {parsed.estimatedTime && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>{preferVi ? parsed.estimatedTime.vi : parsed.estimatedTime.en}</span>
                  </span>
                )}

                {preferVi && lesson.titleVi && lesson.titleVi !== lesson.title ? (
                  <span className="text-xs font-medium px-1" style={{ color: 'var(--ink-muted)' }}>
                    EN: {lesson.title}
                  </span>
                ) : (
                  lesson.titleVi &&
                  lesson.titleVi !== lesson.title && (
                    <span className="text-xs font-medium px-1" style={{ color: 'var(--accent)' }}>
                      {lesson.titleVi}
                    </span>
                  )
                )}

                {lesson.url && (
                  <a
                    href={lesson.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs no-underline hover:underline px-1"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <span>Mở bài gốc</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </header>

            {resumeBannerPct !== null && (
              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface-tint)',
                }}
              >
                <span style={{ color: 'var(--ink-secondary)' }}>
                  Lần trước bạn đã đọc đến <strong>{resumeBannerPct}%</strong> bài này.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const targetEl = resumeSectionRef.current
                        ? document.getElementById(resumeSectionRef.current)
                        : null;
                      if (targetEl) {
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      } else {
                        const maxScroll = Math.max(
                          0,
                          document.documentElement.scrollHeight - window.innerHeight
                        );
                        window.scrollTo({
                          top: Math.round((resumeBannerPct / 100) * maxScroll),
                          behavior: 'smooth',
                        });
                      }
                      setResumeBannerPct(null);
                    }}
                    className="rounded-md px-2.5 py-1 font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    Nhảy tới đoạn đang đọc
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeBannerPct(null)}
                    aria-label="Đóng gợi ý"
                    className="p-1"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {lesson.academyUpdates.length > 0 && (
              <div
                className="mt-5 rounded-xl border border-l-[3px] px-4 py-3.5"
                style={{
                  borderColor: 'var(--border)',
                  borderLeftColor: 'var(--callout-border)',
                  backgroundColor: 'var(--callout-bg)',
                  color: 'var(--callout-ink)',
                }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>Cập nhật từ Claude Academy</span>
                </div>
                <div className="mt-1.5 space-y-2 text-[13.5px]">
                  {lesson.academyUpdates.map((upd, i) => {
                    const text = preferVi ? lesson.academyUpdatesVi?.[i] || upd : upd;
                    return <MarkdownView key={i} content={text} fontSize={13.5} />;
                  })}
                </div>
              </div>
            )}

            {lesson.youtubeId && (
              <div className="card-elevated mt-6 overflow-hidden">
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={`${YOUTUBE_EMBED_BASE_URL}/${lesson.youtubeId}?rel=0`}
                    title={lesson.title}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {!lesson.youtubeId && lesson.videoLabels.length > 0 && (
              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <div className="flex items-center gap-2" style={{ color: 'var(--ink-secondary)' }}>
                  <Video className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <span>
                    Video bài giảng:{' '}
                    <strong style={{ color: 'var(--ink)' }}>
                      {lesson.videoLabels.join(' · ')}
                    </strong>
                  </span>
                </div>
                {lesson.transcript.length > 0 && (
                  <span style={{ color: 'var(--success)' }}>
                    Đã trích xuất phụ đề chi tiết bên dưới
                  </span>
                )}
              </div>
            )}

            {lesson.attachments.length > 0 && (
              <div
                className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <span
                  className="inline-flex items-center gap-1.5 font-medium"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <FileDown className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  Tệp đính kèm của bài học:
                </span>
                {lesson.attachments.map((att, i) => (
                  <a
                    key={i}
                    href={lesson.skilljarUrl || lesson.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular rounded border px-2 py-0.5 no-underline hover:underline"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {att.filename || att.label}
                  </a>
                ))}
              </div>
            )}

            <LessonSectionView
              sections={parsed.sections}
              readingMode={prefs.readingMode}
              fontSize={prefs.fontSize}
              lessonTitle={lesson.title}
              hasBlocks={lesson.blocks.length > 0}
              isQuiz={lesson.isQuiz}
              lessonUrl={lesson.url}
            />

            <LessonTranscript
              transcript={lesson.transcript}
              readingMode={prefs.readingMode}
              fontSize={prefs.fontSize}
            />

            <LessonNotes
              courseId={course.id}
              lessonSlug={lesson.slug}
              savedNotes={lessonState.notes || ''}
            />

            <LessonNavigation
              courseId={course.id}
              prevRef={prevRef}
              nextRef={nextRef}
              preferVi={preferVi}
              completed={Boolean(lessonState.completed)}
              onCompleteAndNext={handleCompleteAndNext}
            />
          </article>

          {!isSideBySide && (
            <LessonToc
              tocItems={parsed.tocItems}
              readingMode={prefs.readingMode}
              lessonSlug={lesson.slug}
              courseTitle={preferVi && course.titleVi ? course.titleVi : course.title}
              lessonTitle={preferVi && lesson.titleVi ? lesson.titleVi : lesson.title}
              lessonNumber={currentIdx + 1}
              totalLessons={flatLessons.length}
            />
          )}
        </div>
      </div>
    </div>
  );
};
