import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { ParsedBlockItem, ParsedLessonSection } from '../../../lib/lessonSections';
import type { LessonBlock, ReadingMode } from '../../../types/academy';
import { MarkdownView } from '../../MarkdownView';
import { BilingualPeekBlock } from '../BilingualPeekBlock';
import { LessonParsedItem, LessonRawBlock, ViReadOnlyText } from './LessonBlockRenderer';

const BULLET_PREFIX_RE = /^[-*]\s+/;

interface LessonSectionHeadingProps {
  section: ParsedLessonSection;
  readingMode: ReadingMode;
  sizeClass?: string;
}

export const LessonSectionHeading: React.FC<LessonSectionHeadingProps> = React.memo(
  ({ section, readingMode, sizeClass = 'text-[1.3rem] sm:text-[1.42rem]' }) => {
    if (!section.headingBlock) return null;
    const preferVi = readingMode === 'vi' || readingMode === 'peek';

    if (readingMode === 'side-by-side') {
      return (
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-8 mb-4">
          <h2
            className={`font-serif-editorial font-medium leading-tight ${sizeClass}`}
            style={{ color: 'var(--ink)' }}
          >
            {section.titleEn}
          </h2>
          <h2
            className={`font-serif-editorial font-medium leading-tight ${sizeClass}`}
            style={{ color: 'var(--ink)' }}
          >
            {section.titleVi}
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
            {section.titleEn}
          </h2>
          {section.titleVi && section.titleVi !== section.titleEn && (
            <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent)' }}>
              {section.titleVi}
            </p>
          )}
        </div>
      );
    }

    const text = preferVi ? section.titleVi || section.titleEn : section.titleEn;
    const hasHeadingPeek = Boolean(
      section.titleVi && section.titleEn && section.titleVi.trim() !== section.titleEn.trim()
    );
    const peekMode = readingMode === 'en' ? 'en' : readingMode === 'peek' ? 'peek' : 'vi';

    return (
      <BilingualPeekBlock
        mode={peekMode}
        peekLabel={preferVi ? 'EN' : 'VI'}
        hasPeek={hasHeadingPeek}
        className="mb-3.5"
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
            {preferVi ? section.titleEn : section.titleVi}
          </div>
        }
      />
    );
  }
);

interface LessonObjectiveItemProps {
  item: ParsedBlockItem;
  readingMode: ReadingMode;
  fontSize: number;
  lessonTitle: string;
  hasAnyVi: boolean;
}

export const LessonObjectiveItem: React.FC<LessonObjectiveItemProps> = React.memo(
  ({ item, readingMode, fontSize, lessonTitle, hasAnyVi }) => {
    if (item.kind !== 'block') {
      return (
        <LessonParsedItem
          item={item}
          readingMode={readingMode}
          fontSize={fontSize}
          lessonTitle={lessonTitle}
          hasAnyVi={hasAnyVi}
        />
      );
    }

    const b = item.block;
    const isBullet = b.en.trim().startsWith('- ') || b.en.trim().startsWith('* ');
    if (!isBullet) {
      return (
        <LessonRawBlock
          block={b}
          readingMode={readingMode}
          fontSize={fontSize}
          hasAnyVi={hasAnyVi}
        />
      );
    }

    const stripBullet = (s: string): string => s.trim().replace(BULLET_PREFIX_RE, '');
    const cleanBlock: LessonBlock = {
      ...b,
      en: stripBullet(b.en),
      vi: b.vi ? stripBullet(b.vi) : '',
    };

    if (readingMode === 'side-by-side') {
      return (
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-start">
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
      <div className="flex items-start gap-2.5">
        <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
        <div className="min-w-0 flex-1">
          <LessonRawBlock
            block={cleanBlock}
            readingMode={readingMode}
            fontSize={fontSize}
            hasAnyVi={hasAnyVi}
          />
        </div>
      </div>
    );
  }
);
