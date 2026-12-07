import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileQuestion } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { QuizRunner } from '../components/lesson/QuizRunner';
import { COURSE_REVIEW_QUIZ_SLUG, ROUTES } from '../constants/academy';
import { useCourse } from '../hooks/useCourse';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLessonState, useStudyPreferences } from '../hooks/useStudyStore';

export const CourseQuizPage: React.FC = () => {
  const { courseId = '' } = useParams();
  const { course, error, loading } = useCourse(courseId);
  const prefs = useStudyPreferences();
  const quizState = useLessonState(course?.id ?? '', COURSE_REVIEW_QUIZ_SLUG);

  usePageMeta(
    course ? `Quiz ôn tập cuối khóa – ${course.titleVi || course.title}` : null,
    course ? course.taglineVi || course.tagline : null
  );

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
    return <PageSkeleton maxWidthClass="max-w-4xl" />;
  }

  if (!course) {
    return (
      <ErrorBanner
        message="Không tìm thấy dữ liệu khóa học."
        backTo={ROUTES.HOME}
        backLabel="Về danh sách khóa học"
      />
    );
  }

  if (course.finalQuizLessonSlug) {
    return (
      <Navigate to={ROUTES.lessonPath(course.id, course.finalQuizLessonSlug)} replace />
    );
  }

  if (!course.courseQuiz) {
    return (
      <ErrorBanner
        message="Khóa học này chưa có bài quiz ôn tập cuối khóa."
        backTo={ROUTES.coursePath(course.id)}
        backLabel="Quay lại trang khóa học"
      />
    );
  }

  const preferVi = prefs.readingMode === 'vi' || prefs.readingMode === 'peek';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={ROUTES.coursePath(course.id)}
          className="inline-flex items-center gap-1.5 text-xs font-medium no-underline hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại khóa {course.code}: {preferVi && course.titleVi ? course.titleVi : course.title}</span>
        </Link>

        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
        >
          <FileQuestion className="h-3.5 w-3.5" />
          <span>Ôn tập cuối khóa</span>
        </span>
      </div>

      <h1
        className="font-serif-editorial mt-4 text-3xl font-medium leading-tight sm:text-4xl"
        style={{ color: 'var(--ink)' }}
      >
        {preferVi && course.courseQuiz.titleVi
          ? course.courseQuiz.titleVi
          : course.courseQuiz.title}
      </h1>

      <QuizRunner
        courseId={course.id}
        lessonSlug={COURSE_REVIEW_QUIZ_SLUG}
        quiz={course.courseQuiz}
        readingMode={prefs.readingMode}
        fontSize={prefs.fontSize}
        savedAttempt={quizState.quizResult}
        autoCompleteLesson={false}
        officialUrl={course.url}
      />
    </div>
  );
};
