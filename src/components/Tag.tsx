'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type TagTone = 'default' | 'accent' | 'positive' | 'negative' | 'muted';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone;
  closable?: boolean;
  onClose?: () => void;
  closeLabel?: string;
  children?: ReactNode;
}

export function Tag({
  tone = 'default',
  closable = false,
  onClose,
  closeLabel = '태그 제거',
  className,
  children,
  ...rest
}: TagProps) {
  return (
    <span className={cn('rawkit-tag', `rawkit-tag--${tone}`, className)} {...rest}>
      <span>{children}</span>
      {closable && (
        <button
          type="button"
          className="rawkit-tag-close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          ×
        </button>
      )}
    </span>
  );
}
