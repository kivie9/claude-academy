import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  KeyRound,
  LogOut,
  RefreshCw,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { AUTH_RULES, ROUTES } from '../constants/academy';
import { authClient, mapAuthError } from '../lib/auth-client';
import { useAuthSync } from '../lib/AuthSyncProvider';
import { usePageMeta } from '../hooks/usePageMeta';

export const AccountPage: React.FC = () => {
  const { user, isPending, syncStatus, lastSyncedAt, errorMessage, pendingCount, syncNow, signOut } =
    useAuthSync();

  usePageMeta('Tài khoản & Đồng bộ', 'Đăng nhập, đăng ký, đổi mật khẩu và đồng bộ tiến độ học tập.');

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [revokeOtherSessions, setRevokeOtherSessions] = useState(true);
  const [pwMsg, setPwMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pwSubmitting, setPwSubmitting] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!email.trim() || !password) {
      setAuthError('Vui lòng nhập đầy đủ email và mật khẩu.');
      return;
    }
    if (mode === 'signup') {
      if (!name.trim()) {
        setAuthError('Vui lòng nhập tên hiển thị.');
        return;
      }
      if (password.length < AUTH_RULES.MIN_PASSWORD_LENGTH) {
        setAuthError(`Mật khẩu phải có ít nhất ${AUTH_RULES.MIN_PASSWORD_LENGTH} ký tự.`);
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Mật khẩu xác nhận không khớp.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      if (mode === 'signup') {
        const res = await authClient.signUp.email({
          name: name.trim(),
          email: email.trim(),
          password,
        });
        if (res.error) {
          setAuthError(mapAuthError(res.error));
        }
      } else {
        const res = await authClient.signIn.email({
          email: email.trim(),
          password,
        });
        if (res.error) {
          setAuthError(mapAuthError(res.error));
        }
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Không thể kết nối máy chủ.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);
    if (!currentPassword || !newPassword) {
      setPwMsg({ type: 'err', text: 'Vui lòng nhập mật khẩu hiện tại và mật khẩu mới.' });
      return;
    }
    if (newPassword.length < AUTH_RULES.MIN_PASSWORD_LENGTH) {
      setPwMsg({
        type: 'err',
        text: `Mật khẩu mới phải có ít nhất ${AUTH_RULES.MIN_PASSWORD_LENGTH} ký tự.`,
      });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPwMsg({ type: 'err', text: 'Mật khẩu mới xác nhận không khớp.' });
      return;
    }

    setPwSubmitting(true);
    try {
      const res = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions,
      });
      if (res.error) {
        setPwMsg({ type: 'err', text: mapAuthError(res.error) });
      } else {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
        setPwMsg({ type: 'ok', text: 'Đã đổi mật khẩu thành công.' });
      }
    } catch (err) {
      setPwMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Lỗi kết nối khi đổi mật khẩu.',
      });
    } finally {
      setPwSubmitting(false);
    }
  };

  if (isPending) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <div className="h-64 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-10 sm:py-14">
        <div className="card-elevated p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em]" style={{ color: 'var(--accent)' }}>
            Đồng bộ tiến độ đa thiết bị
          </p>
          <h1 className="font-serif-editorial mt-1.5 text-2xl font-medium sm:text-3xl">
            {mode === 'signin' ? 'Đăng nhập tài khoản' : 'Tạo tài khoản mới'}
          </h1>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Tiến độ đã học trên trình duyệt này sẽ được tự động gộp lên tài khoản ngay sau khi bạn đăng nhập.
          </p>

          <div
            className="mt-5 grid grid-cols-2 rounded-lg border p-1"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
          >
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setAuthError('');
              }}
              className="rounded-md py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: mode === 'signin' ? 'var(--surface)' : 'transparent',
                color: mode === 'signin' ? 'var(--ink)' : 'var(--ink-secondary)',
              }}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setAuthError('');
              }}
              className="rounded-md py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: mode === 'signup' ? 'var(--surface)' : 'transparent',
                color: mode === 'signup' ? 'var(--ink)' : 'var(--ink-secondary)',
              }}
            >
              Đăng ký
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-medium mb-1">
                  Tên hiển thị
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Minh Anh"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium mb-1">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@example.com"
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-medium mb-1">
                Mật khẩu (tối thiểu {AUTH_RULES.MIN_PASSWORD_LENGTH} ký tự)
              </label>
              <input
                id="auth-password"
                type="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-confirm" className="block text-xs font-medium mb-1">
                  Xác nhận mật khẩu
                </label>
                <input
                  id="auth-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
                />
              </div>
            )}

            {authError && (
              <div
                className="rounded-lg border px-3 py-2 text-xs font-medium"
                style={{
                  borderColor: 'var(--callout-border)',
                  backgroundColor: 'var(--callout-bg)',
                  color: 'var(--callout-ink)',
                }}
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {authSubmitting
                ? 'Đang xử lý...'
                : mode === 'signin'
                  ? 'Đăng nhập & Đồng bộ'
                  : 'Tạo tài khoản'}
            </button>
          </form>
        </div>
      </div>
    );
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

      {/* Cloud Sync Status Card */}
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
              <h2 className="font-serif-editorial text-lg font-medium">Trạng thái đồng bộ Cloudflare D1</h2>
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

      {/* Change Password Card */}
      <section className="card-elevated p-6">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4" style={{ color: 'var(--accent)' }} />
          <h2 className="font-serif-editorial text-xl font-medium">Đổi mật khẩu</h2>
        </div>

        <form onSubmit={handleChangePassword} className="mt-4 space-y-4 max-w-md">
          <div>
            <label htmlFor="pw-current" className="block text-xs font-medium mb-1">
              Mật khẩu hiện tại
            </label>
            <input
              id="pw-current"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
            />
          </div>

          <div>
            <label htmlFor="pw-new" className="block text-xs font-medium mb-1">
              Mật khẩu mới (tối thiểu {AUTH_RULES.MIN_PASSWORD_LENGTH} ký tự)
            </label>
            <input
              id="pw-new"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
            />
          </div>

          <div>
            <label htmlFor="pw-confirm" className="block text-xs font-medium mb-1">
              Xác nhận mật khẩu mới
            </label>
            <input
              id="pw-confirm"
              type="password"
              autoComplete="new-password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
            />
          </div>

          <label className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-secondary)' }}>
            <input
              type="checkbox"
              checked={revokeOtherSessions}
              onChange={(e) => setRevokeOtherSessions(e.target.checked)}
            />
            <span>Đăng xuất tất cả các thiết bị khác</span>
          </label>

          {pwMsg && (
            <div
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium"
              style={{
                backgroundColor: pwMsg.type === 'ok' ? 'var(--success-soft)' : 'var(--callout-bg)',
                color: pwMsg.type === 'ok' ? 'var(--success)' : 'var(--callout-ink)',
              }}
            >
              {pwMsg.type === 'ok' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <ShieldCheck className="h-4 w-4 shrink-0" />}
              <span>{pwMsg.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={pwSubmitting}
            className="min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {pwSubmitting ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
          </button>
        </form>
      </section>

      {/* Sign Out Card */}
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
