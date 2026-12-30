import React from 'react';
import { ExternalLink, Lightbulb, Sparkles } from 'lucide-react';
import { YOUTUBE_EMBED_BASE_URL } from '../../../constants/academy';
import type { ParsedBlockItem } from '../../../lib/lessonSections';
import { isStandaloneImageBlock } from '../../../lib/markdown';
import type { LessonBlock, ReadingMode } from '../../../types/academy';
import { MarkdownView } from '../../MarkdownView';
import { BilingualPeekBlock } from '../BilingualPeekBlock';

const InteractiveWidgetHost = React.lazy(() => import('../interactive/InteractiveWidgetHost'));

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

interface LessonRawBlockProps {
  block: LessonBlock;
  readingMode: ReadingMode;
  fontSize: number;
  hasAnyVi: boolean;
  promptBadge?: boolean;
}

export const LessonRawBlock: React.FC<LessonRawBlockProps> = React.memo(
  ({ block, readingMode, fontSize, hasAnyVi, promptBadge }) => {
    if (block.type === 'hr') {
      return <hr className="my-6" style={{ borderColor: 'var(--border)' }} />;
    }

    if (block.type === 'code' || isStandaloneImageBlock(block.en)) {
      return (
        <div className="my-2">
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
          <div>
            {badge}
            <MarkdownView content={block.en} fontSize={fontSize} />
          </div>
        );
      }
      return (
        <BilingualPeekBlock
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
  }
);

interface LessonParsedItemProps {
  item: ParsedBlockItem;
  readingMode: ReadingMode;
  fontSize: number;
  lessonTitle: string;
  hasAnyVi: boolean;
}

export const LessonParsedItem: React.FC<LessonParsedItemProps> = React.memo(
  ({ item, readingMode, fontSize, lessonTitle, hasAnyVi }) => {
    const preferVi = readingMode === 'vi' || readingMode === 'peek';

    if (item.kind === 'embed-youtube') {
      return (
        <div className="card-elevated overflow-hidden my-5">
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`${YOUTUBE_EMBED_BASE_URL}/${item.youtubeId}?rel=0`}
              title={lessonTitle}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div
            className="flex items-center justify-end border-t px-4 py-2 text-xs"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-tint)',
            }}
          >
            <a
              href={`https://www.youtube.com/watch?v=${item.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span>{preferVi ? 'Xem trên YouTube' : 'Watch on YouTube'}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      );
    }

    if (item.kind === 'native-widget') {
      return (
        <React.Suspense
          fallback={
            <div
              className="my-5 h-40 animate-pulse rounded-2xl border"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            />
          }
        >
          <InteractiveWidgetHost
            widgetId={item.widgetId}
            readingMode={readingMode}
            titleEn={item.titleEn}
            titleVi={item.titleVi}
          />
        </React.Suspense>
      );
    }

    if (item.kind === 'embed-interactive') {
      const displayTitle = preferVi ? item.titleVi : item.titleEn;
      return (
        <div className="card-elevated overflow-hidden my-5">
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
                  ? 'Bài tập tương tác gốc trên academy.claude.com — mở trong tab mới để thực hành trực tiếp.'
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
      const titleText = preferVi ? item.titleBlock.vi || item.titleBlock.en : item.titleBlock.en;
      return (
        <div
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
          <div className="mt-2">
            <LessonRawBlock
              block={item.bodyBlock}
              readingMode={readingMode}
              fontSize={fontSize}
              hasAnyVi={hasAnyVi}
            />
          </div>
        </div>
      );
    }

    if (item.kind === 'open-in-claude') {
      const label = preferVi ? item.labelVi : item.labelEn;
      return (
        <div className="my-3">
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

    return (
      <LessonRawBlock
        block={item.block}
        readingMode={readingMode}
        fontSize={fontSize}
        hasAnyVi={hasAnyVi}
        promptBadge={item.promptBadge}
      />
    );
  }
);
