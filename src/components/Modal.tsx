'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';
import { useDialogA11y } from '../utils/useDialogA11y.js';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  /** Disables closing via overlay, Escape key, and close button (e.g. while saving). */
  disableClose?: boolean;
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  description,
  footer,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  disableClose = false,
  closeLabel = '닫기',
  className,
  children,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useDialogA11y({
    isOpen: open,
    canClose: !disableClose,
    closeOnEscape,
    onClose,
  });
  // The overlay is portaled to <body> so transformed/overflow ancestors
  // cannot break its fixed positioning. A hidden marker records the
  // nearest ancestor data-theme so nested themes survive the portal.
  const markerRef = useRef<HTMLSpanElement | null>(null);
  const [ancestorTheme, setAncestorTheme] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const themed = markerRef.current?.closest('[data-theme]');
    setAncestorTheme(themed?.getAttribute('data-theme') ?? null);
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const hasHeader = Boolean(title || eyebrow || description || showCloseButton);

  const overlay = (
    <div
      className="rawkit-modal-overlay"
      data-theme={ancestorTheme ?? undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget && closeOnOverlayClick && !disableClose) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn('rawkit-modal-panel', `rawkit-modal-panel--${size}`, className)}
      >
        {hasHeader && (
          <div className="rawkit-modal-header">
            <div>
              {eyebrow && <div className="rawkit-modal-eyebrow">{eyebrow}</div>}
              {title && (
                <h2 id={titleId} className="rawkit-modal-title">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descriptionId} className="rawkit-modal-description">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                disabled={disableClose}
                onClick={onClose}
                className="rawkit-modal-close"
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

        {children !== undefined && (
          <div className="rawkit-modal-body">{children}</div>
        )}

        {footer !== undefined && (
          <div className="rawkit-modal-footer">{footer}</div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <span ref={markerRef} hidden aria-hidden="true" />
      {createPortal(overlay, document.body)}
    </>
  );
}
