'use client';

import {
  cloneElement,
  useCallback,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';
import { useDismiss } from '../utils/useDismiss.js';

export type PopoverSide = 'top' | 'bottom' | 'left' | 'right';

export interface PopoverProps {
  trigger: ReactElement;
  title?: ReactNode;
  children: ReactNode;
  side?: PopoverSide;
  align?: 'start' | 'center' | 'end';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export function Popover({
  trigger,
  title,
  children,
  side = 'bottom',
  align = 'start',
  open: openProp,
  onOpenChange,
  className,
}: PopoverProps) {
  const [internal, setInternal] = useState(false);
  const open = openProp ?? internal;
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const panelId = useId();

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternal(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );
  const close = useCallback(() => setOpen(false), [setOpen]);
  useDismiss(open, rootRef, close);

  const triggerNode = cloneElement(trigger, {
    'aria-haspopup': 'dialog',
    'aria-expanded': open,
    'aria-controls': open ? panelId : undefined,
    onClick: (e: unknown) => {
      const original = (trigger.props as { onClick?: (e: unknown) => void })
        .onClick;
      original?.(e);
      setOpen(!open);
    },
  } as Partial<unknown> & Record<string, unknown>);

  return (
    <span ref={rootRef} className="rawkit-popover-wrap">
      {triggerNode}
      {open && (
        <span
          id={panelId}
          role="dialog"
          className={cn(
            'rawkit-popover',
            `rawkit-popover--${side}`,
            `rawkit-popover--align-${align}`,
            className
          )}
        >
          {title && <span className="rawkit-popover-title">{title}</span>}
          <span className="rawkit-popover-body">{children}</span>
        </span>
      )}
    </span>
  );
}
