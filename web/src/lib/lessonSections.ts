import type { LessonBlock } from '../types/academy';

export type SectionKind =
  | 'objectives'
  | 'roadmap'
  | 'lead'
  | 'takeaways'
  | 'reflection'
  | 'whats-next'
  | 'standard';

export type ParsedBlockItem =
  | { kind: 'block'; block: LessonBlock; promptBadge?: boolean }
  | { kind: 'embed-youtube'; id: string; youtubeId: string; block: LessonBlock }
  | {
      kind: 'embed-interactive';
      id: string;
      titleEn: string;
      titleVi: string;
      url: string;
      block: LessonBlock;
    }
  | { kind: 'pro-tip'; id: string; titleBlock: LessonBlock; bodyBlock: LessonBlock }
  | {
      kind: 'open-in-claude';
      id: string;
      labelEn: string;
      labelVi: string;
      url: string;
      block: LessonBlock;
    };

export interface RoadmapItem {
  index: number;
  titleBlock: LessonBlock;
  descBlock: LessonBlock;
}

export interface ParsedLessonSection {
  id: string;
  kind: SectionKind;
  headingBlock?: LessonBlock;
  titleEn?: string;
  titleVi?: string;
  subtitleBlock?: LessonBlock;
  items: ParsedBlockItem[];
  roadmapItems?: RoadmapItem[];
}

export interface ParsedLessonContent {
  estimatedTime: { en: string; vi: string } | null;
  sections: ParsedLessonSection[];
  tocItems: { id: string; titleEn: string; titleVi: string; kind: SectionKind }[];
}

const HEADING_RE = /^#{2,4}\s+(.+)$/;
const ESTIMATED_EN_RE = /^\*?Estimated time:\s*([^*]+?)\*?$/i;
const ESTIMATED_VI_RE = /^\*?Thời lượng ước tính:\s*([^*]+?)\*?$/i;
const EMBED_LINK_RE = /^\[(?:Embedded|Nhúng):\s*([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/i;
const YOUTUBE_EMBED_RE = /youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{6,})/i;
const OPEN_CLAUDE_RE = /^\[([^\]]+)\]\((https:\/\/claude\.ai\/new[^)]*)\)$/i;
const PRO_TIP_RE = /^Pro[- ]?tip$/i;
const ARROW_RE = /^[↓→]$/;

function stripHeadingHashes(md: string): string {
  return md.replace(/^#{1,6}\s+/, '').trim();
}

function classifyHeading(headingText: string): SectionKind {
  const clean = headingText.trim();
  if (/^(what you['’]ll learn|in this lesson|learning objectives)/i.test(clean)) {
    return 'objectives';
  }
  if (/^(key takeaways|recap|the bottom line|summary)$/i.test(clean)) {
    return 'takeaways';
  }
  if (
    /^(lesson reflection|exercises?|lesson activity|try it( now)?|put it into practice|before you move on)/i.test(
      clean
    )
  ) {
    return 'reflection';
  }
  if (/^(what['’]s next|next steps)$/i.test(clean)) {
    return 'whats-next';
  }
  return 'standard';
}

function cleanEmbedTitle(raw: string): string {
  return raw
    .replace(/^(?:Embedded|Nhúng):\s*/i, '')
    .replace(/\s*[—–-]\s*(?:interactive exercise|bài tập tương tác)\s*$/i, '')
    .trim();
}

function isRoadmapTitleCandidate(block: LessonBlock | undefined): boolean {
  if (!block || block.type !== 'prose') return false;
  const t = block.en.trim();
  if (!t || ARROW_RE.test(t)) return false;
  if (t.startsWith('-') || t.startsWith('*') || t.startsWith('[Embedded:')) return false;
  if (t.length > 75) return false;
  if (/[.!?]$/.test(t)) return false;
  return true;
}

function groupInlineBlocks(blocks: LessonBlock[]): ParsedBlockItem[] {
  const items: ParsedBlockItem[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const enTrim = b.en.trim();
    const viTrim = (b.vi || '').trim();

    // 1. Embedded links (YouTube iframe or Interactive Exercise)
    const embedMatch = EMBED_LINK_RE.exec(enTrim);
    if (embedMatch) {
      const url = embedMatch[2];
      const ytMatch = YOUTUBE_EMBED_RE.exec(url);
      if (ytMatch) {
        items.push({
          kind: 'embed-youtube',
          id: b.id,
          youtubeId: ytMatch[1],
          block: b,
        });
      } else {
        const viMatch = EMBED_LINK_RE.exec(viTrim);
        items.push({
          kind: 'embed-interactive',
          id: b.id,
          titleEn: cleanEmbedTitle(embedMatch[1]),
          titleVi: cleanEmbedTitle(viMatch ? viMatch[1] : embedMatch[1]),
          url,
          block: b,
        });
      }
      continue;
    }

    // 2. Pro-tip / Pro tip + following prose block
    if (b.type === 'prose' && PRO_TIP_RE.test(enTrim) && i + 1 < blocks.length && blocks[i + 1].type === 'prose') {
      items.push({
        kind: 'pro-tip',
        id: b.id,
        titleBlock: b,
        bodyBlock: blocks[i + 1],
      });
      i++;
      continue;
    }

    // 3. [Open in Claude](https://claude.ai/new...)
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

    // 4. Scraped `Prompt**...**` prefix cleanup
    if (b.type === 'prose' && /^Prompt\*\*/.test(enTrim)) {
      const cleanedBlock: LessonBlock = {
        ...b,
        en: enTrim.replace(/^Prompt(?=\*\*)/, ''),
        vi: viTrim ? viTrim.replace(/^Prompt(?=\*\*)/, '') : '',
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
  return t.startsWith('- ') || t.startsWith('* ') || /^\d+\.\s/.test(t);
}

export function parseLessonSections(blocks: LessonBlock[]): ParsedLessonContent {
  if (!blocks || blocks.length === 0) {
    return { estimatedTime: null, sections: [], tocItems: [] };
  }

  let estimatedTime: { en: string; vi: string } | null = null;
  const filteredBlocks: LessonBlock[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (!estimatedTime && i < 6 && b.type === 'prose') {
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

  // Group into raw sections by ##..#### headings
  interface RawSection {
    headingBlock?: LessonBlock;
    kind: SectionKind;
    blocks: LessonBlock[];
  }

  const rawSections: RawSection[] = [];
  let current: RawSection | null = null;

  for (const b of filteredBlocks) {
    if (b.type === 'heading' && HEADING_RE.test(b.en.trim())) {
      const hText = stripHeadingHashes(b.en);
      current = {
        headingBlock: b,
        kind: classifyHeading(hText),
        blocks: [],
      };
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
  const nextId = () => `lesson-sec-${secCounter++}`;

  for (const raw of rawSections) {
    // Check if this section contains a "Course roadmap" marker
    const roadmapIdx = raw.blocks.findIndex(
      (b) => b.type === 'prose' && /^Course roadmap$/i.test(b.en.trim())
    );

    if (roadmapIdx !== -1) {
      const beforeBlocks = raw.blocks.slice(0, roadmapIdx);
      const afterMarker = raw.blocks.slice(roadmapIdx + 1);

      // Push the section before "Course roadmap" (if it has a heading or content)
      if (raw.headingBlock || beforeBlocks.length > 0) {
        const titleEn = raw.headingBlock ? stripHeadingHashes(raw.headingBlock.en) : undefined;
        const titleVi = raw.headingBlock
          ? stripHeadingHashes(raw.headingBlock.vi || raw.headingBlock.en)
          : undefined;
        finalSections.push({
          id: nextId(),
          kind: raw.kind,
          headingBlock: raw.headingBlock,
          titleEn,
          titleVi,
          items: groupInlineBlocks(beforeBlocks),
        });
      }

      // Parse the roadmap items from afterMarker
      let cursor = 0;
      let subtitleBlock: LessonBlock | undefined;
      while (cursor < afterMarker.length && ARROW_RE.test(afterMarker[cursor].en.trim())) {
        cursor++;
      }

      // Handle optional intro sentence ending in '.' before first (title, desc) pair (e.g. Course 22)
      if (
        cursor + 2 < afterMarker.length &&
        afterMarker[cursor].type === 'prose' &&
        /[.!?]$/.test(afterMarker[cursor].en.trim()) &&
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

      if (roadmapItems.length > 0) {
        const markerBlock = raw.blocks[roadmapIdx];
        finalSections.push({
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
          finalSections.push({
            id: nextId(),
            kind: 'lead',
            items: groupInlineBlocks(trailingBlocks),
          });
        }
        continue;
      }
    }

    // If this is an 'objectives' section without a roadmap, check if there is trailing non-bullet prose after bullets
    if (raw.kind === 'objectives' && raw.blocks.length > 0) {
      let lastBulletIdx = -1;
      for (let i = 0; i < raw.blocks.length; i++) {
        if (isBulletBlock(raw.blocks[i])) {
          lastBulletIdx = i;
        }
      }
      if (lastBulletIdx !== -1 && lastBulletIdx < raw.blocks.length - 1) {
        const objBlocks = raw.blocks.slice(0, lastBulletIdx + 1);
        const leadBlocks = raw.blocks.slice(lastBulletIdx + 1);
        const titleEn = raw.headingBlock ? stripHeadingHashes(raw.headingBlock.en) : undefined;
        const titleVi = raw.headingBlock
          ? stripHeadingHashes(raw.headingBlock.vi || raw.headingBlock.en)
          : undefined;
        finalSections.push({
          id: nextId(),
          kind: 'objectives',
          headingBlock: raw.headingBlock,
          titleEn,
          titleVi,
          items: groupInlineBlocks(objBlocks),
        });
        finalSections.push({
          id: nextId(),
          kind: 'lead',
          items: groupInlineBlocks(leadBlocks),
        });
        continue;
      }
    }

    const titleEn = raw.headingBlock ? stripHeadingHashes(raw.headingBlock.en) : undefined;
    const titleVi = raw.headingBlock
      ? stripHeadingHashes(raw.headingBlock.vi || raw.headingBlock.en)
      : undefined;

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
    .filter(
      (s) =>
        s.headingBlock &&
        (s.kind === 'takeaways' ||
          s.kind === 'standard' ||
          s.kind === 'reflection' ||
          s.kind === 'whats-next')
    )
    .map((s) => ({
      id: s.id,
      titleEn: s.titleEn || '',
      titleVi: s.titleVi || s.titleEn || '',
      kind: s.kind,
    }));

  return { estimatedTime, sections: finalSections, tocItems };
}
