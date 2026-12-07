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
  | {
      kind: 'native-widget';
      id: string;
      widgetId: string;
      titleEn: string;
      titleVi: string;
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
