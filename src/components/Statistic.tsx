'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface StatisticProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'prefix'> {
  label: ReactNode;
  value: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  /** Small delta text, e.g. "+12.4%". Tone colors it. */
  delta?: ReactNode;
  deltaTone?: 'positive' | 'negative' | 'neutral';
  description?: ReactNode;
}

export function Statistic({
  label,
  value,
  prefix,
  suffix,
  delta,
  deltaTone = 'neutral',
  description,
  className,
  ...rest
}: StatisticProps) {
  return (
    <div className={cn('rawkit-statistic', className)} {...rest}>
      <div className="rawkit-field-label">{label}</div>
      <div className="rawkit-statistic-value font-num">
        {prefix && <span className="rawkit-statistic-affix">{prefix}</span>}
        <span>{value}</span>
        {suffix && <span className="rawkit-statistic-affix">{suffix}</span>}
      </div>
      {(delta || description) && (
        <div className="rawkit-statistic-meta">
          {delta && (
            <span
              className={cn(
                'rawkit-statistic-delta',
                `rawkit-statistic-delta--${deltaTone}`,
                'font-num'
              )}
            >
              {delta}
            </span>
          )}
          {description && <span>{description}</span>}
        </div>
      )}
    </div>
  );
}
