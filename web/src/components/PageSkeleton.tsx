import React from 'react';

interface PageSkeletonProps {
  maxWidthClass?: string;
}

export const PageSkeleton: React.FC<PageSkeletonProps> = React.memo(
  ({ maxWidthClass = 'max-w-5xl' }) => {
    return (
      <div className={`mx-auto ${maxWidthClass} px-4 py-10 sm:px-6`}>
        <div
          className="h-32 animate-pulse rounded-xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        />
        <div
          className="mt-6 h-72 animate-pulse rounded-xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        />
      </div>
    );
  }
);
