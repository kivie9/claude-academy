import React, { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { authClient } from './auth-client';
import { syncEngine, useSyncState } from './sync';
import type { SyncStatus } from '../types/academy';

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthSyncContextValue {
  user: AuthUser | null;
  isPending: boolean;
  syncStatus: SyncStatus;
  lastSyncedAt: string | null;
  errorMessage: string;
  pendingCount: number;
  syncNow: () => Promise<void>;
  signOut: (clearLocal?: boolean) => Promise<void>;
}

const AuthSyncContext = createContext<AuthSyncContextValue>({
  user: null,
  isPending: true,
  syncStatus: 'guest',
  lastSyncedAt: null,
  errorMessage: '',
  pendingCount: 0,
  syncNow: async () => {},
  signOut: async () => {},
});

export const AuthSyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: session, isPending, refetch } = authClient.useSession();
  const syncState = useSyncState();

  const sessionUserId = session?.user?.id;
  const sessionUserName = session?.user?.name;
  const sessionUserEmail = session?.user?.email;

  const user = useMemo<AuthUser | null>(
    () =>
      sessionUserId && sessionUserName && sessionUserEmail
        ? { id: sessionUserId, name: sessionUserName, email: sessionUserEmail }
        : null,
    [sessionUserId, sessionUserName, sessionUserEmail]
  );

  useEffect(() => {
    if (isPending) return;
    if (user?.id) {
      void syncEngine.onAuthenticated(user.id);
    } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
      syncEngine.onOfflineWithoutSession();
    } else {
      syncEngine.onSignedOut(false);
    }
  }, [isPending, user?.id]);

  useEffect(() => {
    const onFocusOrVisible = (): void => {
      if (document.visibilityState === 'visible') {
        void syncEngine.pullDelta(false);
      }
    };
    const onOnline = (): void => {
      if (!user?.id) {
        void refetch();
      } else {
        void syncEngine.syncNow();
      }
    };
    const onPageHide = (): void => {
      syncEngine.flushOnPageHide();
    };

    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);
    window.addEventListener('online', onOnline);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [user?.id, refetch]);

  const handleSyncNow = useCallback(() => syncEngine.syncNow(), []);

  const handleSignOut = useCallback(async (clearLocal = false): Promise<void> => {
    try {
      await syncEngine.syncNow();
    } catch {
      // Ignore sync errors so sign-out still proceeds
    }
    try {
      await authClient.signOut();
    } finally {
      syncEngine.onSignedOut(clearLocal);
    }
  }, []);

  const contextValue = useMemo<AuthSyncContextValue>(
    () => ({
      user,
      isPending,
      syncStatus: syncState.status,
      lastSyncedAt: syncState.lastSyncedAt,
      errorMessage: syncState.errorMessage,
      pendingCount: syncState.pendingCount,
      syncNow: handleSyncNow,
      signOut: handleSignOut,
    }),
    [
      user,
      isPending,
      syncState.status,
      syncState.lastSyncedAt,
      syncState.errorMessage,
      syncState.pendingCount,
      handleSyncNow,
      handleSignOut,
    ]
  );

  return <AuthSyncContext.Provider value={contextValue}>{children}</AuthSyncContext.Provider>;
};

export function useAuthSync(): AuthSyncContextValue {
  return useContext(AuthSyncContext);
}
