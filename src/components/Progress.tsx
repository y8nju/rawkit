'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type ProgressTone = 'accent' | 'positive' | 'negative';
export type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  tone?: ProgressTone;
  size?: ProgressSize;
  label?: ReactNode;
  /** Show the percentage next to the label. Defaults to false. */
  showValue?: boolean;
}

export function Progress({
  value,
  max = 100,
  tone = 'accent',
  size = 'md',
  label,
  showValue = false,
  className,
  ...rest
}: ProgressProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? Math.round((clamped / max) * 100) : 0;

  return (
    <div className={cn('rawkit-progress-wrap', className)} {...rest}>
      {(label || showValue) && (
        <div className="rawkit-progress-head">
          {label && <span className="rawkit-field-label">{label}</span>}
          {showValue && (
            <span className="rawkit-progress-value font-num">{percent}%</span>
          )}
        </div>
      )}
      <div
        className={cn('rawkit-progress', `rawkit-progress--${size}`)}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={typeof label === 'string' ? label : undefined}
      >
        <div
          className={cn('rawkit-progress-bar', `rawkit-progress-bar--${tone}`)}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
