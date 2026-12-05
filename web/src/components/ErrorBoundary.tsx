import React from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { isChunkLoadError, reloadOnceForChunkError } from '../lib/lazyWithRetry';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  compact?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    if (isChunkLoadError(error)) {
      reloadOnceForChunkError();
    }
  }

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const wrapperClass = this.props.compact
      ? 'mx-auto max-w-xl px-4 py-12 sm:px-6'
      : 'flex min-h-screen items-center justify-center px-4 py-12';

    return (
      <div className={wrapperClass} style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
        <div
          className="w-full max-w-lg rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: 'var(--callout-bg)', color: 'var(--callout-border)' }}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h2 className="font-serif-editorial mt-4 text-2xl font-medium">
            Trang vừa gặp sự cố khi tải nội dung
          </h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Ứng dụng có thể vừa được cập nhật phiên bản mới hoặc kết nối mạng tạm gián đoạn.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <RefreshCw className="h-4 w-4" />
              <span>Tải lại trang</span>
            </button>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg)',
                color: 'var(--ink)',
              }}
            >
              <Home className="h-4 w-4" />
              <span>Về trang chủ</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
