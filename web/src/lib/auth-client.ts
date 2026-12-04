import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  baseURL: typeof window !== 'undefined' ? window.location.origin : '',
});

export function mapAuthError(err: { message?: string; code?: string } | null | undefined): string {
  if (!err) return 'Đã xảy ra lỗi không xác định.';
  const msg = (err.message || err.code || '').toLowerCase();
  if (msg.includes('invalid email or password') || msg.includes('invalid_email_or_password')) {
    return 'Email hoặc mật khẩu không đúng.';
  }
  if (msg.includes('user already exists') || msg.includes('user_already_exists')) {
    return 'Email này đã được đăng ký. Vui lòng đăng nhập.';
  }
  if (msg.includes('password too short') || msg.includes('password_too_short')) {
    return 'Mật khẩu phải có ít nhất 8 ký tự.';
  }
  if (msg.includes('invalid password') || msg.includes('invalid_password')) {
    return 'Mật khẩu hiện tại không đúng.';
  }
  if (msg.includes('too many requests')) {
    return 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút.';
  }
  return err.message || 'Không thể thực hiện yêu cầu.';
}
