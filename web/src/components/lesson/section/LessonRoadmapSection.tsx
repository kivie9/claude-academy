import React from 'react';
import type { ParsedLessonSection } from '../../../lib/lessonSections';
import type { ReadingMode } from '../../../types/academy';
import { BilingualPeekBlock } from '../BilingualPeekBlock';
import { LessonRawBlock } from './LessonBlockRenderer';

interface LessonRoadmapSectionProps {
  section: ParsedLessonSection;
  readingMode: ReadingMode;
  fontSize: number;
  hasAnyVi: boolean;
}

export const LessonRoadmapSection: React.FC<LessonRoadmapSectionProps> = React.memo(
  ({ section, readingMode, fontSize, hasAnyVi }) => {
    const preferVi = readingMode === 'vi' || readingMode === 'peek';
    const isSideBySide = readingMode === 'side-by-side';

    const eyebrowText = isSideBySide
      ? 'Course roadmap · Lộ trình khóa học'
      : preferVi
        ? section.titleVi || 'Lộ trình khóa học'
        : section.titleEn || 'Course roadmap';

    return (
      <section className="card-elevated mt-6 p-5 sm:p-7">
        <div
          className="text-[11px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          {eyebrowText}
        </div>
        {section.subtitleBlock && (
          <div className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            <LessonRawBlock
              block={section.subtitleBlock}
              readingMode={readingMode}
              fontSize={fontSize}
              hasAnyVi={hasAnyVi}
            />
          </div>
        )}
        <ol className="mt-4 divide-y" style={{ borderColor: 'var(--border)' }}>
          {(section.roadmapItems || []).map((rm) => {
            const titleEn = rm.titleBlock.en.trim();
            const titleVi = (rm.titleBlock.vi || rm.titleBlock.en).trim();
            const descEn = rm.descBlock.en.trim();
            const descVi = (rm.descBlock.vi || '').trim();

            return (
              <li
                key={rm.titleBlock.id}
                className="flex items-start gap-4 py-3.5 first:pt-1 last:pb-0"
                style={{ borderColor: 'var(--border)' }}
              >
                <span
                  className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {rm.index}
                </span>

                {isSideBySide ? (
                  <div className="grid flex-1 gap-4 lg:grid-cols-2 lg:gap-8 min-w-0">
                    <div className="min-w-0">
                      <div
                        className="text-[15px] font-semibold leading-snug"
                        style={{ color: 'var(--ink)' }}
                      >
                        {titleEn}
                      </div>
                      <p
                        className="mt-1 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {descEn}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-[15px] font-semibold leading-snug"
                        style={{ color: 'var(--ink)' }}
                      >
                        {titleVi}
                      </div>
                      <p
                        className="mt-1 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {descVi || descEn}
                      </p>
                    </div>
                  </div>
                ) : readingMode === 'interleaved' ? (
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div>
                      <div
                        className="text-[15px] font-semibold leading-snug"
                        style={{ color: 'var(--ink)' }}
                      >
                        {titleEn}
                      </div>
                      <p
                        className="mt-0.5 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {descEn}
                      </p>
                    </div>
                    <div className="pl-3 border-l-2" style={{ borderColor: 'var(--accent)' }}>
                      <div
                        className="text-[14.5px] font-semibold leading-snug"
                        style={{ color: 'var(--ink)' }}
                      >
                        {titleVi}
                      </div>
                      {descVi && (
                        <p
                          className="mt-0.5 text-sm leading-relaxed"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {descVi}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <BilingualPeekBlock
                    mode={readingMode === 'en' ? 'en' : readingMode === 'peek' ? 'peek' : 'vi'}
                    peekLabel={preferVi ? 'EN' : 'VI'}
                    hasPeek={Boolean(descVi && (titleVi !== titleEn || descVi !== descEn))}
                    className="min-w-0 flex-1"
                    primary={
                      <div>
                        <div
                          className="text-[15px] font-semibold leading-snug"
                          style={{ color: 'var(--ink)' }}
                        >
                          {preferVi ? titleVi : titleEn}
                        </div>
                        <p
                          className="mt-1 text-sm leading-relaxed"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {preferVi ? descVi || descEn : descEn}
                        </p>
                      </div>
                    }
                    peek={
                      <div>
                        <div
                          className="text-sm font-semibold leading-snug"
                          style={{ color: 'var(--ink)' }}
                        >
                          {preferVi ? titleEn : titleVi}
                        </div>
                        <p
                          className="mt-1 text-xs leading-relaxed"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {preferVi ? descEn : descVi}
                        </p>
                      </div>
                    }
                  />
                )}
              </li>
            );
          })}
        </ol>
      </section>
    );
  }
);
