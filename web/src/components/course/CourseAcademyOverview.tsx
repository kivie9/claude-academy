import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
} from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import { decodeHtmlAmp } from '../../lib/markdown';
import {
  deriveLessonStatus,
  lessonStorageKey,
  toggleLessonCompleted,
  toggleLessonNeedsReview,
} from '../../lib/storage';
import type { CourseFull, LessonUserState } from '../../types/academy';
import { CourseCheatSheet } from '../CourseCheatSheet';

interface CourseAcademyOverviewProps {
  course: CourseFull;
  isEn: boolean;
  allStates: Record<string, LessonUserState>;
  nextLessonSlug: string;
  aboutParagraphs: string[];
  prerequisitesList: string[];
  audienceList: string[];
  explicitObjectives: string[];
  cheatSheetExpandSignal: number;
  initialTab?: 'lessons' | 'about';
}

export const CourseAcademyOverview: React.FC<CourseAcademyOverviewProps> = ({
  course,
  isEn,
  allStates,
  nextLessonSlug,
  aboutParagraphs,
  prerequisitesList,
  audienceList,
  explicitObjectives,
  cheatSheetExpandSignal,
  initialTab = 'lessons',
}) => {
  const [tab, setTab] = useState<'lessons' | 'about'>(initialTab);
  const [aboutExpanded, setAboutExpanded] = useState(false);

  React.useEffect(() => {
    if (cheatSheetExpandSignal > 0) {
      setTab('about');
    }
  }, [cheatSheetExpandSignal]);

  const outcomes = course.outcomes || [];
  const visibleAboutParagraphs =
    aboutParagraphs.length > 3 && !aboutExpanded ? aboutParagraphs.slice(0, 3) : aboutParagraphs;

  const whoShort = isEn
    ? course.whoThisIsForShort || course.whoThisIsForShortVi || audienceList[0] || ''
    : course.whoThisIsForShortVi || course.whoThisIsForShort || audienceList[0] || '';
  const beforeShort = isEn
    ? course.beforeYouStartShort || course.beforeYouStartShortVi || prerequisitesList[0] || ''
    : course.beforeYouStartShortVi || course.beforeYouStartShort || prerequisitesList[0] || '';

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 py-7 sm:px-6 lg:px-8 lg:py-10 space-y-10">
      {/* 1. What you'll be able to do (4 cards) */}
      <section>
        <h2
          className="font-serif-editorial text-xl sm:text-2xl font-medium tracking-tight"
          style={{ color: 'var(--ink)' }}
        >
          {isEn ? 'What you’ll be able to do' : 'Bạn sẽ làm được gì'}
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((card) => (
            <div
              key={card.number}
              className="card-elevated flex flex-col justify-between p-5"
            >
              <div>
                <div
                  className="font-mono-tabular text-xs font-semibold tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  {card.number}
                </div>
                <h3
                  className="mt-2 font-serif-editorial text-[17px] font-medium leading-snug"
                  style={{ color: 'var(--ink)' }}
                >
                  {isEn ? card.title : card.titleVi || card.title}
                </h3>
                <p
                  className="mt-2 text-[13.5px] leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {isEn ? card.description : card.descriptionVi || card.description}
                </p>
              </div>

              <div
                className="mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                  {isEn ? card.lessonRange : card.lessonRangeVi || card.lessonRange}
                </span>
                <Link
                  to={ROUTES.lessonPath(course.id, card.startLessonSlug)}
                  className="inline-flex items-center gap-1 font-semibold no-underline hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>{isEn ? card.startLabel : card.startLabelVi || card.startLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Lower 2-column layout: Left = Lessons / About tabs, Right = Who this is for + Before you start */}
      <div className="flex flex-col-reverse lg:flex-row items-start gap-8 lg:gap-10">
        {/* Left Main Column */}
        <div className="min-w-0 w-full lg:flex-1">
          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label={isEn ? 'Course details' : 'Chi tiết khóa học'}
            className="flex items-center gap-6 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'lessons'}
              onClick={() => setTab('lessons')}
              className="relative pb-3 text-sm font-semibold transition-colors"
              style={{
                color: tab === 'lessons' ? 'var(--ink)' : 'var(--ink-muted)',
              }}
            >
              <span>{isEn ? 'Lessons' : 'Bài học'}</span>
              <span
                className="ml-1.5 font-mono-tabular text-xs font-normal"
                style={{ color: 'var(--ink-muted)' }}
              >
                ({course.totalLessons})
              </span>
              {tab === 'lessons' && (
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === 'about'}
              onClick={() => setTab('about')}
              className="relative pb-3 text-sm font-semibold transition-colors"
              style={{
                color: tab === 'about' ? 'var(--ink)' : 'var(--ink-muted)',
              }}
            >
              <span>{isEn ? 'About this course' : 'Về khóa học này'}</span>
              {tab === 'about' && (
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
            </button>
          </div>

          {tab === 'lessons' ? (
            <div className="pt-5 space-y-7">
              <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {isEn
                  ? 'Go in order, or jump to the one you need.'
                  : 'Học lần lượt theo thứ tự, hoặc nhảy thẳng tới bài bạn đang cần.'}
              </p>

              {course.sections.map((sec) => {
                const sectionTitle = isEn
                  ? decodeHtmlAmp(sec.title) || sec.titleVi
                  : sec.titleVi || decodeHtmlAmp(sec.title);
                return (
                  <div key={sec.index} className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3
                        className="text-xs font-semibold uppercase tracking-[0.12em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {sectionTitle}
                      </h3>
                      {!isEn && sec.titleVi && sec.titleVi !== sec.title && (
                        <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {decodeHtmlAmp(sec.title)}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-2.5">
                      {sec.lessons.map((les) => {
                        const st = allStates[lessonStorageKey(course.id, les.slug)];
                        const status = deriveLessonStatus(st);
                        const done = status === 'completed';
                        const inProgress = status === 'in_progress';
                        const needsReview = Boolean(st?.needsReview);
                        const isNext = les.slug === nextLessonSlug;
                        const primaryTitle = isEn
                          ? les.title || les.titleVi
                          : les.titleVi || les.title;

                        return (
                          <li
                            key={les.slug}
                            className="card-interactive flex items-center gap-3 p-3 sm:p-3.5"
                            style={{
                              borderColor: isNext ? 'var(--accent)' : undefined,
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => toggleLessonCompleted(course.id, les.slug)}
                              aria-label={`Đánh dấu bài ${les.title} ${done ? 'chưa xong' : 'đã xong'}`}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                            >
                              {done ? (
                                <CheckCircle2
                                  className="h-5 w-5"
                                  style={{ color: 'var(--success)' }}
                                />
                              ) : inProgress ? (
                                <Clock className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                              ) : (
                                <Circle
                                  className="h-5 w-5"
                                  style={{ color: 'var(--border-strong)' }}
                                />
                              )}
                            </button>

                            <Link
                              to={`${ROUTES.lessonPath(course.id, les.slug)}${inProgress ? '?resume=1' : ''}`}
                              className="flex min-w-0 flex-1 items-center gap-3.5 no-underline"
                              style={{ color: 'var(--ink)' }}
                            >
                              {les.thumbnail && (
                                <img
                                  src={les.thumbnail}
                                  alt={les.title}
                                  loading="lazy"
                                  className="hidden sm:block w-28 md:w-32 aspect-video shrink-0 rounded-lg border object-cover"
                                  style={{
                                    borderColor: 'var(--border)',
                                    backgroundColor: 'var(--surface-subtle)',
                                  }}
                                />
                              )}

                              <div className="min-w-0 flex-1">
                                <div
                                  className={`font-serif-editorial text-[16px] sm:text-[17px] font-medium leading-snug ${
                                    done ? 'opacity-65' : ''
                                  }`}
                                >
                                  {primaryTitle}
                                </div>
                                {!isEn && les.titleVi && les.titleVi !== les.title && (
                                  <div
                                    className="mt-0.5 text-xs truncate"
                                    style={{ color: 'var(--ink-muted)' }}
                                  >
                                    {les.title}
                                  </div>
                                )}
                                <div
                                  className="mt-1.5 flex flex-wrap items-center gap-2 text-xs"
                                  style={{ color: 'var(--ink-secondary)' }}
                                >
                                  <span className="inline-flex items-center gap-1">
                                    <FileText
                                      className="h-3.5 w-3.5"
                                      style={{ color: 'var(--success)' }}
                                    />
                                    <span>
                                      {isEn ? `Lesson ${les.globalIndex}` : `Bài ${les.globalIndex}`}
                                    </span>
                                  </span>
                                  <span>·</span>
                                  <span>{isEn ? 'Read' : 'Đọc'}</span>
                                  {les.durationMinutes && (
                                    <>
                                      <span>·</span>
                                      <span className="font-mono-tabular">
                                        {les.durationMinutes} {isEn ? 'min' : 'phút'}
                                      </span>
                                    </>
                                  )}
                                  {isNext && !done && (
                                    <span
                                      className="ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                      style={{
                                        backgroundColor: 'var(--accent-soft)',
                                        color: 'var(--accent)',
                                      }}
                                    >
                                      {isEn ? 'Start' : 'Bắt đầu'} →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Link>

                            <button
                              type="button"
                              onClick={() => toggleLessonNeedsReview(course.id, les.slug)}
                              aria-label={needsReview ? 'Bỏ đánh dấu ôn lại' : 'Đánh dấu ôn lại'}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-opacity hover:opacity-80"
                              style={{
                                color: needsReview ? 'var(--callout-border)' : 'var(--ink-muted)',
                              }}
                            >
                              <Bookmark
                                className="h-4 w-4"
                                fill={needsReview ? 'currentColor' : 'none'}
                              />
                            </button>

                            <Link
                              to={ROUTES.lessonPath(course.id, les.slug)}
                              aria-label={primaryTitle}
                              className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pt-6 space-y-7">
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

              {explicitObjectives.length > 0 && (
                <section className="card-ring px-5 py-5 sm:px-6">
                  <h3
                    className="font-serif-editorial text-lg font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    {isEn ? "What you'll learn" : 'Bạn sẽ học được gì'}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[14.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {explicitObjectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {prerequisitesList.length > 0 && (
                <div>
                  <h3
                    className="font-serif-editorial text-xl font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    {isEn ? 'Prerequisites' : 'Yêu cầu trước khi học'}
                  </h3>
                  <ul
                    className="mt-2.5 list-disc pl-5 space-y-2 text-[15px] leading-[1.65]"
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
                  <h3
                    className="font-serif-editorial text-xl font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    {isEn ? 'Who this course is for' : 'Khóa học này dành cho ai'}
                  </h3>
                  <ul
                    className="mt-2.5 list-disc pl-5 space-y-2 text-[15px] leading-[1.65]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {audienceList.map((aud, idx) => (
                      <li key={idx}>{aud}</li>
                    ))}
                  </ul>
                </div>
              )}

              {course.cheatSheet && (
                <section id="cheatsheet" className="scroll-mt-24 pt-2">
                  <CourseCheatSheet
                    courseId={course.id}
                    courseCode={course.code}
                    courseTitle={isEn ? course.title : course.titleVi || course.title}
                    cheatSheet={course.cheatSheet}
                    expandTrigger={cheatSheetExpandSignal}
                  />
                </section>
              )}
            </div>
          )}
        </div>

        {/* Right Sticky Summary Sidebar */}
        <aside className="w-full lg:w-[300px] xl:w-[330px] shrink-0 lg:sticky lg:top-20">
          <div className="card-ring p-5 sm:p-6 space-y-5">
            {whoShort && (
              <div>
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.1em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {isEn ? 'Who this is for' : 'Dành cho ai'}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {whoShort}
                </p>
              </div>
            )}

            {whoShort && beforeShort && (
              <hr style={{ borderColor: 'var(--border)' }} />
            )}

            {beforeShort && (
              <div>
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.1em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {isEn ? 'Before you start' : 'Trước khi bắt đầu'}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {beforeShort}
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
