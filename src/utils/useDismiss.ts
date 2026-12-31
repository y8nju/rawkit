'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { isTopLayer, pushLayer, removeLayer } from './layerStack.js';

export type DismissReason = 'escape' | 'outside';

/**
 * Calls onDismiss on outside pointer down or Escape while active.
 * Escape only dismisses the topmost overlay layer (see layerStack), so
 * a popover/menu/date picker inside a Modal closes on its own first.
 */
export function useDismiss(
  active: boolean,
  ref: RefObject<HTMLElement | null>,
  onDismiss: (reason: DismissReason) => void
): void {
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    if (!active) return;
    const layer = pushLayer('dismiss');
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onDismissRef.current('outside');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isTopLayer(layer)) {
        e.preventDefault();
        onDismissRef.current('escape');
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      removeLayer(layer);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [active, ref]);
}
