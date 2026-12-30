'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  /** Optional centered label for horizontal separators. */
  label?: ReactNode;
}

export function Separator({
  orientation = 'horizontal',
  label,
  className,
  ...rest
}: SeparatorProps) {
  if (orientation === 'vertical') {
    return (
      <div
        className={cn('rawkit-separator', 'rawkit-separator--vertical', className)}
        role="separator"
        aria-orientation="vertical"
        {...rest}
      />
    );
  }

  if (!label) {
    return (
      <div
        className={cn('rawkit-separator', className)}
        role="separator"
        {...rest}
      />
    );
  }

  return (
    <div
      className={cn('rawkit-separator-labeled', className)}
      role="separator"
      aria-label={typeof label === 'string' ? label : undefined}
      {...rest}
    >
      <span className="rawkit-separator-line" aria-hidden="true" />
      <span className="rawkit-separator-label">{label}</span>
      <span className="rawkit-separator-line" aria-hidden="true" />
    </div>
  );
}
