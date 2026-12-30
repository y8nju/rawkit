'use client';

import {
  cloneElement,
  useCallback,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';
import { useDismiss } from '../utils/useDismiss.js';

export interface DropdownMenuItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  /** Render a separator above this item. */
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  trigger: ReactElement;
  items: readonly DropdownMenuItem[];
  align?: 'start' | 'end';
  className?: string;
}

export function DropdownMenu({
  trigger,
  items,
  align = 'start',
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, rootRef, close);

  const triggerNode = cloneElement(trigger, {
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    onClick: (e: unknown) => {
      const original = (trigger.props as { onClick?: (e: unknown) => void })
        .onClick;
      original?.(e);
      setOpen((v) => !v);
    },
  } as Partial<unknown> & Record<string, unknown>);

  return (
    <span ref={rootRef} className="rawkit-dropdown-wrap">
      {triggerNode}
      {open && (
        <span
          role="menu"
          className={cn(
            'rawkit-dropdown-menu',
            align === 'end' && 'rawkit-dropdown-menu--end',
            className
          )}
        >
          {items.map((item) => (
            <span key={item.key} className="rawkit-dropdown-entry">
              {item.separatorBefore && (
                <span className="rawkit-dropdown-separator" aria-hidden="true" />
              )}
              <button
                type="button"
                role="menuitem"
                className={cn(
                  'rawkit-dropdown-item',
                  item.danger && 'rawkit-dropdown-item--danger'
                )}
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  close();
                }}
              >
                {item.icon && (
                  <span className="rawkit-dropdown-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
              </button>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
