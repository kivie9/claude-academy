import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Images, Info, ScrollText } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { CourseTab, NextLessonTarget } from './types';

interface CourseTabsProps {
  activeTab: CourseTab;
  totalLessons: number;
  cheatSheetItemsCount: number | null;
  hasOverview: boolean;
  galleryImagesCount: number;
  onSelectTab: (tab: CourseTab) => void;
}

export const CourseTabs: React.FC<CourseTabsProps> = React.memo(
  ({
    activeTab,
    totalLessons,
    cheatSheetItemsCount,
    hasOverview,
    galleryImagesCount,
    onSelectTab,
  }) => {
    return (
      <div
        className="sticky top-14 z-20 -mx-4 px-4 sm:-mx-6 sm:px-6 py-2.5 border-y backdrop-blur-sm"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'color-mix(in srgb, var(--bg) 92%, transparent)',
        }}
      >
        <div
          role="tablist"
          aria-label="Chế độ xem khóa học"
          className="inline-flex max-w-full w-full sm:w-auto overflow-x-auto no-scrollbar rounded-lg border p-1 gap-1"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'syllabus'}
            onClick={() => onSelectTab('syllabus')}
            className="flex-1 sm:flex-none shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors"
            style={{
              backgroundColor: activeTab === 'syllabus' ? 'var(--surface)' : 'transparent',
              color: activeTab === 'syllabus' ? 'var(--accent)' : 'var(--ink-secondary)',
              boxShadow: activeTab === 'syllabus' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>Bài học</span>
            <span
              className="font-mono-tabular rounded-full px-1.5 py-0.5 text-[11px]"
              style={{
                backgroundColor: activeTab === 'syllabus' ? 'var(--accent-soft)' : 'var(--surface)',
                color: activeTab === 'syllabus' ? 'var(--accent)' : 'var(--ink-muted)',
              }}
            >
              {totalLessons}
            </span>
          </button>

          {cheatSheetItemsCount !== null && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cheatsheet'}
              onClick={() => onSelectTab('cheatsheet')}
              className="flex-1 sm:flex-none shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'cheatsheet' ? 'var(--surface)' : 'transparent',
                color: activeTab === 'cheatsheet' ? 'var(--accent)' : 'var(--ink-secondary)',
                boxShadow: activeTab === 'cheatsheet' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              <ScrollText className="h-3.5 w-3.5 shrink-0" />
              <span>Cheat Sheet</span>
              <span
                className="font-mono-tabular rounded-full px-1.5 py-0.5 text-[11px]"
                style={{
                  backgroundColor:
                    activeTab === 'cheatsheet' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: activeTab === 'cheatsheet' ? 'var(--accent)' : 'var(--ink-muted)',
                }}
              >
                {cheatSheetItemsCount}
              </span>
            </button>
          )}

          {hasOverview && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => onSelectTab('overview')}
              className="flex-1 sm:flex-none shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'overview' ? 'var(--surface)' : 'transparent',
                color: activeTab === 'overview' ? 'var(--accent)' : 'var(--ink-secondary)',
                boxShadow: activeTab === 'overview' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              {galleryImagesCount > 0 ? (
                <Images className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Info className="h-3.5 w-3.5 shrink-0" />
              )}
              {galleryImagesCount > 0 ? (
                <>
                  <span className="sm:hidden">Tổng quan</span>
                  <span className="hidden sm:inline">Tổng quan & Minh họa</span>
                </>
              ) : (
                <span>Tổng quan</span>
              )}
              {galleryImagesCount > 0 && (
                <span
                  className="font-mono-tabular rounded-full px-1.5 py-0.5 text-[11px]"
                  style={{
                    backgroundColor:
                      activeTab === 'overview' ? 'var(--accent-soft)' : 'var(--surface)',
                    color: activeTab === 'overview' ? 'var(--accent)' : 'var(--ink-muted)',
                  }}
                >
                  {galleryImagesCount} ảnh
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    );
  }
);

interface CourseTabFooterProps {
  courseId: string;
  totalLessons: number;
  nextLesson: NextLessonTarget;
  onSwitchToSyllabus: () => void;
}

export const CourseTabFooter: React.FC<CourseTabFooterProps> = React.memo(
  ({ courseId, totalLessons, nextLesson, onSwitchToSyllabus }) => {
    return (
      <div
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t pt-5"
        style={{ borderColor: 'var(--border)' }}
      >
        <button
          type="button"
          onClick={() => {
            onSwitchToSyllabus();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink)',
          }}
        >
          <BookOpen className="h-4 w-4" />
          <span>Chuyển sang danh sách bài học ({totalLessons} bài)</span>
        </button>

        {nextLesson.slug && (
          <Link
            to={`${ROUTES.lessonPath(courseId, nextLesson.slug)}${nextLesson.resume ? '?resume=1' : ''}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <span>{nextLesson.label}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        )}
      </div>
    );
  }
);
