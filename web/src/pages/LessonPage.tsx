import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { LessonHeader } from '../components/lesson/LessonHeader';
import { LessonMediaCallouts } from '../components/lesson/LessonMediaCallouts';
import { LessonNavigation } from '../components/lesson/LessonNavigation';
import { LessonNotes } from '../components/lesson/LessonNotes';
import { LessonSectionView } from '../components/lesson/LessonSectionView';
import { LessonSidebar } from '../components/lesson/LessonSidebar';
import { LessonToc } from '../components/lesson/LessonToc';
import { LessonToolbar } from '../components/lesson/LessonToolbar';
import { LessonTranscript } from '../components/lesson/LessonTranscript';
import { QuizRunner } from '../components/lesson/QuizRunner';
import { FONT_SIZE, ROUTES } from '../constants/academy';
import { useCourse } from '../hooks/useCourse';
import { useLessonReadingTracker } from '../hooks/useLessonReadingTracker';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLessonState, useStudyPreferences } from '../hooks/useStudyStore';
import { downloadTextFile } from '../lib/download';
import { parseLessonSections } from '../lib/lessonSections';
import { buildBilingualMarkdownExport } from '../lib/markdown';
import {
  setReadingMode,
  toggleLessonCompleted,
  toggleLessonNeedsReview,
  updatePreferences,
} from '../lib/storage';
import type { FlatLessonRef } from '../types/academy';

export const LessonPage: React.FC = () => {
  const { courseId = '', lessonSlug = '' } = useParams();
  const navigate = useNavigate();

  const { course, error, loading } = useCourse(courseId);
  const prefs = useStudyPreferences();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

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

  const handleCloseMobileDrawer = useCallback(() => {
    setMobileDrawerOpen(false);
  }, []);

  const handleOpenMobileDrawer = useCallback(() => {
    setMobileDrawerOpen(true);
  }, []);

  const { resumeBannerPct, handleJumpToResume, dismissResumeBanner } = useLessonReadingTracker({
    course,
    lesson,
    mobileDrawerOpen,
    onCloseMobileDrawer: handleCloseMobileDrawer,
  });

  const handleExportMarkdown = useCallback(() => {
    if (!course || !lesson) return;
    const md = buildBilingualMarkdownExport(course.title, lesson, lessonState);
    downloadTextFile(md, `${lesson.slug}.bilingual.md`, 'text/markdown;charset=utf-8');
  }, [course, lesson, lessonState]);

  const handleToggleSidebar = useCallback(() => {
    updatePreferences({ sidebarOpen: !prefs.sidebarOpen });
  }, [prefs.sidebarOpen]);

  const handleDecreaseFont = useCallback(() => {
    updatePreferences({ fontSize: Math.max(FONT_SIZE.MIN, prefs.fontSize - 1) });
  }, [prefs.fontSize]);

  const handleIncreaseFont = useCallback(() => {
    updatePreferences({ fontSize: Math.min(FONT_SIZE.MAX, prefs.fontSize + 1) });
  }, [prefs.fontSize]);

  const handleToggleReview = useCallback(() => {
    if (!course || !lesson) return;
    toggleLessonNeedsReview(course.id, lesson.slug);
  }, [course, lesson]);

  const handleToggleCompleted = useCallback(() => {
    if (!course || !lesson) return;
    toggleLessonCompleted(course.id, lesson.slug);
  }, [course, lesson]);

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
          className="hidden lg:block w-[248px] shrink-0 border-r sticky top-14 h-[calc(100vh-56px)]"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <LessonSidebar
            course={course}
            flatLessons={flatLessons}
            currentLessonSlug={lesson.slug}
            preferVi={preferVi}
          />
        </aside>
      )}

      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục bài học"
          onClick={handleCloseMobileDrawer}
        >
          <div
            className="h-full w-[85vw] max-w-[320px] border-r flex flex-col"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end border-b px-3 py-2" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={handleCloseMobileDrawer}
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
              ? 'mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10'
              : 'mx-auto flex max-w-[1220px] justify-center gap-8 xl:gap-10 px-4 py-8 sm:px-8 sm:py-10'
          }
        >
          <article className={isSideBySide ? 'min-w-0' : 'min-w-0 flex-1 max-w-[768px]'}>
            <LessonHeader
              course={course}
              lesson={lesson}
              lessonState={lessonState}
              preferVi={preferVi}
              estimatedTime={parsed.estimatedTime}
              resumeBannerPct={resumeBannerPct}
              onToggleReview={handleToggleReview}
              onToggleCompleted={handleToggleCompleted}
              onJumpToResume={handleJumpToResume}
              onDismissResume={dismissResumeBanner}
            />

            <LessonMediaCallouts lesson={lesson} preferVi={preferVi} />

            {lesson.quiz ? (
              <QuizRunner
                courseId={course.id}
                lessonSlug={lesson.slug}
                quiz={lesson.quiz}
                readingMode={prefs.readingMode}
                fontSize={prefs.fontSize}
                savedAttempt={lessonState.quizResult}
                autoCompleteLesson={true}
                officialUrl={lesson.quiz.academyUrl || lesson.url}
              />
            ) : (
              <LessonSectionView
                sections={parsed.sections}
                readingMode={prefs.readingMode}
                fontSize={prefs.fontSize}
                lessonTitle={lesson.title}
                hasBlocks={lesson.blocks.length > 0}
                isQuiz={lesson.isQuiz}
                lessonUrl={lesson.url}
              />
            )}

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

          {!isSideBySide && !lesson.quiz && (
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
