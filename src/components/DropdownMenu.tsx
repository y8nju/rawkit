'use client';

import {
  cloneElement,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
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
  const menuRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [shift, setShift] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  // Which item to focus once the menu mounts, set by the opening gesture.
  const pendingFocusRef = useRef<'first' | 'last' | null>(null);

  const enabledIndexes = items
    .map((item, index) => (item.disabled ? -1 : index))
    .filter((index) => index >= 0);

  const focusItem = useCallback((index: number) => {
    setActiveIndex(index);
    itemRefs.current[index]?.focus();
  }, []);

  const focusTrigger = useCallback(() => {
    const triggerEl = rootRef.current?.firstElementChild;
    if (triggerEl instanceof HTMLElement) triggerEl.focus();
  }, []);

  const close = useCallback(
    (returnFocus = false) => {
      pendingFocusRef.current = null;
      setActiveIndex(-1);
      setOpen(false);
      if (returnFocus) focusTrigger();
    },
    [focusTrigger]
  );

  const openMenu = useCallback((focus: 'first' | 'last') => {
    pendingFocusRef.current = focus;
    setOpen(true);
  }, []);

  // Keep the menu inside the viewport: align="end" near the left edge
  // (or align="start" near the right) would otherwise overflow.
  useLayoutEffect(() => {
    if (!open || !menuRef.current) {
      setShift(0);
      return;
    }
    const rect = menuRef.current.getBoundingClientRect();
    const margin = 8;
    let next = 0;
    if (rect.left < margin) next = margin - rect.left;
    else if (rect.right > window.innerWidth - margin)
      next = window.innerWidth - margin - rect.right;
    setShift(next);
    const pending = pendingFocusRef.current;
    pendingFocusRef.current = null;
    if (pending) {
      const target =
        pending === 'first'
          ? enabledIndexes[0]
          : enabledIndexes[enabledIndexes.length - 1];
      if (target !== undefined) focusItem(target);
    }
    // Runs on open transitions; enabledIndexes/focusItem derive from items.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useDismiss(open, rootRef, (reason) => close(reason === 'escape'));

  const triggerNode = cloneElement(trigger, {
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    onClick: (e: unknown) => {
      const original = (trigger.props as { onClick?: (e: unknown) => void })
        .onClick;
      original?.(e);
      if (open) close();
      else openMenu('first');
    },
    onKeyDown: (e: KeyboardEvent) => {
      const original = (
        trigger.props as { onKeyDown?: (e: KeyboardEvent) => void }
      ).onKeyDown;
      original?.(e);
      if (e.defaultPrevented) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu(e.key === 'ArrowDown' ? 'first' : 'last');
      }
    },
  } as Partial<unknown> & Record<string, unknown>);

  const onMenuKeyDown = (e: KeyboardEvent) => {
    if (enabledIndexes.length === 0) return;
    const current = enabledIndexes.indexOf(activeIndex);
    const move = (next: number) => {
      e.preventDefault();
      focusItem(enabledIndexes[next]!);
    };
    switch (e.key) {
      case 'ArrowDown':
        move(current < 0 ? 0 : (current + 1) % enabledIndexes.length);
        break;
      case 'ArrowUp':
        move(
          current < 0
            ? enabledIndexes.length - 1
            : (current - 1 + enabledIndexes.length) % enabledIndexes.length
        );
        break;
      case 'Home':
        move(0);
        break;
      case 'End':
        move(enabledIndexes.length - 1);
        break;
      case 'Tab':
        close();
        break;
    }
  };

  return (
    <span ref={rootRef} className="rawkit-dropdown-wrap">
      {triggerNode}
      {open && (
        <span
          ref={menuRef}
          role="menu"
          onKeyDown={onMenuKeyDown}
          style={shift ? { transform: `translateX(${shift}px)` } : undefined}
          className={cn(
            'rawkit-dropdown-menu',
            align === 'end' && 'rawkit-dropdown-menu--end',
            className
          )}
        >
          {items.map((item, index) => (
            <span key={item.key} className="rawkit-dropdown-entry">
              {item.separatorBefore && (
                <span className="rawkit-dropdown-separator" aria-hidden="true" />
              )}
              <button
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                role="menuitem"
                tabIndex={
                  index === (activeIndex >= 0 ? activeIndex : enabledIndexes[0])
                    ? 0
                    : -1
                }
                onFocus={() => setActiveIndex(index)}
                className={cn(
                  'rawkit-dropdown-item',
                  item.danger && 'rawkit-dropdown-item--danger'
                )}
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  close(true);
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
