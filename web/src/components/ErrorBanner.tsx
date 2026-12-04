import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  backTo?: string;
  backLabel?: string;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = React.memo(
  ({ message, backTo, backLabel }) => {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12">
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
          className={`${backTo ? 'mt-4 ' : ''}rounded-xl border p-6 text-sm`}
          style={{
            borderColor: 'var(--callout-border)',
            backgroundColor: 'var(--callout-bg)',
            color: 'var(--callout-ink)',
          }}
        >
          {message}
        </div>
      </div>
    );
  }
);
