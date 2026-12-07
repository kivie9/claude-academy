import React, { useEffect, useState } from 'react';
import type { CourseFull } from '../../types/academy';
import { CourseTabFooter } from './CourseTabs';
import type { NextLessonTarget } from './types';

interface CourseOverviewTabProps {
  course: CourseFull;
  galleryImagesCount: number;
  moduleImageOffsets: number[];
  nextLesson: NextLessonTarget;
  onJumpToSection: (secIndex: number) => void;
  onOpenLightbox: (globalIdx: number) => void;
  onSwitchToSyllabus: () => void;
}

export const CourseOverviewTab: React.FC<CourseOverviewTabProps> = ({
  course,
  galleryImagesCount,
  moduleImageOffsets,
  nextLesson,
  onJumpToSection,
  onOpenLightbox,
  onSwitchToSyllabus,
}) => {
  const [aboutExpanded, setAboutExpanded] = useState(false);

  useEffect(() => {
    setAboutExpanded(false);
  }, [course.id]);

  const insideModules = course.insideCourse || [];
  const aboutParagraphs = course.aboutVi.length ? course.aboutVi : course.about;
  const visibleAboutParagraphs =
    aboutParagraphs.length > 2 && !aboutExpanded ? aboutParagraphs.slice(0, 2) : aboutParagraphs;

  return (
    <div className="pt-5 space-y-7">
      {(course.about.length > 0 ||
        course.learningObjectives.length > 0 ||
        course.prerequisites.length > 0 ||
        course.audience.length > 0) && (
        <section className="grid gap-5 md:grid-cols-2">
          {course.about.length > 0 && (
            <div className="card-elevated p-5 sm:p-6 space-y-2.5">
              <h2
                className="font-serif-editorial text-xl font-medium"
                style={{ color: 'var(--ink)' }}
              >
                Giới thiệu khóa học (About)
              </h2>
              {visibleAboutParagraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {p}
                </p>
              ))}
              {aboutParagraphs.length > 2 && (
                <button
                  type="button"
                  onClick={() => setAboutExpanded((prev) => !prev)}
                  className="pt-1 text-xs font-semibold hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {aboutExpanded ? 'Thu gọn' : `Đọc thêm (${aboutParagraphs.length - 2} đoạn nữa)`}
                </button>
              )}
            </div>
          )}

          {(course.learningObjectives.length > 0 ||
            course.prerequisites.length > 0 ||
            course.audience.length > 0) && (
            <div className="card-elevated p-5 sm:p-6 space-y-5">
              {course.learningObjectives.length > 0 && (
                <div>
                  <h2
                    className="font-serif-editorial text-xl font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    Mục tiêu học tập
                  </h2>
                  <ul
                    className="mt-2 space-y-1.5 text-sm"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {(course.learningObjectivesVi.length
                      ? course.learningObjectivesVi
                      : course.learningObjectives
                    ).map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {course.prerequisites.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    Yêu cầu kiến thức (Prerequisites)
                  </h3>
                  <ul
                    className="mt-1.5 space-y-1 text-sm"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {(course.prerequisitesVi.length
                      ? course.prerequisitesVi
                      : course.prerequisites
                    ).map((pre, idx) => (
                      <li key={idx}>• {pre}</li>
                    ))}
                  </ul>
                </div>
              )}

              {course.audience.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    Khóa học dành cho ai (Who this is for)
                  </h3>
                  <ul
                    className="mt-1.5 space-y-1 text-sm"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {(course.audienceVi.length ? course.audienceVi : course.audience).map(
                      (aud, idx) => (
                        <li key={idx}>• {aud}</li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {insideModules.length > 0 && (
        <section className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              className="font-serif-editorial text-xl sm:text-2xl font-medium"
              style={{ color: 'var(--ink)' }}
            >
              Nội dung trong khóa học
            </h2>
            {galleryImagesCount > 0 && (
              <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Bấm vào ảnh để phóng to · Bấm tiêu đề chương để mở danh sách bài
              </span>
            )}
          </div>

          <div className="mt-5 space-y-7">
            {insideModules.map((mod, mIdx) => {
              const modImages = mod.images || [];
              const startImgIdx = moduleImageOffsets[mIdx] ?? 0;
              const modTitle = mod.titleVi || mod.title;
              const modDesc = mod.descriptionVi || mod.description;
              const localizedCount = mod.lessonCountLabel
                ? mod.lessonCountLabel.replace(/\blessons?\b/i, 'bài học')
                : '';
              const gridCols =
                modImages.length === 3 || (modImages.length >= 5 && modImages.length % 3 === 0)
                  ? 'grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-2';

              return (
                <div key={mIdx} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className="font-serif-editorial text-lg font-medium"
                      style={{ color: 'var(--ink)' }}
                    >
                      {mod.sectionIndex !== null ? (
                        <button
                          type="button"
                          onClick={() => onJumpToSection(mod.sectionIndex as number)}
                          className="text-left hover:underline"
                          style={{ color: 'var(--ink)' }}
                        >
                          {modTitle}
                        </button>
                      ) : (
                        modTitle
                      )}
                      {mod.titleVi && mod.titleVi !== mod.title && (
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
                            onClick={() => onOpenLightbox(globalIdx)}
                            aria-label={img.alt || modTitle}
                            title="Bấm để phóng to ảnh"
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

      <CourseTabFooter
        courseId={course.id}
        totalLessons={course.totalLessons}
        nextLesson={nextLesson}
        onSwitchToSyllabus={onSwitchToSyllabus}
      />
    </div>
  );
};
