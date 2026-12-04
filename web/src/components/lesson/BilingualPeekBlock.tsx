import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface BilingualPeekBlockProps {
  mode: 'vi' | 'peek' | 'en';
  primary: React.ReactNode;
  peek: React.ReactNode;
  peekLabel: 'EN' | 'VI';
  hasPeek: boolean;
  className?: string;
}

export const BilingualPeekBlock: React.FC<BilingualPeekBlockProps> = ({
  mode,
  primary,
  peek,
  peekLabel,
  hasPeek,
  className = '',
}) => {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [placeBelow, setPlaceBelow] = useState(false);
  const [hovered, setHovered] = useState(false);

  const blockRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  if (!hasPeek) {
    return <div className={className}>{primary}</div>;
  }

  const computePlacement = () => {
    const rect = blockRef.current?.getBoundingClientRect();
    setPlaceBelow(Boolean(rect && rect.top < 240));
  };

  const scheduleOpen = (delayMs: number) => {
    if (pinned) return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (popoverOpen || openTimerRef.current !== null) return;
    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      computePlacement();
      setPopoverOpen(true);
    }, delayMs);
  };

  const scheduleClose = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setPopoverOpen(false);
    }, 140);
  };

  const togglePinned = () => {
    clearTimers();
    setPopoverOpen(false);
    setPinned((v) => !v);
  };

  const handleBlockPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    setHovered(true);
    if (mode === 'peek') {
      scheduleOpen(220);
    }
  };

  const handleBlockPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    setHovered(false);
    scheduleClose();
  };

  const handleBlockClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== 'peek') return;
    const selection = window.getSelection()?.toString().trim();
    if (selection) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, input, textarea, pre, summary')) return;
    togglePinned();
  };

  const isPeekMode = mode === 'peek';
  const headerText =
    peekLabel === 'EN' ? 'Bản gốc tiếng Anh (EN)' : 'Bản dịch tiếng Việt (VI)';

  return (
    <div
      ref={blockRef}
      onPointerEnter={handleBlockPointerEnter}
      onPointerLeave={handleBlockPointerLeave}
      onClick={handleBlockClick}
      className={`group relative ${
        isPeekMode ? 'border-l-2 pl-3 -ml-3 transition-colors cursor-pointer' : ''
      } ${className}`}
      style={
        isPeekMode
          ? {
              borderColor:
                pinned || hovered ? 'var(--accent)' : 'var(--border-strong)',
            }
          : undefined
      }
    >
      {/* Subtle corner EN/VI pill */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          togglePinned();
        }}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return;
          if (!isPeekMode) {
            scheduleOpen(160);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'mouse') return;
          if (!isPeekMode) {
            scheduleClose();
          }
        }}
        aria-expanded={pinned}
        aria-label={pinned ? `Ẩn ${headerText}` : `Xem ${headerText}`}
        title={
          pinned
            ? `Bấm để thu gọn ${peekLabel}`
            : `Rê chuột để xem nhanh · Bấm để ghim ${peekLabel}`
        }
        className={`float-right ml-2 mb-1 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold font-mono-tabular tracking-wide transition-opacity ${
          pinned
            ? 'opacity-100'
            : isPeekMode
              ? 'opacity-75 group-hover:opacity-100'
              : 'opacity-0 group-hover:opacity-100 focus:opacity-100 [@media(hover:none)]:opacity-75'
        }`}
        style={{
          borderColor: pinned ? 'var(--accent)' : 'var(--border-strong)',
          backgroundColor: pinned ? 'var(--accent-soft)' : 'var(--surface)',
          color: pinned ? 'var(--accent)' : 'var(--ink-secondary)',
        }}
      >
        {peekLabel}
      </button>

      {/* Primary content */}
      <div className="min-w-0">{primary}</div>

      {/* Mouse-only floating hover popover */}
      {popoverOpen && !pinned && (
        <div
          role="tooltip"
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse') return;
            if (closeTimerRef.current !== null) {
              window.clearTimeout(closeTimerRef.current);
              closeTimerRef.current = null;
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'mouse') return;
            scheduleClose();
          }}
          onClick={(e) => e.stopPropagation()}
          className={`absolute left-0 right-0 z-30 rounded-xl border p-3.5 shadow-lg ${
            placeBelow ? 'top-full mt-2' : 'bottom-full mb-2'
          }`}
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink)',
            boxShadow: 'var(--shadow-card-hover)',
          }}
        >
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span
              className="text-[10px] font-semibold uppercase tracking-wider font-mono-tabular"
              style={{ color: 'var(--accent)' }}
            >
              {headerText}
            </span>
            <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
              Bấm {peekLabel} để ghim
            </span>
          </div>
          <div className="max-h-64 overflow-y-auto pr-1">{peek}</div>
        </div>
      )}

      {/* Pinned inline panel */}
      {pinned && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-2.5 rounded-xl border border-l-[3px] px-3.5 py-2.5"
          style={{
            borderColor: 'var(--border)',
            borderLeftColor: 'var(--accent)',
            backgroundColor: 'var(--surface-tint)',
          }}
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <span
              className="text-[10px] font-semibold uppercase tracking-wider font-mono-tabular"
              style={{ color: 'var(--accent)' }}
            >
              {headerText}
            </span>
            <button
              type="button"
              onClick={() => setPinned(false)}
              aria-label={`Đóng ${headerText}`}
              className="rounded p-0.5 transition-opacity hover:opacity-75"
              style={{ color: 'var(--ink-muted)' }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div>{peek}</div>
        </div>
      )}
    </div>
  );
};
