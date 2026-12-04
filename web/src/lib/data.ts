import type {
  CatalogData,
  CourseFull,
  SearchIndexItem,
  UpdatesIndexItem,
} from '../types/academy';

const DATA_VERSION = typeof __DATA_VERSION__ !== 'undefined' ? __DATA_VERSION__ : 'dev';

const DATA_PATHS = {
  CATALOG: `/data/catalog.json?v=${DATA_VERSION}`,
  SEARCH_INDEX: `/data/search-index.json?v=${DATA_VERSION}`,
  UPDATES_INDEX: `/data/updates-index.json?v=${DATA_VERSION}`,
  course: (courseId: string): string =>
    `/data/courses/${encodeURIComponent(courseId)}.json?v=${DATA_VERSION}`,
} as const;

let catalogPromise: Promise<CatalogData> | null = null;
let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;
let updatesIndexPromise: Promise<UpdatesIndexItem[]> | null = null;
const courseCache = new Map<string, Promise<CourseFull>>();

async function fetchJson<T>(url: string, errorMessage: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${errorMessage} (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export function fetchCatalog(): Promise<CatalogData> {
  if (!catalogPromise) {
    catalogPromise = fetchJson<CatalogData>(
      DATA_PATHS.CATALOG,
      'Không tải được catalog.json'
    ).catch((err) => {
      catalogPromise = null;
      throw err;
    });
  }
  return catalogPromise;
}

export function fetchCourse(courseId: string): Promise<CourseFull> {
  const cached = courseCache.get(courseId);
  if (cached) return cached;

  const p = fetchJson<CourseFull>(
    DATA_PATHS.course(courseId),
    `Không tìm thấy khóa học "${courseId}"`
  ).catch((err) => {
    courseCache.delete(courseId);
    throw err;
  });
  courseCache.set(courseId, p);
  return p;
}

export function prefetchCourse(courseId: string): void {
  if (!courseCache.has(courseId)) {
    fetchCourse(courseId).catch(() => {
      // fetchCourse already evicts the failed entry from courseCache
    });
  }
}

export function fetchSearchIndex(): Promise<SearchIndexItem[]> {
  if (!searchIndexPromise) {
    searchIndexPromise = fetchJson<SearchIndexItem[]>(
      DATA_PATHS.SEARCH_INDEX,
      'Không tải được search-index.json'
    ).catch((err) => {
      searchIndexPromise = null;
      throw err;
    });
  }
  return searchIndexPromise;
}

export function fetchUpdatesIndex(): Promise<UpdatesIndexItem[]> {
  if (!updatesIndexPromise) {
    updatesIndexPromise = fetchJson<UpdatesIndexItem[]>(
      DATA_PATHS.UPDATES_INDEX,
      'Không tải được updates-index.json'
    ).catch((err) => {
      updatesIndexPromise = null;
      throw err;
    });
  }
  return updatesIndexPromise;
}
