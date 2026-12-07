import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  Captions,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  FileQuestion,
  Video,
} from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import { decodeHtmlAmp } from '../../lib/markdown';
import {
  deriveLessonStatus,
  lessonStorageKey,
  toggleLessonCompleted,
  toggleLessonNeedsReview,
} from '../../lib/storage';
import type { CourseFull, LessonData, LessonUserState } from '../../types/academy';
import type { GalleryImageItem, LessonTranslationStat } from './types';

interface CourseLessonRowProps {
  courseId: string;
  sectionIndex: number;
  lesson: LessonData;
  lessonState?: LessonUserState;
  trStat?: LessonTranslationStat;
}

const CourseLessonRow: React.FC<CourseLessonRowProps> = React.memo(
  ({ courseId, sectionIndex, lesson, lessonState, trStat }) => {
    const status = deriveLessonStatus(lessonState);
    const done = status === 'completed';
    const inProgress = status === 'in_progress';
    const needsReview = Boolean(lessonState?.needsReview);
    const scrollPct = lessonState?.scrollPercent || 0;
    const translatableCount = trStat?.translatableCount ?? 0;
    const viCount = trStat?.viCount ?? 0;
    const titleVi = lesson.titleVi;
    const hasVideo = Boolean(lesson.youtubeId || lesson.videoLabels.length > 0);
    const hasTranscript = lesson.transcript.length > 0;
    const hasUpdates = lesson.academyUpdates.length > 0;
    const hasMeta =
      (inProgress && scrollPct > 0) ||
      (viCount > 0 && translatableCount > 0) ||
      hasUpdates ||
      hasVideo ||
      hasTranscript ||
      lesson.isQuiz ||
      Boolean(lesson.quiz);

    return (
      <li
        className="flex items-start sm:items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-5 sm:py-3 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
        style={{ borderColor: 'var(--border)' }}
      >
        <button
          type="button"
          onClick={() => toggleLessonCompleted(courseId, lesson.slug)}
          aria-label={`Đánh dấu bài ${lesson.title} ${done ? 'chưa xong' : 'đã xong'}`}
          className="mt-0.5 sm:mt-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
        >
          {done ? (
            <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--success)' }} />
          ) : inProgress ? (
            <Clock className="h-5 w-5" style={{ color: 'var(--accent)' }} />
          ) : (
            <Circle className="h-5 w-5" style={{ color: 'var(--border-strong)' }} />
          )}
        </button>

        <Link
          to={`${ROUTES.lessonPath(courseId, lesson.slug)}${inProgress ? '?resume=1' : ''}`}
          className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 no-underline"
          style={{ color: 'var(--ink)' }}
        >
          <div className="min-w-0 flex-1">
            <div
              className={`text-[14.5px] sm:text-[15px] font-medium leading-snug ${
                done ? 'opacity-65' : ''
              }`}
            >
              <span
                className="font-mono-tabular mr-1.5 text-xs font-normal"
                style={{ color: 'var(--ink-muted)' }}
              >
                {sectionIndex}.{lesson.index}
              </span>
              <span>{titleVi || lesson.title}</span>
            </div>
            {titleVi && titleVi !== lesson.title && (
              <div
                className="mt-0.5 text-xs leading-snug line-clamp-1 sm:line-clamp-none"
                style={{ color: 'var(--ink-muted)' }}
              >
                {lesson.title}
              </div>
            )}
          </div>

          {hasMeta && (
            <div
              className="flex flex-wrap items-center gap-1.5 sm:shrink-0 sm:justify-end sm:gap-2 text-[11px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {inProgress && scrollPct > 0 && (
                <span
                  className="font-mono-tabular rounded px-1.5 py-0.5 font-medium"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  {scrollPct}%
                </span>
              )}
              {viCount > 0 && translatableCount > 0 && (
                <span
                  className="font-mono-tabular rounded px-1.5 py-0.5"
                  style={{
                    backgroundColor: 'var(--success-soft)',
                    color: 'var(--success)',
                  }}
                >
                  VI {viCount}/{translatableCount}
                </span>
              )}
              {hasUpdates && (
                <span
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5"
                  style={{
                    backgroundColor: 'var(--callout-bg)',
                    color: 'var(--callout-ink)',
                  }}
                  title="Bài học có cảnh báo cập nhật SDK/Model mới"
                >
                  <AlertTriangle className="h-3 w-3" />
                  <span className="hidden sm:inline">SDK mới</span>
                </span>
              )}
              {hasVideo && <Video className="h-3.5 w-3.5" aria-label="Có video" />}
              {hasTranscript && <Captions className="h-3.5 w-3.5" aria-label="Có phụ đề" />}
              {lesson.quiz ? (
                <span
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono-tabular font-medium"
                  style={{
                    backgroundColor: lessonState?.quizResult?.passed
                      ? 'var(--success-soft)'
                      : 'var(--accent-soft)',
                    color: lessonState?.quizResult?.passed ? 'var(--success)' : 'var(--accent)',
                  }}
                >
                  <FileQuestion className="h-3 w-3" />
                  <span>
                    {lessonState?.quizResult
                      ? `${lessonState.quizResult.bestScore}/${lessonState.quizResult.totalQuestions}${lessonState.quizResult.passed ? ' · Đạt' : ''}`
                      : `Quiz · ${lesson.quiz.questions.length} câu`}
                  </span>
                </span>
              ) : (
                lesson.isQuiz && <FileQuestion className="h-3.5 w-3.5" aria-label="Quiz" />
              )}
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => toggleLessonNeedsReview(courseId, lesson.slug)}
          aria-label={needsReview ? 'Bỏ đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'}
          title={needsReview ? 'Đang đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'}
          className="mt-0.5 sm:mt-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors"
          style={{
            color: needsReview ? 'var(--callout-border)' : 'var(--ink-muted)',
            backgroundColor: needsReview ? 'var(--callout-bg)' : 'transparent',
          }}
        >
          <Bookmark className="h-4 w-4" fill={needsReview ? 'currentColor' : 'none'} />
        </button>
      </li>
    );
  }
);

interface CourseSyllabusTabProps {
  course: CourseFull;
  allStates: Record<string, LessonUserState>;
  collapsedSections: Set<number>;
  allCollapsed: boolean;
  sectionPreviewMap: Map<number, GalleryImageItem[]>;
  lessonTranslationStats: Map<string, LessonTranslationStat>;
  onToggleSection: (secIndex: number) => void;
  onToggleAllSections: () => void;
  onOpenLightbox: (globalIdx: number) => void;
  onOpenOverview: () => void;
}

export const CourseSyllabusTab: React.FC<CourseSyllabusTabProps> = ({
  course,
  allStates,
  collapsedSections,
  allCollapsed,
  sectionPreviewMap,
  lessonTranslationStats,
  onToggleSection,
  onToggleAllSections,
  onOpenLightbox,
  onOpenOverview,
}) => {
  return (
    <section className="pt-5">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
          <span className="font-semibold" style={{ color: 'var(--ink)' }}>
            {course.totalSections} chương · {course.totalLessons} bài
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
            {' '}
            · Bấm vào ô tròn để đánh dấu hoàn thành nhanh
          </span>
        </div>

        {course.sections.length > 1 && (
          <button
            type="button"
            onClick={onToggleAllSections}
            className="shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            {allCollapsed ? 'Mở tất cả' : 'Thu gọn tất cả'}
          </button>
        )}
      </div>

      <div className="space-y-3.5 sm:space-y-4">
        {course.sections.map((sec) => {
          const doneInSection = sec.lessons.reduce(
            (acc, les) =>
              deriveLessonStatus(allStates[lessonStorageKey(course.id, les.slug)]) === 'completed'
                ? acc + 1
                : acc,
            0
          );
          const isCollapsed = collapsedSections.has(sec.index);
          const sectionPreviews = sectionPreviewMap.get(sec.index) || [];
          const sectionCompleted = sec.lessonCount > 0 && doneInSection === sec.lessonCount;

          return (
            <div
              key={sec.index}
              id={`section-${sec.index}`}
              className="card-elevated overflow-hidden scroll-mt-28"
            >
              <button
                type="button"
                onClick={() => onToggleSection(sec.index)}
                aria-expanded={!isCollapsed}
                className={`w-full text-left px-3.5 py-3 sm:px-5 sm:py-3.5 transition-colors ${
                  isCollapsed ? '' : 'border-b'
                }`}
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-tint)',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2 min-w-0">
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                    />
                    <h3 className="font-serif-editorial text-[16.5px] sm:text-lg font-medium leading-snug">
                      Chương {sec.index}: {sec.titleVi || sec.title}
                      {sec.titleVi && sec.titleVi !== sec.title && (
                        <span
                          className="hidden sm:inline ml-2 text-xs font-normal"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          ({decodeHtmlAmp(sec.title)})
                        </span>
                      )}
                    </h3>
                  </div>
                  <span
                    className="font-mono-tabular shrink-0 pt-0.5 text-xs font-medium"
                    style={{
                      color: sectionCompleted
                        ? 'var(--success)'
                        : doneInSection > 0
                          ? 'var(--accent)'
                          : 'var(--ink-muted)',
                    }}
                  >
                    {doneInSection > 0 ? `${doneInSection}/${sec.lessonCount}` : sec.lessonCount} bài
                  </span>
                </div>

                {(sec.summaryVi || sec.summary) && (
                  <p
                    className={`mt-1 pl-6 text-xs leading-relaxed ${
                      isCollapsed ? 'line-clamp-1' : 'line-clamp-2 sm:line-clamp-none'
                    }`}
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {sec.summaryVi || sec.summary}
                  </p>
                )}
              </button>

              {!isCollapsed && sectionPreviews.length > 0 && (
                <div
                  className="flex items-center gap-2 overflow-x-auto border-b px-3.5 py-2.5 sm:px-5 no-scrollbar"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  {sectionPreviews.map((img, iIdx) => (
                    <button
                      key={img.url + iIdx}
                      type="button"
                      onClick={() => onOpenLightbox(img.globalIdx)}
                      aria-label={img.alt || img.moduleTitle}
                      title="Bấm để phóng to ảnh minh họa"
                      className="shrink-0 overflow-hidden rounded-lg border transition-transform hover:scale-[1.03]"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--surface)',
                      }}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        loading="lazy"
                        className="block h-16 sm:h-20 w-auto object-cover"
                      />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={onOpenOverview}
                    className="shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--accent)',
                    }}
                  >
                    Xem tất cả ảnh →
                  </button>
                </div>
              )}

              {!isCollapsed && (
                <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {sec.lessons.map((les) => (
                    <CourseLessonRow
                      key={les.slug}
                      courseId={course.id}
                      sectionIndex={sec.index}
                      lesson={les}
                      lessonState={allStates[lessonStorageKey(course.id, les.slug)]}
                      trStat={lessonTranslationStats.get(les.slug)}
                    />
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
