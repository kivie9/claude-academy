import React, { useState } from 'react';
import { AUTH_RULES } from '../../constants/academy';
import { authClient, mapAuthError } from '../../lib/auth-client';

export const AuthFormCard: React.FC = () => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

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
};
