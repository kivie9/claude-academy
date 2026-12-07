import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  badge?: string | number;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

export interface CustomSelectProps {
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
  options?: SelectOption[];
  groups?: SelectGroup[];
  active?: boolean;
  align?: 'left' | 'right';
  minMenuWidth?: number;
  className?: string;
  triggerClassName?: string;
  icon?: React.ReactNode;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  ariaLabel,
  value,
  onChange,
  options = [],
  groups = [],
  active = false,
  align = 'left',
  minMenuWidth,
  className = '',
  triggerClassName = '',
  icon,
}) => {
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const flatOptions = useMemo<SelectOption[]>(() => {
    const all = [...options];
    for (const g of groups) {
      all.push(...g.options);
    }
    return all;
  }, [options, groups]);

  const selectedOption = useMemo(
    () => flatOptions.find((o) => o.value === value) ?? flatOptions[0],
    [flatOptions, value]
  );

  useEffect(() => {
    if (!open) return;
    const selectedIdx = flatOptions.findIndex((o) => o.value === value);
    setHighlightIdx(selectedIdx >= 0 ? selectedIdx : 0);

    const onMouseDown = (e: MouseEvent): void => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, flatOptions, value]);

  const handleSelect = (val: string): void => {
    onChange(val);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx((prev) => (flatOptions.length ? (prev + 1) % flatOptions.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx((prev) =>
        flatOptions.length ? (prev - 1 + flatOptions.length) % flatOptions.length : -1
      );
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (highlightIdx >= 0 && highlightIdx < flatOptions.length) {
        handleSelect(flatOptions[highlightIdx].value);
      }
    }
  };

  const isHighlighted = active || open;

  const renderOption = (opt: SelectOption, flatIndex: number): React.ReactNode => {
    const isSelected = opt.value === value;
    const isFocused = flatIndex === highlightIdx;

    return (
      <button
        key={opt.value}
        type="button"
        role="option"
        aria-selected={isSelected}
        onMouseEnter={() => setHighlightIdx(flatIndex)}
        onClick={() => handleSelect(opt.value)}
        className="w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors"
        style={{
          backgroundColor: isSelected
            ? 'var(--accent-soft)'
            : isFocused
              ? 'var(--bg-subtle)'
              : 'transparent',
          color: isSelected ? 'var(--accent)' : 'var(--ink)',
        }}
      >
        <span className="truncate">{opt.label}</span>
        <span className="flex items-center gap-1.5 shrink-0">
          {opt.badge !== undefined && (
            <span
              className="font-mono-tabular text-[11px]"
              style={{ color: isSelected ? 'var(--accent)' : 'var(--ink-muted)' }}
            >
              {opt.badge}
            </span>
          )}
          {isSelected && <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />}
        </span>
      </button>
    );
  };

  let runningIdx = 0;

  return (
    <div ref={containerRef} className={`relative ${className}`} onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center justify-between gap-2 w-full rounded-lg border px-2.5 py-1.5 text-xs font-medium outline-none transition-colors ${triggerClassName}`}
        style={{
          borderColor: isHighlighted ? 'var(--accent)' : 'var(--border)',
          backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
          color: active ? 'var(--accent)' : 'var(--ink-secondary)',
          boxShadow: open ? '0 0 0 2px color-mix(in srgb, var(--accent) 18%, transparent)' : 'none',
        }}
      >
        <span className="flex items-center gap-1.5 min-w-0">
          {icon}
          <span className="truncate">{selectedOption?.label ?? ''}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          style={{ color: isHighlighted ? 'var(--accent)' : 'var(--ink-muted)' }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-[calc(100%+6px)] z-40 rounded-xl border p-1.5 max-h-[min(360px,60vh)] overflow-y-auto max-w-[calc(100vw-2rem)] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
          style={{
            minWidth: minMenuWidth ? `${minMenuWidth}px` : '100%',
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: '0 10px 30px rgba(20, 20, 19, 0.14), 0 2px 6px rgba(20, 20, 19, 0.06)',
          }}
        >
          {options.map((opt) => renderOption(opt, runningIdx++))}

          {groups.map((grp, gIdx) => {
            if (grp.options.length === 0) return null;
            const showDivider = options.length > 0 || gIdx > 0;
            return (
              <div
                key={grp.label}
                className={showDivider ? 'border-t mt-1.5 pt-2' : ''}
                style={showDivider ? { borderColor: 'var(--border)' } : undefined}
              >
                <div
                  className="px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {grp.label}
                </div>
                {grp.options.map((opt) => renderOption(opt, runningIdx++))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
