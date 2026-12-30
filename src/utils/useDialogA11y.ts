'use client';

import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter((el) => {
    if (el.getAttribute('aria-hidden') === 'true') return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

// Stack of currently open dialogs. Only the topmost dialog responds to
// Escape / Tab trapping, so nested modals close one at a time. Child
// effects run before parent effects and portals break DOM containment,
// so nesting is tracked by logical depth (see the `depth` option);
// ties go to the most recently opened dialog.
interface DialogStackEntry {
  depth: number;
}
const dialogStack: DialogStackEntry[] = [];

function topmostDialog(): DialogStackEntry | undefined {
  let top: DialogStackEntry | undefined;
  for (const entry of dialogStack) {
    if (!top || entry.depth >= top.depth) top = entry;
  }
  return top;
}
let scrollLockCount = 0;
let savedBodyOverflow = '';

function lockBodyScroll(): void {
  if (scrollLockCount === 0) {
    savedBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  scrollLockCount += 1;
}

function unlockBodyScroll(): void {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.body.style.overflow = savedBodyOverflow;
  }
}

export interface UseDialogA11yOptions {
  isOpen?: boolean;
  canClose?: boolean;
  closeOnEscape?: boolean;
  onClose: () => void;
  /** Logical nesting depth; deeper dialogs are treated as on top. */
  depth?: number;
}

/**
 * Adds modal accessibility: Escape key closing, Tab focus trapping,
 * initial focus placement, body scroll locking, and focus restoration.
 */
export function useDialogA11y({
  isOpen = true,
  canClose = true,
  closeOnEscape = true,
  onClose,
  depth = 0,
}: UseDialogA11yOptions) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  const canCloseRef = useRef(canClose);
  const closeOnEscapeRef = useRef(closeOnEscape);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    canCloseRef.current = canClose;
  }, [canClose]);

  useEffect(() => {
    closeOnEscapeRef.current = closeOnEscape;
  }, [closeOnEscape]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const stackEntry: DialogStackEntry = { depth };
    dialogStack.push(stackEntry);
    const isTopmost = () => topmostDialog() === stackEntry;
    lockBodyScroll();

    const dialogEl = dialogRef.current;
    if (dialogEl && !dialogEl.contains(document.activeElement)) {
      const focusables = getFocusableElements(dialogEl);
      const firstFocusable = focusables[0];
      if (firstFocusable) {
        firstFocusable.focus();
      } else {
        dialogEl.focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isTopmost()) return;
      if (e.key === 'Escape') {
        if (canCloseRef.current && closeOnEscapeRef.current) {
          e.preventDefault();
          onCloseRef.current();
        }
        return;
      }

      if (e.key !== 'Tab') return;
      const container = dialogRef.current;
      if (!container) return;

      const focusables = getFocusableElements(container);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) {
        e.preventDefault();
        container.focus();
        return;
      }

      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !container.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !container.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      const wasTopmost = isTopmost();
      const idx = dialogStack.indexOf(stackEntry);
      if (idx !== -1) dialogStack.splice(idx, 1);
      unlockBodyScroll();
      if (wasTopmost && previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, depth]);

  return dialogRef;
}
