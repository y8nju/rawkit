'use client';

import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSize;
  label?: string;
}

export function Spinner({
  size = 'md',
  label = '로딩 중',
  className,
  ...rest
}: SpinnerProps) {
  return (
    <span
      className={cn('rawkit-spinner-wrap', className)}
      role="status"
      aria-label={label}
      {...rest}
    >
      <span
        className={cn('rawkit-spinner', `rawkit-spinner--${size}`)}
        aria-hidden="true"
      />
    </span>
  );
}
