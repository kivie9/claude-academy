import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImageItem } from './types';

interface CourseLightboxProps {
  images: GalleryImageItem[];
  activeIdx: number | null;
  onChangeIdx: React.Dispatch<React.SetStateAction<number | null>>;
}

export const CourseLightbox: React.FC<CourseLightboxProps> = React.memo(
  ({ images, activeIdx, onChangeIdx }) => {
    useEffect(() => {
      if (activeIdx === null || images.length === 0) return;
      const onKey = (e: KeyboardEvent): void => {
        if (e.key === 'Escape') onChangeIdx(null);
        else if (e.key === 'ArrowLeft') {
          onChangeIdx((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
        } else if (e.key === 'ArrowRight') {
          onChangeIdx((prev) => (prev === null ? null : (prev + 1) % images.length));
        }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [activeIdx, images.length, onChangeIdx]);

    if (activeIdx === null || !images[activeIdx]) {
      return null;
    }

    const current = images[activeIdx];

    return (
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Xem ảnh minh họa khóa học"
        onClick={() => onChangeIdx(null)}
      >
        <button
          type="button"
          onClick={() => onChangeIdx(null)}
          aria-label="Đóng ảnh"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
        >
          <X className="h-5 w-5" />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIdx((activeIdx - 1 + images.length) % images.length);
              }}
              aria-label="Ảnh trước"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIdx((activeIdx + 1) % images.length);
              }}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <img
          src={current.url}
          alt={current.alt}
          className="max-h-[82vh] max-w-[90vw] rounded-lg object-contain"
          onClick={(e) => e.stopPropagation()}
        />

        <div
          className="mt-3 max-w-2xl text-center text-xs text-white/85 px-4"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="font-mono-tabular text-white/60 mr-2">
            {activeIdx + 1}/{images.length}
          </span>
          <span>{current.alt || current.moduleTitle}</span>
        </div>
      </div>
    );
  }
);
