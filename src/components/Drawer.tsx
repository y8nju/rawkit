'use client';

import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';
import { useDialogA11y } from '../utils/useDialogA11y.js';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  footer?: ReactNode;
  side?: DrawerSide;
  size?: DrawerSize;
  showCloseButton?: boolean;
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  footer,
  side = 'right',
  size = 'md',
  showCloseButton = true,
  closeLabel = '닫기',
  className,
  children,
}: DrawerProps) {
  const dialogRef = useDialogA11y({ isOpen: open, onClose });

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="rawkit-drawer-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        tabIndex={-1}
        className={cn(
          'rawkit-drawer-panel',
          `rawkit-drawer-panel--${side}`,
          `rawkit-drawer-panel--${size}`,
          className
        )}
      >
        {(title || showCloseButton) && (
          <div className="rawkit-drawer-header">
            <div className="rawkit-drawer-title">{title}</div>
            {showCloseButton && (
              <button
                type="button"
                className="rawkit-modal-close"
                onClick={onClose}
                aria-label={closeLabel}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            )}
          </div>
        )}
        <div className="rawkit-drawer-body">{children}</div>
        {footer && <div className="rawkit-drawer-footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
