import { useSyncExternalStore } from 'react';
import { SYNC_CONFIG } from '../constants/academy';
import type { LessonUserState, StudyDailyLog, SyncStatus } from '../types/academy';
import {
  clearLocalUserStudyData,
  getAllDailyLogs,
  getAllLessonStates,
  getCourseTitlesVi,
  getPreferences,
  mergeStudyData,
  registerMutationListener,
  type StoreMutation,
} from './storage';
import {
  buildDirtyPayload,
  readSyncMeta,
  type SyncApiResponse,
  type SyncProfilePayload,
  type SyncSnapshot,
  writeSyncMeta,
} from './syncHelpers';

class CloudSyncEngine {
  private userId: string | null = null;
  private status: SyncStatus = 'guest';
  private lastSyncedAt: string | null = null;
  private errorMessage = '';
  private dirtyLessons = new Set<string>();
  private dirtyLogs = new Set<string>();
  private dirtyPrefs = false;
  private pushTimer: number | null = null;
  private isSyncing = false;
  private lastPullAt = 0;
  private listeners = new Set<() => void>();
  private snapshot: SyncSnapshot = {
    status: 'guest',
    lastSyncedAt: null,
    errorMessage: '',
    pendingCount: 0,
  };
  private unsubMutation: (() => void) | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.unsubMutation = registerMutationListener((m) => this.handleMutation(m));
    }
  }

  private emit(): void {
    const pendingCount =
      this.dirtyLessons.size + this.dirtyLogs.size + (this.dirtyPrefs ? 1 : 0);
    this.snapshot = {
      status: this.status,
      lastSyncedAt: this.lastSyncedAt,
      errorMessage: this.errorMessage,
      pendingCount,
    };
    for (const l of this.listeners) l();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): SyncSnapshot => this.snapshot;

  private handleMutation(m: StoreMutation): void {
    if (m.type === 'lesson') this.dirtyLessons.add(m.key);
    else if (m.type === 'dailyLog') this.dirtyLogs.add(m.date);
    else if (m.type === 'prefs' || m.type === 'courseTitles') this.dirtyPrefs = true;
    else if (m.type === 'all') {
      this.dirtyPrefs = true;
      for (const k of Object.keys(getAllLessonStates())) this.dirtyLessons.add(k);
      for (const d of Object.keys(getAllDailyLogs())) this.dirtyLogs.add(d);
    }

    if (!this.userId) {
      this.emit();
      return;
    }

    this.emit();
    this.schedulePush();
  }

  private schedulePush(): void {
    if (this.pushTimer !== null) {
      window.clearTimeout(this.pushTimer);
    }
    this.pushTimer = window.setTimeout(() => {
      this.pushTimer = null;
      void this.pushDirty();
    }, SYNC_CONFIG.PUSH_DEBOUNCE_MS);
  }

  async onAuthenticated(userId: string): Promise<void> {
    if (this.userId === userId) return;
    this.userId = userId;
    const prevMeta = readSyncMeta();

    // Prevent data leakage if another user logs in on the same browser
    if (prevMeta && prevMeta.userId && prevMeta.userId !== userId) {
      clearLocalUserStudyData();
      this.dirtyLessons.clear();
      this.dirtyLogs.clear();
      this.dirtyPrefs = false;
      this.lastSyncedAt = null;
    } else {
      this.lastSyncedAt = prevMeta?.lastSyncedAt || null;
    }

    writeSyncMeta({ userId, lastSyncedAt: this.lastSyncedAt });
    await this.performFullMergeSync();
  }

  onOfflineWithoutSession(): void {
    const prevMeta = readSyncMeta();
    if (prevMeta?.userId) {
      this.status = 'offline';
      this.lastSyncedAt = prevMeta.lastSyncedAt || this.lastSyncedAt;
      this.emit();
    }
  }

  onSignedOut(clearLocal = false): void {
    if (this.pushTimer !== null) {
      window.clearTimeout(this.pushTimer);
      this.pushTimer = null;
    }
    this.userId = null;
    this.status = 'guest';
    this.lastSyncedAt = null;
    this.errorMessage = '';
    this.dirtyLessons.clear();
    this.dirtyLogs.clear();
    this.dirtyPrefs = false;
    writeSyncMeta(null);
    if (clearLocal) {
      clearLocalUserStudyData();
    }
    this.emit();
  }

  private applyServerPayload(
    data: {
      profile?: SyncProfilePayload | null;
      lessons?: Record<string, LessonUserState>;
      dailyLogs?: Record<string, StudyDailyLog>;
    },
    serverTime: string
  ): void {
    const prefs = data.profile?.preferences
      ? {
          ...data.profile.preferences,
          updatedAt: data.profile.updatedAt || data.profile.preferences.updatedAt,
        }
      : undefined;

    mergeStudyData(
      {
        preferences: prefs,
        courseTitlesVi: data.profile?.courseTitlesVi,
        lessons: data.lessons,
        dailyLogs: data.dailyLogs,
      },
      { silent: true }
    );

    this.lastSyncedAt = serverTime;
    if (this.userId) {
      writeSyncMeta({ userId: this.userId, lastSyncedAt: serverTime });
    }
  }

  async performFullMergeSync(): Promise<void> {
    if (!this.userId) return;
    if (!navigator.onLine) {
      this.status = 'offline';
      this.emit();
      return;
    }

    this.isSyncing = true;
    this.status = 'syncing';
    this.errorMessage = '';
    this.emit();

    try {
      const prefs = getPreferences();
      const body = {
        fullPull: true,
        profile: {
          preferences: prefs,
          courseTitlesVi: getCourseTitlesVi(),
          updatedAt: prefs.updatedAt || new Date().toISOString(),
        },
        lessons: getAllLessonStates(),
        dailyLogs: getAllDailyLogs(),
      };

      const res = await fetch(SYNC_CONFIG.ENDPOINT, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        if (res.status === 401) {
          this.onSignedOut(false);
          return;
        }
        throw new Error(`Sync failed (${res.status})`);
      }

      const data = (await res.json()) as SyncApiResponse;
      if (data.pull) {
        this.applyServerPayload(data.pull, data.serverTime);
      } else {
        this.lastSyncedAt = data.serverTime;
        writeSyncMeta({ userId: this.userId, lastSyncedAt: data.serverTime });
      }
      this.dirtyLessons.clear();
      this.dirtyLogs.clear();
      this.dirtyPrefs = false;
      this.lastPullAt = Date.now();
      this.status = 'synced';
    } catch (err) {
      this.status = navigator.onLine ? 'error' : 'offline';
      this.errorMessage = err instanceof Error ? err.message : 'Lỗi đồng bộ';
    } finally {
      this.isSyncing = false;
      this.emit();
    }
  }

  async pushDirty(): Promise<void> {
    if (!this.userId || this.isSyncing) return;
    const hasDirty =
      this.dirtyPrefs || this.dirtyLessons.size > 0 || this.dirtyLogs.size > 0;
    if (!hasDirty) return;

    if (!navigator.onLine) {
      this.status = 'offline';
      this.emit();
      return;
    }

    this.isSyncing = true;
    this.status = 'syncing';
    this.errorMessage = '';
    this.emit();

    const sentLessons = Array.from(this.dirtyLessons);
    const sentLogs = Array.from(this.dirtyLogs);
    const sentPrefs = this.dirtyPrefs;

    try {
      const payload = buildDirtyPayload(
        sentLessons,
        sentLogs,
        sentPrefs,
        this.lastSyncedAt || undefined
      );

      const res = await fetch(SYNC_CONFIG.ENDPOINT, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        if (res.status === 401) {
          this.onSignedOut(false);
          return;
        }
        throw new Error(`Sync failed (${res.status})`);
      }

      const data = (await res.json()) as SyncApiResponse;
      for (const k of sentLessons) this.dirtyLessons.delete(k);
      for (const d of sentLogs) this.dirtyLogs.delete(d);
      if (sentPrefs) this.dirtyPrefs = false;

      if (data.pull) {
        this.applyServerPayload(data.pull, data.serverTime);
      } else {
        this.lastSyncedAt = data.serverTime;
        writeSyncMeta({ userId: this.userId, lastSyncedAt: data.serverTime });
      }
      this.status = 'synced';
    } catch (err) {
      this.status = navigator.onLine ? 'error' : 'offline';
      this.errorMessage = err instanceof Error ? err.message : 'Lỗi đồng bộ';
    } finally {
      this.isSyncing = false;
      this.emit();
      if (this.dirtyPrefs || this.dirtyLessons.size > 0 || this.dirtyLogs.size > 0) {
        this.schedulePush();
      }
    }
  }

  async pullDelta(force = false): Promise<void> {
    if (!this.userId || this.isSyncing) return;
    if (!force && Date.now() - this.lastPullAt < SYNC_CONFIG.MIN_PULL_INTERVAL_MS) return;
    if (!navigator.onLine) {
      this.status = 'offline';
      this.emit();
      return;
    }

    this.lastPullAt = Date.now();
    this.isSyncing = true;
    this.status = 'syncing';
    this.emit();

    try {
      const qs = this.lastSyncedAt ? `?since=${encodeURIComponent(this.lastSyncedAt)}` : '';
      const res = await fetch(`${SYNC_CONFIG.ENDPOINT}${qs}`, {
        method: 'GET',
        credentials: 'include',
      });
      if (!res.ok) {
        if (res.status === 401) {
          this.onSignedOut(false);
          return;
        }
        throw new Error(`Pull failed (${res.status})`);
      }
      const data = (await res.json()) as SyncApiResponse;
      this.applyServerPayload(data, data.serverTime);
      this.status = 'synced';
    } catch (err) {
      this.status = navigator.onLine ? 'error' : 'offline';
      this.errorMessage = err instanceof Error ? err.message : 'Lỗi đồng bộ';
    } finally {
      this.isSyncing = false;
      this.emit();
    }
  }

  async syncNow(): Promise<void> {
    if (!this.userId) return;
    if (this.dirtyPrefs || this.dirtyLessons.size > 0 || this.dirtyLogs.size > 0) {
      await this.pushDirty();
    } else {
      await this.pullDelta(true);
    }
  }

  flushOnPageHide(): void {
    if (!this.userId) return;
    const hasDirty =
      this.dirtyPrefs || this.dirtyLessons.size > 0 || this.dirtyLogs.size > 0;
    if (!hasDirty) return;

    const payload = buildDirtyPayload(this.dirtyLessons, this.dirtyLogs, this.dirtyPrefs);
    try {
      void fetch(SYNC_CONFIG.ENDPOINT, {
        method: 'POST',
        credentials: 'include',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // ignore keepalive failure
    }
  }

  destroy(): void {
    this.unsubMutation?.();
  }
}

export const syncEngine = new CloudSyncEngine();

export function useSyncState(): SyncSnapshot {
  return useSyncExternalStore(syncEngine.subscribe, syncEngine.getSnapshot);
}
