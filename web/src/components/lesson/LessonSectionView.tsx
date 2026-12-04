import React from 'react';
import { ChevronRight, ExternalLink, Lightbulb, Sparkles } from 'lucide-react';
import { YOUTUBE_EMBED_BASE_URL } from '../../constants/academy';
import type { ParsedBlockItem, ParsedLessonSection } from '../../lib/lessonSections';
import { isStandaloneImageBlock } from '../../lib/markdown';
import type { LessonBlock, ReadingMode } from '../../types/academy';
import { MarkdownView } from '../MarkdownView';
import { BilingualPeekBlock } from './BilingualPeekBlock';

const BULLET_PREFIX_RE = /^[-*]\s+/;

interface ViReadOnlyProps {
  text: string;
  fontSize: number;
}

export const ViReadOnlyText: React.FC<ViReadOnlyProps> = React.memo(({ text, fontSize }) => {
  if (text.trim()) {
    return <MarkdownView content={text} fontSize={fontSize} />;
  }
  return (
    <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
      Đoạn này chưa có bản dịch tiếng Việt.
    </p>
  );
});

interface LessonSectionViewProps {
  sections: ParsedLessonSection[];
  readingMode: ReadingMode;
  fontSize: number;
  lessonTitle: string;
  hasBlocks: boolean;
  isQuiz: boolean;
  lessonUrl: string;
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

    const renderRawBlockByMode = (block: LessonBlock, promptBadge?: boolean): React.ReactNode => {
      if (block.type === 'hr') {
        return <hr key={block.id} className="my-6" style={{ borderColor: 'var(--border)' }} />;
      }

      if (block.type === 'code' || isStandaloneImageBlock(block.en)) {
        return (
          <div key={block.id} className="my-2">
            <MarkdownView content={block.en} fontSize={fontSize} />
          </div>
        );
      }

      const viText = block.vi || '';
      const badge = promptBadge ? (
        <span
          className="mb-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider font-mono-tabular"
          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
        >
          Prompt
        </span>
      ) : null;

      const hasDiffPeek = Boolean(viText.trim() && block.en.trim() !== viText.trim());

      if (readingMode === 'en') {
        return (
          <BilingualPeekBlock
            key={block.id}
            mode="en"
            peekLabel="VI"
            hasPeek={hasDiffPeek}
            primary={
              <div>
                {badge}
                <MarkdownView content={block.en} fontSize={fontSize} />
              </div>
            }
            peek={<MarkdownView content={viText} fontSize={Math.max(13, fontSize - 1)} />}
          />
        );
      }

      if (readingMode === 'vi' || readingMode === 'peek') {
        if (!hasAnyVi) {
          return (
            <div key={block.id}>
              {badge}
              <MarkdownView content={block.en} fontSize={fontSize} />
            </div>
          );
        }
        return (
          <BilingualPeekBlock
            key={block.id}
            mode={readingMode}
            peekLabel="EN"
            hasPeek={hasDiffPeek}
            primary={
              <div>
                {badge}
                {viText.trim() ? (
                  <MarkdownView content={viText} fontSize={fontSize} />
                ) : (
                  <div className="opacity-70">
                    <span
                      className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-medium"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
                    >
                      Chưa dịch — hiển thị gốc EN
                    </span>
                    <MarkdownView content={block.en} fontSize={fontSize} />
                  </div>
                )}
              </div>
            }
            peek={<MarkdownView content={block.en} fontSize={Math.max(13, fontSize - 1)} />}
          />
        );
      }

      if (readingMode === 'interleaved') {
        return (
          <div
            key={block.id}
            className="space-y-2.5 border-b pb-4 last:border-b-0 last:pb-0"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              {badge}
              <MarkdownView content={block.en} fontSize={fontSize} />
            </div>
            <div className="pl-3 border-l-2" style={{ borderColor: 'var(--accent)' }}>
              <ViReadOnlyText text={viText} fontSize={fontSize} />
            </div>
          </div>
        );
      }

      return (
        <div
          key={block.id}
          className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-start border-b pb-4 last:border-b-0 last:pb-0"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            {badge}
            <MarkdownView content={block.en} fontSize={fontSize} />
          </div>
          <div className="min-w-0">
            {badge}
            <ViReadOnlyText text={viText} fontSize={fontSize} />
          </div>
        </div>
      );
    };

    const renderParsedItem = (item: ParsedBlockItem): React.ReactNode => {
      if (item.kind === 'embed-youtube') {
        return (
          <div key={item.id} className="card-elevated overflow-hidden my-5">
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`${YOUTUBE_EMBED_BASE_URL}/${item.youtubeId}?rel=0`}
                title={lessonTitle}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        );
      }

      if (item.kind === 'embed-interactive') {
        const displayTitle = preferVi ? item.titleVi : item.titleEn;
        return (
          <div key={item.id} className="card-elevated overflow-hidden my-5">
            <div
              className="flex items-center justify-between gap-2 border-b px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--surface-tint)',
                borderColor: 'var(--border)',
                color: 'var(--accent)',
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {preferVi
                    ? 'Bài tập tương tác · Claude Academy'
                    : 'Interactive Exercise · Claude Academy'}
                </span>
              </span>
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h4
                  className="font-serif-editorial text-lg font-medium leading-snug"
                  style={{ color: 'var(--ink)' }}
                >
                  {displayTitle}
                </h4>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {preferVi
                    ? 'Bài tập kéo-thả tương tác gốc trên academy.claude.com — mở trong tab mới để thực hành trực tiếp.'
                    : 'Interactive exercise hosted on academy.claude.com — open in a new tab to try it directly.'}
                </p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white no-underline transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>{preferVi ? 'Mở bài tập tương tác' : 'Open interactive exercise'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        );
      }

      if (item.kind === 'pro-tip') {
        const titleText = preferVi
          ? item.titleBlock.vi || item.titleBlock.en
          : item.titleBlock.en;
        return (
          <div
            key={item.id}
            className="my-4 rounded-xl border px-4 py-3.5"
            style={{
              backgroundColor: 'var(--tip-bg)',
              borderColor: 'var(--tip-border)',
              color: 'var(--tip-ink)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <Lightbulb className="h-4 w-4 shrink-0" />
              <span>{titleText}</span>
            </div>
            <div className="mt-2">{renderRawBlockByMode(item.bodyBlock)}</div>
          </div>
        );
      }

      if (item.kind === 'open-in-claude') {
        const label = preferVi ? item.labelVi : item.labelEn;
        return (
          <div key={item.id} className="my-3">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold no-underline transition-colors hover:opacity-85"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink)',
              }}
            >
              <span>{label}</span>
              <ExternalLink className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            </a>
          </div>
        );
      }

      return renderRawBlockByMode(item.block, item.promptBadge);
    };

    const renderSectionHeading = (
      sec: ParsedLessonSection,
      sizeClass = 'text-[1.42rem] sm:text-[1.58rem]'
    ): React.ReactNode => {
      if (!sec.headingBlock) return null;
      if (isSideBySide) {
        return (
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-8 mb-4">
            <h2
              className={`font-serif-editorial font-medium leading-tight ${sizeClass}`}
              style={{ color: 'var(--ink)' }}
            >
              {sec.titleEn}
            </h2>
            <h2
              className={`font-serif-editorial font-medium leading-tight ${sizeClass}`}
              style={{ color: 'var(--ink)' }}
            >
              {sec.titleVi}
            </h2>
          </div>
        );
      }
      if (readingMode === 'interleaved') {
        return (
          <div className="mb-4">
            <h2
              className={`font-serif-editorial font-medium leading-tight ${sizeClass}`}
              style={{ color: 'var(--ink)' }}
            >
              {sec.titleEn}
            </h2>
            {sec.titleVi && sec.titleVi !== sec.titleEn && (
              <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent)' }}>
                {sec.titleVi}
              </p>
            )}
          </div>
        );
      }
      const text = preferVi ? sec.titleVi || sec.titleEn : sec.titleEn;
      const hasHeadingPeek = Boolean(
        sec.titleVi && sec.titleEn && sec.titleVi.trim() !== sec.titleEn.trim()
      );
      const peekMode = readingMode === 'en' ? 'en' : readingMode === 'peek' ? 'peek' : 'vi';
      return (
        <BilingualPeekBlock
          mode={peekMode}
          peekLabel={preferVi ? 'EN' : 'VI'}
          hasPeek={hasHeadingPeek}
          className="mb-4"
          primary={
            <h2
              className={`font-serif-editorial font-medium leading-tight ${sizeClass}`}
              style={{ color: 'var(--ink)' }}
            >
              {text}
            </h2>
          }
          peek={
            <div className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {preferVi ? sec.titleEn : sec.titleVi}
            </div>
          }
        />
      );
    };

    const renderObjectiveItem = (item: ParsedBlockItem): React.ReactNode => {
      if (item.kind !== 'block') return renderParsedItem(item);
      const b = item.block;
      const isBullet = b.en.trim().startsWith('- ') || b.en.trim().startsWith('* ');
      if (!isBullet) {
        return renderRawBlockByMode(b);
      }

      const stripBullet = (s: string): string => s.trim().replace(BULLET_PREFIX_RE, '');
      const cleanBlock: LessonBlock = {
        ...b,
        en: stripBullet(b.en),
        vi: b.vi ? stripBullet(b.vi) : '',
      };

      if (isSideBySide) {
        return (
          <div key={b.id} className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-start">
            <div className="flex items-start gap-2.5 min-w-0">
              <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <div className="min-w-0 flex-1">
                <MarkdownView content={cleanBlock.en} fontSize={fontSize} />
              </div>
            </div>
            <div className="flex items-start gap-2.5 min-w-0">
              <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <div className="min-w-0 flex-1">
                <ViReadOnlyText text={cleanBlock.vi} fontSize={fontSize} />
              </div>
            </div>
          </div>
        );
      }

      return (
        <div key={b.id} className="flex items-start gap-2.5">
          <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <div className="min-w-0 flex-1">{renderRawBlockByMode(cleanBlock)}</div>
        </div>
      );
    };

    const renderSection = (sec: ParsedLessonSection): React.ReactNode => {
      if (sec.kind === 'objectives') {
        return (
          <section key={sec.id} className="card-elevated mt-7 p-5 sm:p-7">
            {renderSectionHeading(sec, 'text-xl sm:text-[1.35rem]')}
            <div className="space-y-2.5">{sec.items.map((item) => renderObjectiveItem(item))}</div>
          </section>
        );
      }

      if (sec.kind === 'roadmap' && sec.roadmapItems) {
        const eyebrowText = isSideBySide
          ? 'Course roadmap · Lộ trình khóa học'
          : preferVi
            ? sec.titleVi || 'Lộ trình khóa học'
            : sec.titleEn || 'Course roadmap';

        return (
          <section key={sec.id} className="card-elevated mt-6 p-5 sm:p-7">
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {eyebrowText}
            </div>
            {sec.subtitleBlock && (
              <div className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {renderRawBlockByMode(sec.subtitleBlock)}
              </div>
            )}
            <ol className="mt-4 divide-y" style={{ borderColor: 'var(--border)' }}>
              {sec.roadmapItems.map((rm) => {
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

      if (sec.kind === 'lead') {
        return (
          <section key={sec.id} className="mt-7 space-y-4">
            {sec.items.map((item) => renderParsedItem(item))}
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
            {renderSectionHeading(sec, 'text-xl sm:text-[1.4rem]')}
            <div className="space-y-3.5">{sec.items.map((item) => renderParsedItem(item))}</div>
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
            {renderSectionHeading(sec, 'text-xl sm:text-[1.4rem]')}
            <div className="space-y-4">{sec.items.map((item) => renderParsedItem(item))}</div>
          </section>
        );
      }

      if (sec.kind === 'whats-next') {
        return (
          <section
            key={sec.id}
            id={sec.id}
            data-section-anchor
            className="mt-10 border-t pt-8"
            style={{ borderColor: 'var(--border)' }}
          >
            {renderSectionHeading(sec)}
            <div className="space-y-4">{sec.items.map((item) => renderParsedItem(item))}</div>
          </section>
        );
      }

      return (
        <section
          key={sec.id}
          id={sec.id}
          data-section-anchor
          className="mt-10 border-t pt-8 first:mt-6 first:border-t-0 first:pt-0"
          style={{ borderColor: 'var(--border)' }}
        >
          {renderSectionHeading(sec)}
          <div className="space-y-4">{sec.items.map((item) => renderParsedItem(item))}</div>
        </section>
      );
    };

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
        {sections.map((sec) => renderSection(sec))}
      </div>
    );
  }
);
