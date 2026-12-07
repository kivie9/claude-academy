import { SEARCH_CONFIG } from '../constants/academy';
import type { CheatSheetItem, SearchIndexItem } from '../types/academy';
import { fetchCheatSheetsIndex, fetchSearchIndex } from './data';

export interface IndexedSearchItem {
  item: SearchIndexItem;
  titleLow: string;
  titleViLow: string;
  courseLow: string;
  headLow: string;
  keywordsLow: string;
  haystack: string;
}

export interface CheatSheetTermHit {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  courseTitleVi: string;
  isPartner: boolean;
  groupTitleVi: string;
  item: CheatSheetItem;
  termLow: string;
  termViLow: string;
  summaryLow: string;
  haystack: string;
}

export type UnifiedResult =
  | { kind: 'cheatsheet'; hit: CheatSheetTermHit }
  | { kind: 'lesson'; item: SearchIndexItem };

export interface IndexedSearchBundle {
  items: SearchIndexItem[];
  indexedItems: IndexedSearchItem[];
  termHits: CheatSheetTermHit[];
}

let cachedBundlePromise: Promise<IndexedSearchBundle> | null = null;

function buildIndexedItems(items: SearchIndexItem[]): IndexedSearchItem[] {
  return items.map((it) => {
    const titleLow = it.lessonTitle.toLowerCase();
    const titleViLow = (it.lessonTitleVi || '').toLowerCase();
    const courseLow = it.courseTitle.toLowerCase();
    const secLow = it.sectionTitle.toLowerCase();
    const headLow = it.headings.join(' ').toLowerCase();
    const excerptLow = it.excerpt.toLowerCase();
    const keywordsLow = (it.keywords || []).join(' ').toLowerCase();
    return {
      item: it,
      titleLow,
      titleViLow,
      courseLow,
      headLow,
      keywordsLow,
      haystack: `${it.courseCode} ${courseLow} ${secLow} ${titleLow} ${titleViLow} ${headLow} ${keywordsLow} ${excerptLow}`,
    };
  });
}

export function loadIndexedSearchData(): Promise<IndexedSearchBundle> {
  if (!cachedBundlePromise) {
    cachedBundlePromise = Promise.all([
      fetchSearchIndex(),
      fetchCheatSheetsIndex().catch(() => []),
    ])
      .then(([searchData, cheatSheetsData]) => {
        const termHits: CheatSheetTermHit[] = [];
        for (const cs of cheatSheetsData) {
          for (const grp of cs.cheatSheet.groups) {
            for (const it of grp.items) {
              const termLow = it.term.toLowerCase();
              const termViLow = (it.termVi || '').toLowerCase();
              const summaryLow = it.summaryVi.toLowerCase();
              termHits.push({
                courseId: cs.courseId,
                courseCode: cs.code,
                courseTitle: cs.title,
                courseTitleVi: cs.titleVi,
                isPartner: cs.isPartner,
                groupTitleVi: grp.titleVi,
                item: it,
                termLow,
                termViLow,
                summaryLow,
                haystack: `${cs.code} ${cs.title} ${cs.titleVi} ${grp.titleVi} ${termLow} ${termViLow} ${summaryLow}`.toLowerCase(),
              });
            }
          }
        }
        return {
          items: searchData,
          indexedItems: buildIndexedItems(searchData),
          termHits,
        };
      })
      .catch((err) => {
        cachedBundlePromise = null;
        throw err;
      });
  }
  return cachedBundlePromise;
}

export function searchCheatSheetTerms(
  termHits: CheatSheetTermHit[],
  rawQuery: string
): CheatSheetTermHit[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: { hit: CheatSheetTermHit; score: number }[] = [];

  for (const entry of termHits) {
    if (!terms.every((t) => entry.haystack.includes(t))) continue;
    let score = 1;
    if (entry.termLow === q || entry.termViLow === q) score += 20;
    else if (entry.termLow.startsWith(q) || entry.termViLow.startsWith(q)) score += 12;
    else if (entry.termLow.includes(q) || entry.termViLow.includes(q)) score += 8;
    if (entry.summaryLow.includes(q)) score += 3;
    scored.push({ hit: entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 6).map((s) => s.hit);
}

export function searchLessons(
  items: SearchIndexItem[],
  indexedItems: IndexedSearchItem[],
  rawQuery: string
): SearchIndexItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return items.slice(0, SEARCH_CONFIG.DEFAULT_LIMIT);

  const terms = q.split(/\s+/).filter(Boolean);
  const { WEIGHTS } = SEARCH_CONFIG;
  const scored: { item: SearchIndexItem; score: number }[] = [];

  for (const entry of indexedItems) {
    if (!terms.every((t) => entry.haystack.includes(t))) continue;

    let score = WEIGHTS.BASE;
    if (entry.titleLow.includes(q) || entry.titleViLow.includes(q)) {
      score += WEIGHTS.EXACT_TITLE;
    }
    if (terms.every((t) => entry.titleLow.includes(t))) {
      score += WEIGHTS.ALL_TITLE_TERMS;
    }
    if (entry.courseLow.includes(q)) {
      score += WEIGHTS.COURSE_MATCH;
    }
    if (entry.headLow.includes(q)) {
      score += WEIGHTS.HEADING_MATCH;
    }
    if (
      entry.keywordsLow &&
      (entry.keywordsLow.includes(q) || terms.every((t) => entry.keywordsLow.includes(t)))
    ) {
      score += WEIGHTS.KEYWORD_MATCH;
    }
    scored.push({ item: entry.item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, SEARCH_CONFIG.MAX_RESULTS).map((s) => s.item);
}
