import type {
  CatalogData,
  CourseFull,
  SearchIndexItem,
  UpdatesIndexItem,
} from '../types/academy';

let catalogPromise: Promise<CatalogData> | null = null;
let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;
let updatesIndexPromise: Promise<UpdatesIndexItem[]> | null = null;
const courseCache = new Map<string, Promise<CourseFull>>();

export function fetchCatalog(): Promise<CatalogData> {
  if (!catalogPromise) {
    catalogPromise = fetch('/data/catalog.json').then((res) => {
      if (!res.ok) throw new Error(`Không tải được catalog.json (${res.status})`);
      return res.json();
    });
  }
  return catalogPromise;
}

export function fetchCourse(courseId: string): Promise<CourseFull> {
  const cached = courseCache.get(courseId);
  if (cached) return cached;
  const p = fetch(`/data/courses/${encodeURIComponent(courseId)}.json`).then((res) => {
    if (!res.ok) throw new Error(`Không tìm thấy khóa học "${courseId}" (${res.status})`);
    return res.json();
  });
  courseCache.set(courseId, p);
  return p;
}

export function prefetchCourse(courseId: string): void {
  if (!courseCache.has(courseId)) {
    fetchCourse(courseId).catch(() => {
      courseCache.delete(courseId);
    });
  }
}

export function fetchSearchIndex(): Promise<SearchIndexItem[]> {
  if (!searchIndexPromise) {
    searchIndexPromise = fetch('/data/search-index.json').then((res) => {
      if (!res.ok) throw new Error(`Không tải được search-index.json (${res.status})`);
      return res.json();
    });
  }
  return searchIndexPromise;
}

export function fetchUpdatesIndex(): Promise<UpdatesIndexItem[]> {
  if (!updatesIndexPromise) {
    updatesIndexPromise = fetch('/data/updates-index.json').then((res) => {
      if (!res.ok) throw new Error(`Không tải được updates-index.json (${res.status})`);
      return res.json();
    });
  }
  return updatesIndexPromise;
}
