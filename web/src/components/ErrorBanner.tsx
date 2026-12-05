import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  backTo?: string;
  backLabel?: string;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = React.memo(
  ({ message, backTo, backLabel }) => {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        {backTo && backLabel && (
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 text-sm no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </Link>
        )}
        <div
          className={`${backTo ? 'mt-4 ' : ''}rounded-xl border p-6 text-sm space-y-4`}
          style={{
            borderColor: 'var(--callout-border)',
            backgroundColor: 'var(--callout-bg)',
            color: 'var(--callout-ink)',
          }}
        >
          <p>{message}</p>
          <div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-85"
              style={{
                borderColor: 'var(--callout-border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Tải lại trang</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
);
