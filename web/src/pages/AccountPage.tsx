import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cloud,
  CloudOff,
  LogOut,
  RefreshCw,
  User as UserIcon,
} from 'lucide-react';
import { AuthFormCard } from '../components/account/AuthFormCard';
import { ChangePasswordCard } from '../components/account/ChangePasswordCard';
import { ROUTES } from '../constants/academy';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAuthSync } from '../lib/AuthSyncProvider';

export const AccountPage: React.FC = () => {
  const { user, isPending, syncStatus, lastSyncedAt, errorMessage, pendingCount, syncNow, signOut } =
    useAuthSync();

  usePageMeta('Tài khoản & Đồng bộ', 'Đăng nhập, đăng ký, đổi mật khẩu và đồng bộ tiến độ học tập.');

  if (isPending) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <div className="h-64 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
      </div>
    );
  }

  if (!user) {
    return <AuthFormCard />;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 space-y-6">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs font-medium uppercase tracking-[0.12em]" style={{ color: 'var(--accent)' }}>
          Tài khoản & Đồng bộ đám mây
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-medium">
          Xin chào, {user.name}
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          {user.email}
        </p>
      </header>

      <section className="card-elevated p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {syncStatus === 'offline' ? <CloudOff className="h-5 w-5" /> : <Cloud className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="font-serif-editorial text-lg font-medium">Trạng thái đồng bộ</h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {syncStatus === 'syncing' && 'Đang đồng bộ dữ liệu...'}
                {syncStatus === 'synced' &&
                  `Đã đồng bộ${lastSyncedAt ? ` lúc ${new Date(lastSyncedAt).toLocaleString('vi-VN')}` : ''}.`}
                {syncStatus === 'offline' && 'Đang ngoại tuyến — thay đổi được lưu cục bộ và tự đẩy lên khi có mạng.'}
                {syncStatus === 'error' && (errorMessage || 'Lỗi đồng bộ, sẽ tự thử lại.')}
                {pendingCount > 0 && ` (${pendingCount} thay đổi đang chờ)`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void syncNow()}
              disabled={syncStatus === 'syncing'}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
              <span>Đồng bộ ngay</span>
            </button>
            <Link
              to={ROUTES.DASHBOARD}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium text-white no-underline"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <UserIcon className="h-3.5 w-3.5" />
              <span>Xem Dashboard Tiến độ</span>
            </Link>
          </div>
        </div>
      </section>

      <ChangePasswordCard />

      <section className="card-elevated p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold">Đăng xuất khỏi thiết bị này</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
            Hệ thống sẽ đồng bộ nốt các thay đổi chưa lưu trước khi đăng xuất.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void signOut(false)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium"
            style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Đăng xuất</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
            title="Xóa dữ liệu học tập lưu tạm trên trình duyệt này (dữ liệu trên Cloud vẫn giữ nguyên)"
          >
            <span>Đăng xuất & Xóa cache máy này</span>
          </button>
        </div>
      </section>
    </div>
  );
};
