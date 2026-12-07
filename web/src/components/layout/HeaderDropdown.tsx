import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { activeStyle, type DropdownKey, type SubmenuItem } from './navConfig';

interface HeaderDropdownProps {
  menuKey: DropdownKey;
  label: string;
  active: boolean;
  toFallback: string;
  isOpen: boolean;
  items: SubmenuItem[];
  onHoverEnter: (key: DropdownKey) => void;
  onHoverLeave: () => void;
  onToggle: (key: DropdownKey) => void;
  onClose: () => void;
}

export const HeaderDropdown: React.FC<HeaderDropdownProps> = React.memo(
  ({
    menuKey,
    label,
    active,
    toFallback,
    isOpen,
    items,
    onHoverEnter,
    onHoverLeave,
    onToggle,
    onClose,
  }) => {
    return (
      <div
        className="relative"
        onMouseEnter={() => onHoverEnter(menuKey)}
        onMouseLeave={onHoverLeave}
      >
        <div
          className={`inline-flex h-8 items-center rounded-lg transition-colors ${
            active ? '' : 'header-hover'
          }`}
          style={activeStyle(active, 'var(--ink-secondary)')}
        >
          <Link
            to={toFallback}
            onClick={onClose}
            className="inline-flex h-full items-center pl-2.5 pr-1 text-[13.5px] font-medium no-underline"
            style={{ color: 'inherit' }}
          >
            <span>{label}</span>
          </Link>
          <button
            type="button"
            aria-label={`Mở menu con ${label}`}
            aria-expanded={isOpen}
            onClick={() => onToggle(menuKey)}
            className="inline-flex h-full items-center justify-center pl-0.5 pr-2 text-sm"
            style={{ color: 'inherit' }}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 opacity-65 transition-transform duration-150 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {isOpen && (
          <div
            className="absolute left-0 top-full z-50 mt-1.5 w-72 max-h-[75vh] overflow-y-auto overflow-x-hidden whitespace-normal rounded-xl border p-1.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-card-hover)',
            }}
            role="menu"
          >
            {items.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                role="menuitem"
                className={`flex items-start gap-2.5 rounded-lg px-2.5 py-2 no-underline transition-colors header-hover ${
                  idx === 0 ? 'mb-1 border-b pb-2.5' : ''
                }`}
                style={idx === 0 ? { borderColor: 'var(--border)' } : undefined}
              >
                <span className="mt-0.5">{item.icon}</span>
                <span className="min-w-0 flex-1 break-words">
                  <span className="block text-[13px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {item.desc}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }
);
