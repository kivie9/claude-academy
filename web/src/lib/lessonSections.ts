import type { LessonBlock } from '../types/academy';
import type {
  ParsedBlockItem,
  ParsedLessonContent,
  ParsedLessonSection,
  RoadmapItem,
  SectionKind,
} from './lessonSectionTypes';

export type {
  ParsedBlockItem,
  ParsedLessonContent,
  ParsedLessonSection,
  RoadmapItem,
  SectionKind,
} from './lessonSectionTypes';

const HEADING_RE = /^#{2,4}\s+(.+)$/;
const HEADING_HASHES_RE = /^#{1,6}\s+/;
const ESTIMATED_EN_RE = /^\*?Estimated time:\s*([^*]+?)\*?$/i;
const ESTIMATED_VI_RE = /^\*?Thời lượng ước tính:\s*([^*]+?)\*?$/i;
const EMBED_LINK_RE = /^\[(?:Embedded|Nhúng):\s*([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/i;
const YOUTUBE_EMBED_RE = /youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{6,})/i;
const WIDGET_MARKER_RE = /^\[Widget:\s*([A-Za-z0-9_-]+)(?:\s*\|\s*([^\]]+))?\]$/;
const NATIVE_EMBED_WIDGET_RE =
  /\/embed\/courses\/[^/]+\/(ThinkingPartnerSorter|ConnectorReachBuilder|ResearchOrNot)(?:[?#]|$)/;
const OPEN_CLAUDE_RE = /^\[([^\]]+)\]\((https:\/\/claude\.ai\/new[^)]*)\)$/i;
const PRO_TIP_RE = /^Pro[- ]?tip$/i;
const ARROW_RE = /^[↓→]$/;

const OBJECTIVES_RE =
  /^(what you['’]ll learn|in this lesson|learning objectives|by the end of this (module|lesson))/i;
const TAKEAWAYS_RE = /^(key takeaways|recap|the bottom line|summary)$/i;
const REFLECTION_RE =
  /^(lesson reflection|exercises?|lesson activity|try it( now)?|put it into practice|before you move on)/i;
const WHATS_NEXT_RE = /^(what['’]s next|next steps)$/i;

const EMBED_PREFIX_RE = /^(?:Embedded|Nhúng):\s*/i;
const EMBED_SUFFIX_RE = /\s*[—–-]\s*(?:interactive exercise|bài tập tương tác)\s*$/i;
const SENTENCE_END_RE = /[.!?]$/;
const PROMPT_PREFIX_RE = /^Prompt(?=\*\*)/;
const PROMPT_BLOCK_RE = /^Prompt\*\*/;
const ORDERED_BULLET_RE = /^\d+\.\s/;
const ROADMAP_MARKER_RE = /^Course roadmap$/i;

const MAX_ROADMAP_TITLE_LENGTH = 75;
const ESTIMATED_TIME_SCAN_LIMIT = 6;
const TOC_SECTION_KINDS = new Set<SectionKind>([
  'takeaways',
  'standard',
  'reflection',
  'whats-next',
]);

interface RawSection {
  headingBlock?: LessonBlock;
  kind: SectionKind;
  blocks: LessonBlock[];
}

function stripHeadingHashes(md: string): string {
  return md.replace(HEADING_HASHES_RE, '').trim();
}

function extractSectionTitles(headingBlock?: LessonBlock): {
  titleEn?: string;
  titleVi?: string;
} {
  if (!headingBlock) return {};
  return {
    titleEn: stripHeadingHashes(headingBlock.en),
    titleVi: stripHeadingHashes(headingBlock.vi || headingBlock.en),
  };
}

function classifyHeading(headingText: string): SectionKind {
  const clean = headingText.trim();
  if (OBJECTIVES_RE.test(clean)) return 'objectives';
  if (TAKEAWAYS_RE.test(clean)) return 'takeaways';
  if (REFLECTION_RE.test(clean)) return 'reflection';
  if (WHATS_NEXT_RE.test(clean)) return 'whats-next';
  return 'standard';
}

function cleanEmbedTitle(raw: string): string {
  return raw.replace(EMBED_PREFIX_RE, '').replace(EMBED_SUFFIX_RE, '').trim();
}

function isRoadmapTitleCandidate(block: LessonBlock | undefined): boolean {
  if (!block || block.type !== 'prose') return false;
  const t = block.en.trim();
  if (!t || ARROW_RE.test(t)) return false;
  if (t.startsWith('-') || t.startsWith('*') || t.startsWith('[Embedded:') || t.startsWith('![')) return false;
  if (t.length > MAX_ROADMAP_TITLE_LENGTH) return false;
  if (SENTENCE_END_RE.test(t)) return false;
  return true;
}

function groupInlineBlocks(blocks: LessonBlock[]): ParsedBlockItem[] {
  const items: ParsedBlockItem[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const enTrim = b.en.trim();
    const viTrim = (b.vi || '').trim();

    const widgetMatch = WIDGET_MARKER_RE.exec(enTrim);
    if (widgetMatch) {
      const widgetId = widgetMatch[1].trim();
      const titleEn = (widgetMatch[2] || widgetId).trim();
      const viWidgetMatch = WIDGET_MARKER_RE.exec(viTrim);
      const titleVi = (viWidgetMatch?.[2] || titleEn).trim();
      items.push({ kind: 'native-widget', id: b.id, widgetId, titleEn, titleVi, block: b });
      continue;
    }

    const embedMatch = EMBED_LINK_RE.exec(enTrim);
    if (embedMatch) {
      const url = embedMatch[2];
      const ytMatch = YOUTUBE_EMBED_RE.exec(url);
      if (ytMatch) {
        items.push({ kind: 'embed-youtube', id: b.id, youtubeId: ytMatch[1], block: b });
      } else {
        const viMatch = EMBED_LINK_RE.exec(viTrim);
        const titleEn = cleanEmbedTitle(embedMatch[1]);
        const titleVi = cleanEmbedTitle(viMatch ? viMatch[1] : embedMatch[1]);
        const nativeEmbedMatch = NATIVE_EMBED_WIDGET_RE.exec(url);
        if (nativeEmbedMatch) {
          items.push({
            kind: 'native-widget',
            id: b.id,
            widgetId: nativeEmbedMatch[1],
            titleEn,
            titleVi,
            block: b,
          });
        } else {
          items.push({
            kind: 'embed-interactive',
            id: b.id,
            titleEn,
            titleVi,
            url,
            block: b,
          });
        }
      }
      continue;
    }

    if (
      b.type === 'prose' &&
      PRO_TIP_RE.test(enTrim) &&
      i + 1 < blocks.length &&
      blocks[i + 1].type === 'prose'
    ) {
      items.push({ kind: 'pro-tip', id: b.id, titleBlock: b, bodyBlock: blocks[i + 1] });
      i++;
      continue;
    }

    const openMatch = OPEN_CLAUDE_RE.exec(enTrim);
    if (b.type === 'prose' && openMatch) {
      const viOpenMatch = OPEN_CLAUDE_RE.exec(viTrim);
      items.push({
        kind: 'open-in-claude',
        id: b.id,
        labelEn: openMatch[1].trim(),
        labelVi: viOpenMatch ? viOpenMatch[1].trim() : 'Mở trong Claude',
        url: openMatch[2],
        block: b,
      });
      continue;
    }

    if (b.type === 'prose' && PROMPT_BLOCK_RE.test(enTrim)) {
      const cleanedBlock: LessonBlock = {
        ...b,
        en: enTrim.replace(PROMPT_PREFIX_RE, ''),
        vi: viTrim ? viTrim.replace(PROMPT_PREFIX_RE, '') : '',
      };
      items.push({ kind: 'block', block: cleanedBlock, promptBadge: true });
      continue;
    }

    items.push({ kind: 'block', block: b });
  }
  return items;
}

function isBulletBlock(b: LessonBlock): boolean {
  const t = b.en.trim();
  return t.startsWith('- ') || t.startsWith('* ') || ORDERED_BULLET_RE.test(t);
}

function extractRoadmapSection(
  raw: RawSection,
  roadmapIdx: number,
  nextId: () => string
): ParsedLessonSection[] | null {
  const beforeBlocks = raw.blocks.slice(0, roadmapIdx);
  const afterMarker = raw.blocks.slice(roadmapIdx + 1);

  let cursor = 0;
  let subtitleBlock: LessonBlock | undefined;
  while (cursor < afterMarker.length && ARROW_RE.test(afterMarker[cursor].en.trim())) {
    cursor++;
  }

  if (
    cursor + 2 < afterMarker.length &&
    afterMarker[cursor].type === 'prose' &&
    SENTENCE_END_RE.test(afterMarker[cursor].en.trim()) &&
    isRoadmapTitleCandidate(afterMarker[cursor + 1]) &&
    afterMarker[cursor + 2]?.type === 'prose'
  ) {
    subtitleBlock = afterMarker[cursor];
    cursor++;
  }

  const roadmapItems: RoadmapItem[] = [];
  while (cursor < afterMarker.length) {
    if (ARROW_RE.test(afterMarker[cursor].en.trim())) {
      cursor++;
      continue;
    }
    const titleCand = afterMarker[cursor];
    const descCand = afterMarker[cursor + 1];
    if (isRoadmapTitleCandidate(titleCand) && descCand && descCand.type === 'prose') {
      roadmapItems.push({
        index: roadmapItems.length + 1,
        titleBlock: titleCand,
        descBlock: descCand,
      });
      cursor += 2;
    } else {
      break;
    }
  }

  if (roadmapItems.length === 0) return null;

  const out: ParsedLessonSection[] = [];
  if (raw.headingBlock || beforeBlocks.length > 0) {
    const { titleEn, titleVi } = extractSectionTitles(raw.headingBlock);
    out.push({
      id: nextId(),
      kind: raw.kind,
      headingBlock: raw.headingBlock,
      titleEn,
      titleVi,
      items: groupInlineBlocks(beforeBlocks),
    });
  }

  const markerBlock = raw.blocks[roadmapIdx];
  out.push({
    id: nextId(),
    kind: 'roadmap',
    headingBlock: markerBlock,
    titleEn: markerBlock.en.trim(),
    titleVi: (markerBlock.vi || markerBlock.en).trim(),
    subtitleBlock,
    items: [],
    roadmapItems,
  });

  const trailingBlocks = afterMarker.slice(cursor);
  if (trailingBlocks.length > 0) {
    out.push({
      id: nextId(),
      kind: 'lead',
      items: groupInlineBlocks(trailingBlocks),
    });
  }
  return out;
}

export function parseLessonSections(blocks: LessonBlock[]): ParsedLessonContent {
  if (!blocks || blocks.length === 0) {
    return { estimatedTime: null, sections: [], tocItems: [] };
  }

  let estimatedTime: { en: string; vi: string } | null = null;
  const filteredBlocks: LessonBlock[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (!estimatedTime && i < ESTIMATED_TIME_SCAN_LIMIT && b.type === 'prose') {
      const mEn = ESTIMATED_EN_RE.exec(b.en.trim());
      if (mEn) {
        const mVi = ESTIMATED_VI_RE.exec((b.vi || '').trim());
        estimatedTime = {
          en: mEn[1].trim(),
          vi: mVi ? mVi[1].trim() : mEn[1].trim(),
        };
        continue;
      }
    }
    filteredBlocks.push(b);
  }

  const rawSections: RawSection[] = [];
  let current: RawSection | null = null;

  for (const b of filteredBlocks) {
    if (b.type === 'heading' && HEADING_RE.test(b.en.trim())) {
      const hText = stripHeadingHashes(b.en);
      current = { headingBlock: b, kind: classifyHeading(hText), blocks: [] };
      rawSections.push(current);
    } else {
      if (!current) {
        current = { kind: 'lead', blocks: [] };
        rawSections.push(current);
      }
      current.blocks.push(b);
    }
  }

  const finalSections: ParsedLessonSection[] = [];
  let secCounter = 0;
  const nextId = (): string => `lesson-sec-${secCounter++}`;

  for (const raw of rawSections) {
    const roadmapIdx = raw.blocks.findIndex(
      (b) => b.type === 'prose' && ROADMAP_MARKER_RE.test(b.en.trim())
    );
    if (roadmapIdx !== -1) {
      const extracted = extractRoadmapSection(raw, roadmapIdx, nextId);
      if (extracted) {
        finalSections.push(...extracted);
        continue;
      }
    }

    if (raw.kind === 'objectives' && raw.blocks.length > 0) {
      let lastBulletIdx = -1;
      for (let i = 0; i < raw.blocks.length; i++) {
        if (isBulletBlock(raw.blocks[i])) lastBulletIdx = i;
      }
      if (lastBulletIdx !== -1 && lastBulletIdx < raw.blocks.length - 1) {
        const { titleEn, titleVi } = extractSectionTitles(raw.headingBlock);
        finalSections.push({
          id: nextId(),
          kind: 'objectives',
          headingBlock: raw.headingBlock,
          titleEn,
          titleVi,
          items: groupInlineBlocks(raw.blocks.slice(0, lastBulletIdx + 1)),
        });
        finalSections.push({
          id: nextId(),
          kind: 'lead',
          items: groupInlineBlocks(raw.blocks.slice(lastBulletIdx + 1)),
        });
        continue;
      }
    }

    const { titleEn, titleVi } = extractSectionTitles(raw.headingBlock);
    finalSections.push({
      id: nextId(),
      kind: raw.kind,
      headingBlock: raw.headingBlock,
      titleEn,
      titleVi,
      items: groupInlineBlocks(raw.blocks),
    });
  }

  const tocItems = finalSections
    .filter((s) => s.headingBlock && TOC_SECTION_KINDS.has(s.kind))
    .map((s) => ({
      id: s.id,
      titleEn: s.titleEn || '',
      titleVi: s.titleVi || s.titleEn || '',
      kind: s.kind,
    }));

  return { estimatedTime, sections: finalSections, tocItems };
}
