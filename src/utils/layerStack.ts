'use client';

/**
 * Shared stack of open overlay layers (dialogs and dismissible popovers,
 * menus, date pickers). Escape is handled only by the topmost layer, so
 * closing an inner Popover/DatePicker/DropdownMenu inside a Modal does
 * not also close the Modal.
 *
 * Ordering: higher `depth` wins, ties go to the most recently opened
 * layer. Dialogs pass their logical nesting depth (child effects run
 * before parent effects and portals break DOM containment, so open order
 * alone cannot rank nested modals). Dismissible layers opened later —
 * the usual case, e.g. a popover opened from inside a modal — are
 * ranked above every layer that already exists.
 */
export interface LayerEntry {
  kind: 'dialog' | 'dismiss';
  depth: number;
  seq: number;
}

const layers: LayerEntry[] = [];
let nextSeq = 0;

export function pushLayer(
  kind: LayerEntry['kind'],
  depth?: number
): LayerEntry {
  const resolvedDepth =
    depth ??
    (layers.length === 0
      ? 0.5
      : Math.max(...layers.map((layer) => layer.depth)) + 1);
  const entry: LayerEntry = { kind, depth: resolvedDepth, seq: nextSeq++ };
  layers.push(entry);
  return entry;
}

export function removeLayer(entry: LayerEntry): void {
  const idx = layers.indexOf(entry);
  if (idx !== -1) layers.splice(idx, 1);
}

function topmost(entries: LayerEntry[]): LayerEntry | undefined {
  let top: LayerEntry | undefined;
  for (const entry of entries) {
    if (
      !top ||
      entry.depth > top.depth ||
      (entry.depth === top.depth && entry.seq > top.seq)
    ) {
      top = entry;
    }
  }
  return top;
}

/** True when no other open layer sits above this one. */
export function isTopLayer(entry: LayerEntry): boolean {
  return topmost(layers) === entry;
}

/** True when this is the topmost dialog (ignoring dismissible layers). */
export function isTopDialog(entry: LayerEntry): boolean {
  return topmost(layers.filter((layer) => layer.kind === 'dialog')) === entry;
}
