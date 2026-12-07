import type {
  CatalogData,
  CheatSheetIndexEntry,
  CourseFull,
  SearchIndexItem,
  UpdatesIndexItem,
} from '../types/academy';

export const DATA_VERSION = typeof __DATA_VERSION__ !== 'undefined' ? __DATA_VERSION__ : 'dev';
const FETCH_TIMEOUT_MS = 15_000;
const FETCH_RETRY_DELAY_MS = 350;

export const DATA_PATHS = {
  CATALOG: `/data/catalog.json?v=${DATA_VERSION}`,
  SEARCH_INDEX: `/data/search-index.json?v=${DATA_VERSION}`,
  UPDATES_INDEX: `/data/updates-index.json?v=${DATA_VERSION}`,
  CHEATSHEETS_INDEX: `/data/cheatsheets-index.json?v=${DATA_VERSION}`,
  course: (courseId: string): string =>
    `/data/courses/${encodeURIComponent(courseId)}.json?v=${DATA_VERSION}`,
} as const;

let catalogPromise: Promise<CatalogData> | null = null;
let resolvedCatalog: CatalogData | null = null;
let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;
let updatesIndexPromise: Promise<UpdatesIndexItem[]> | null = null;
let cheatSheetsIndexPromise: Promise<CheatSheetIndexEntry[]> | null = null;
const courseCache = new Map<string, Promise<CourseFull>>();
const resolvedCourses = new Map<string, CourseFull>();

async function fetchJsonOnce<T>(url: string, errorMessage: string): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      const err = new Error(`${errorMessage} (${res.status})`) as Error & { status?: number };
      err.status = res.status;
      throw err;
    }
    const contentType = res.headers.get('content-type') || '';
    if (contentType.toLowerCase().includes('text/html')) {
      throw new Error(`${errorMessage} (dữ liệu trả về không hợp lệ)`);
    }
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(`${errorMessage} (hết thời gian chờ)`);
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function isRetryableFetchError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const status = (err as { status?: number }).status;
  if (typeof status === 'number') {
    return status >= 500;
  }
  return err instanceof TypeError || (err instanceof Error && err.message.includes('hết thời gian chờ'));
}

const OFFLINE_NOT_CACHED_MSG =
  'Bạn đang ngoại tuyến và nội dung này chưa được tải về máy. Hãy kết nối mạng hoặc tải gói học offline trong mục Sổ tay → Offline & Sao lưu.';

async function fetchJson<T>(url: string, errorMessage: string): Promise<T> {
  try {
    return await fetchJsonOnce<T>(url, errorMessage);
  } catch (err) {
    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (isOffline && isRetryableFetchError(err)) {
      throw new Error(OFFLINE_NOT_CACHED_MSG);
    }
    if (!isRetryableFetchError(err)) {
      throw err;
    }
    await new Promise((resolve) => window.setTimeout(resolve, FETCH_RETRY_DELAY_MS));
    try {
      return await fetchJsonOnce<T>(url, errorMessage);
    } catch (retryErr) {
      if (typeof navigator !== 'undefined' && navigator.onLine === false && isRetryableFetchError(retryErr)) {
        throw new Error(OFFLINE_NOT_CACHED_MSG);
      }
      throw retryErr;
    }
  }
}

export function getCachedCatalog(): CatalogData | null {
  return resolvedCatalog;
}

export function getCachedCourse(courseId: string): CourseFull | null {
  return courseId ? resolvedCourses.get(courseId) ?? null : null;
}

export function fetchCatalog(): Promise<CatalogData> {
  if (!catalogPromise) {
    catalogPromise = fetchJson<CatalogData>(
      DATA_PATHS.CATALOG,
      'Không tải được catalog.json'
    )
      .then((data) => {
        resolvedCatalog = data;
        return data;
      })
      .catch((err) => {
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
  )
    .then((data) => {
      resolvedCourses.set(courseId, data);
      return data;
    })
    .catch((err) => {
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

export function fetchCheatSheetsIndex(): Promise<CheatSheetIndexEntry[]> {
  if (!cheatSheetsIndexPromise) {
    cheatSheetsIndexPromise = fetchJson<CheatSheetIndexEntry[]>(
      DATA_PATHS.CHEATSHEETS_INDEX,
      'Không tải được cheatsheets-index.json'
    ).catch((err) => {
      cheatSheetsIndexPromise = null;
      throw err;
    });
  }
  return cheatSheetsIndexPromise;
}
