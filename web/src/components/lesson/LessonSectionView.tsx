import React from 'react';
import { Sparkles } from 'lucide-react';
import type { ParsedBlockItem, ParsedLessonSection } from '../../lib/lessonSections';
import type { ReadingMode } from '../../types/academy';
import { LessonParsedItem } from './section/LessonBlockRenderer';
import { LessonRoadmapSection } from './section/LessonRoadmapSection';
import { LessonObjectiveItem, LessonSectionHeading } from './section/LessonSectionHeading';

export { ViReadOnlyText } from './section/LessonBlockRenderer';

interface LessonSectionViewProps {
  sections: ParsedLessonSection[];
  readingMode: ReadingMode;
  fontSize: number;
  lessonTitle: string;
  hasBlocks: boolean;
  isQuiz: boolean;
  lessonUrl: string;
}

function getItemKey(item: ParsedBlockItem): string {
  return item.kind === 'block' ? item.block.id : item.id;
}

export const LessonSectionView: React.FC<LessonSectionViewProps> = React.memo(
  ({ sections, readingMode, fontSize, lessonTitle, hasBlocks, isQuiz, lessonUrl }) => {
    const preferVi = readingMode === 'vi' || readingMode === 'peek';
    const isSideBySide = readingMode === 'side-by-side';

    const hasAnyVi = React.useMemo(() => {
      for (const sec of sections) {
        for (const item of sec.items) {
          if (item.kind === 'block' && item.block.vi?.trim()) return true;
          if (item.kind === 'pro-tip' && item.bodyBlock.vi?.trim()) return true;
        }
      }
      return false;
    }, [sections]);

    if (!hasBlocks) {
      return (
        <div className="mt-4">
          <div
            className="card-elevated mt-6 p-6 text-sm"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {isQuiz ? (
              <>
                Đây là trang <strong>Bài kiểm tra / Chứng chỉ (Quiz)</strong>. Trạng thái làm bài trên
                tài khoản gốc của bạn vẫn được giữ nguyên — bạn có thể{' '}
                <a
                  href={lessonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent)' }}
                >
                  mở trang gốc để làm bài kiểm tra
                </a>{' '}
                sau khi học xong chương này.
              </>
            ) : (
              'Bài học này chủ yếu gồm video bài giảng phía trên và phần phụ đề/transcript bên dưới.'
            )}
          </div>
        </div>
      );
    }

    const renderSection = (sec: ParsedLessonSection): React.ReactNode => {
      if (sec.kind === 'objectives') {
        return (
          <section key={sec.id} className="card-elevated mt-7 p-5 sm:p-7">
            <LessonSectionHeading
              section={sec}
              readingMode={readingMode}
              sizeClass="text-xl sm:text-[1.35rem]"
            />
            <div className="space-y-2.5">
              {sec.items.map((item) => (
                <LessonObjectiveItem
                  key={getItemKey(item)}
                  item={item}
                  readingMode={readingMode}
                  fontSize={fontSize}
                  lessonTitle={lessonTitle}
                  hasAnyVi={hasAnyVi}
                />
              ))}
            </div>
          </section>
        );
      }

      if (sec.kind === 'roadmap' && sec.roadmapItems) {
        return (
          <LessonRoadmapSection
            key={sec.id}
            section={sec}
            readingMode={readingMode}
            fontSize={fontSize}
            hasAnyVi={hasAnyVi}
          />
        );
      }

      const itemsNode = sec.items.map((item) => (
        <LessonParsedItem
          key={getItemKey(item)}
          item={item}
          readingMode={readingMode}
          fontSize={fontSize}
          lessonTitle={lessonTitle}
          hasAnyVi={hasAnyVi}
        />
      ));

      if (sec.kind === 'lead') {
        return (
          <section key={sec.id} className="mt-7 space-y-4">
            {itemsNode}
          </section>
        );
      }

      if (sec.kind === 'takeaways') {
        return (
          <section
            key={sec.id}
            id={sec.id}
            data-section-anchor
            className="mt-9 rounded-2xl p-5 sm:p-7"
            style={{
              backgroundColor: 'var(--surface-tint)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div
              className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--accent)' }}
            >
              {preferVi ? 'Điểm chính cần nhớ' : 'Key Takeaways'}
            </div>
            <LessonSectionHeading
              section={sec}
              readingMode={readingMode}
              sizeClass="text-xl sm:text-[1.4rem]"
            />
            <div className="space-y-3.5">{itemsNode}</div>
          </section>
        );
      }

      if (sec.kind === 'reflection') {
        return (
          <section
            key={sec.id}
            id={sec.id}
            data-section-anchor
            className="mt-10 rounded-2xl p-5 sm:p-7"
            style={{
              background: 'var(--reflection-bg)',
              border: '1px solid var(--reflection-border)',
            }}
          >
            <div
              className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--accent)' }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{preferVi ? 'Suy ngẫm & Thực hành' : 'Reflection & Practice'}</span>
            </div>
            <LessonSectionHeading
              section={sec}
              readingMode={readingMode}
              sizeClass="text-xl sm:text-[1.4rem]"
            />
            <div className="space-y-4">{itemsNode}</div>
          </section>
        );
      }

      return (
        <section
          key={sec.id}
          id={sec.id}
          data-section-anchor
          className={
            sec.kind === 'whats-next'
              ? 'mt-10 border-t pt-8'
              : 'mt-10 border-t pt-8 first:mt-6 first:border-t-0 first:pt-0'
          }
          style={{ borderColor: 'var(--border)' }}
        >
          <LessonSectionHeading section={sec} readingMode={readingMode} />
          <div className="space-y-4">{itemsNode}</div>
        </section>
      );
    };

    return (
      <div className="mt-4">
        {preferVi && !hasAnyVi && (
          <div
            className="mt-4 mb-3 rounded-lg border px-4 py-2.5 text-xs leading-relaxed"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-tint)',
              color: 'var(--ink-secondary)',
            }}
          >
            Bài học này hiện đang hiển thị <strong>bản gốc tiếng Anh (EN)</strong> từ Anthropic Partner Academy — bản dịch tiếng Việt sẽ được cập nhật sau.
          </div>
        )}
        {readingMode === 'peek' && hasAnyVi && (
          <div
            className="mt-4 mb-2 rounded-lg border px-3.5 py-2 text-xs"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-tint)',
              color: 'var(--ink-secondary)',
            }}
          >
            <span className="hidden sm:inline">
              <strong>Chế độ Soi gốc:</strong> Rê chuột vào nút <code className="font-mono-tabular">EN</code> ở góc đoạn để xem nhanh tiếng Anh · Bấm vào đoạn hoặc nút <code className="font-mono-tabular">EN</code> để ghim cố định.
            </span>
            <span className="sm:hidden">
              <strong>Chế độ Soi gốc:</strong> Chạm vào bất kỳ đoạn nào hoặc nút <code className="font-mono-tabular">EN</code> để mở/đóng bản gốc tiếng Anh.
            </span>
          </div>
        )}
        {isSideBySide && (
          <div
            className="mt-6 hidden lg:grid grid-cols-2 gap-8 border-b pb-2 text-xs font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            <div>Original English (EN)</div>
            <div>Tiếng Việt (VI)</div>
          </div>
        )}
        {sections.map(renderSection)}
      </div>
    );
  }
);
