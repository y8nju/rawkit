'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type AlertTone = 'default' | 'positive' | 'warning' | 'error';

export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: AlertTone;
  title?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  children?: ReactNode;
}

export function Alert({
  tone = 'default',
  title,
  onClose,
  closeLabel = '닫기',
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      className={cn('rawkit-alert', `rawkit-alert--${tone}`, className)}
      role={tone === 'error' ? 'alert' : 'status'}
      {...rest}
    >
      <div className="rawkit-alert-body">
        {title && <div className="rawkit-alert-title">{title}</div>}
        {children && <div className="rawkit-alert-content">{children}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          className="rawkit-alert-close"
          onClick={onClose}
          aria-label={closeLabel}
        >
          <svg
            width="14"
            height="14"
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
  );
}
