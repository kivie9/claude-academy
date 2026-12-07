import type { CatalogData } from '../types/academy';
import { DATA_PATHS, DATA_VERSION } from './data';

export const OFFLINE_DATA_CACHE_NAME = 'ca-course-data';
export const OFFLINE_IMAGE_CACHE_NAME = 'ca-external-images';
export const OFFLINE_CACHE_EVENT = 'ca-offline-cache-changed';

export interface OfflineCacheStats {
  supported: boolean;
  cachedCoreFiles: number;
  totalCoreFiles: number;
  cachedCourses: number;
  totalCourses: number;
  cachedCourseIds: Set<string>;
  isFullyCached: boolean;
}

export interface OfflineDownloadProgress {
  completed: number;
  total: number;
  downloaded: number;
  skipped: number;
  failed: number;
}

const CORE_DATA_URLS = [
  DATA_PATHS.CATALOG,
  DATA_PATHS.SEARCH_INDEX,
  DATA_PATHS.UPDATES_INDEX,
  DATA_PATHS.CHEATSHEETS_INDEX,
] as const;

export function isCacheStorageSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

function notifyOfflineCacheChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OFFLINE_CACHE_EVENT));
  }
}

function normalizeUrlKey(rawUrl: string): string {
  try {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://localhost';
    const parsed = new URL(rawUrl, origin);
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return rawUrl;
  }
}

async function fetchAndCacheUrl(cache: Cache, url: string, signal?: AbortSignal): Promise<void> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.toLowerCase().includes('text/html')) {
    throw new Error(`Invalid HTML response for ${url}`);
  }
  await cache.put(url, res.clone());
}

export async function getOfflineCacheStats(
  catalog: CatalogData | null
): Promise<OfflineCacheStats> {
  const totalCourses = catalog?.courses.length ?? 0;
  const totalCoreFiles = CORE_DATA_URLS.length;

  if (!isCacheStorageSupported()) {
    return {
      supported: false,
      cachedCoreFiles: 0,
      totalCoreFiles,
      cachedCourses: 0,
      totalCourses,
      cachedCourseIds: new Set<string>(),
      isFullyCached: false,
    };
  }

  try {
    const cache = await caches.open(OFFLINE_DATA_CACHE_NAME);
    const keys = await cache.keys();
    const cachedKeys = new Set(keys.map((req) => normalizeUrlKey(req.url)));

    let cachedCoreFiles = 0;
    for (const coreUrl of CORE_DATA_URLS) {
      if (cachedKeys.has(normalizeUrlKey(coreUrl))) {
        cachedCoreFiles++;
      }
    }

    const cachedCourseIds = new Set<string>();
    if (catalog) {
      for (const course of catalog.courses) {
        if (cachedKeys.has(normalizeUrlKey(DATA_PATHS.course(course.id)))) {
          cachedCourseIds.add(course.id);
        }
      }
    }

    const cachedCourses = cachedCourseIds.size;
    const isFullyCached =
      totalCourses > 0 && cachedCoreFiles === totalCoreFiles && cachedCourses === totalCourses;

    return {
      supported: true,
      cachedCoreFiles,
      totalCoreFiles,
      cachedCourses,
      totalCourses,
      cachedCourseIds,
      isFullyCached,
    };
  } catch {
    return {
      supported: false,
      cachedCoreFiles: 0,
      totalCoreFiles,
      cachedCourses: 0,
      totalCourses,
      cachedCourseIds: new Set<string>(),
      isFullyCached: false,
    };
  }
}

export async function isCourseCachedOffline(courseId: string): Promise<boolean> {
  if (!courseId || !isCacheStorageSupported()) return false;
  try {
    const cache = await caches.open(OFFLINE_DATA_CACHE_NAME);
    const match = await cache.match(DATA_PATHS.course(courseId));
    return Boolean(match);
  } catch {
    return false;
  }
}

export async function downloadCourseForOffline(courseId: string): Promise<void> {
  if (!isCacheStorageSupported()) {
    throw new Error('Trình duyệt không hỗ trợ Cache Storage.');
  }
  const cache = await caches.open(OFFLINE_DATA_CACHE_NAME);
  const targets = [DATA_PATHS.CATALOG, DATA_PATHS.course(courseId)];
  for (const url of targets) {
    const existing = await cache.match(url);
    if (!existing) {
      await fetchAndCacheUrl(cache, url);
    }
  }
  notifyOfflineCacheChanged();
}

export async function downloadAllForOffline(
  catalog: CatalogData,
  onProgress: (progress: OfflineDownloadProgress) => void,
  signal?: AbortSignal
): Promise<{ downloaded: number; skipped: number; failed: number; aborted: boolean }> {
  if (!isCacheStorageSupported()) {
    throw new Error('Trình duyệt không hỗ trợ Cache Storage.');
  }

  const cache = await caches.open(OFFLINE_DATA_CACHE_NAME);

  // Clean stale /data/ entries from older data versions
  const expectedQuery = `?v=${DATA_VERSION}`;
  const existingRequests = await cache.keys();
  await Promise.all(
    existingRequests.map((req) => {
      const normalized = normalizeUrlKey(req.url);
      if (normalized.startsWith('/data/') && !normalized.endsWith(expectedQuery)) {
        return cache.delete(req);
      }
      return Promise.resolve(false);
    })
  );

  const allUrls = [
    ...CORE_DATA_URLS,
    ...catalog.courses.map((course) => DATA_PATHS.course(course.id)),
  ];
  const total = allUrls.length;

  const currentKeys = new Set((await cache.keys()).map((req) => normalizeUrlKey(req.url)));
  const missingUrls: string[] = [];
  let skipped = 0;

  for (const url of allUrls) {
    if (currentKeys.has(normalizeUrlKey(url))) {
      skipped++;
    } else {
      missingUrls.push(url);
    }
  }

  let downloaded = 0;
  let failed = 0;
  let completed = skipped;
  let aborted = false;

  onProgress({ completed, total, downloaded, skipped, failed });

  if (missingUrls.length > 0) {
    const concurrency = 6;
    let nextIndex = 0;

    const worker = async (): Promise<void> => {
      while (nextIndex < missingUrls.length) {
        if (signal?.aborted) {
          aborted = true;
          return;
        }
        const url = missingUrls[nextIndex++];
        try {
          await fetchAndCacheUrl(cache, url, signal);
          downloaded++;
        } catch (err) {
          if (signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
            aborted = true;
            return;
          }
          failed++;
        } finally {
          if (!aborted) {
            completed++;
            onProgress({ completed, total, downloaded, skipped, failed });
          }
        }
      }
    };

    await Promise.all(Array.from({ length: Math.min(concurrency, missingUrls.length) }, () => worker()));
  }

  if (failed === 0 && !aborted && typeof navigator !== 'undefined' && navigator.storage?.persist) {
    try {
      await navigator.storage.persist();
    } catch {
      // Ignore storage persistence errors
    }
  }

  notifyOfflineCacheChanged();
  return { downloaded, skipped, failed, aborted };
}

export async function clearOfflineCourseCache(): Promise<void> {
  if (!isCacheStorageSupported()) return;
  await Promise.all([
    caches.delete(OFFLINE_DATA_CACHE_NAME),
    caches.delete(OFFLINE_IMAGE_CACHE_NAME),
  ]);
  notifyOfflineCacheChanged();
}
