import React, { useState } from 'react';
import { CheckCircle2, KeyRound, ShieldCheck } from 'lucide-react';
import { AUTH_RULES } from '../../constants/academy';
import { authClient, mapAuthError } from '../../lib/auth-client';

export const ChangePasswordCard: React.FC = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [revokeOtherSessions, setRevokeOtherSessions] = useState(true);
  const [pwMsg, setPwMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pwSubmitting, setPwSubmitting] = useState(false);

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

  return (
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
            {pwMsg.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <ShieldCheck className="h-4 w-4 shrink-0" />
            )}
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
  );
};
