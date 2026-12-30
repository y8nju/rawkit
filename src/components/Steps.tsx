'use client';

import type { ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface StepItem {
  key: string;
  title: ReactNode;
  description?: ReactNode;
}

export interface StepsProps {
  items: readonly StepItem[];
  /** Index of the current step (0-based). Earlier steps are complete. */
  current: number;
  orientation?: 'horizontal' | 'vertical';
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Steps({
  items,
  current,
  orientation = 'horizontal',
  onStepClick,
  className,
}: StepsProps) {
  return (
    <ol
      className={cn(
        'rawkit-steps',
        orientation === 'vertical' && 'rawkit-steps--vertical',
        className
      )}
    >
      {items.map((item, i) => {
        const state =
          i < current ? 'complete' : i === current ? 'current' : 'upcoming';
        const content = (
          <>
            <span className="rawkit-steps-marker font-num" aria-hidden="true">
              {state === 'complete' ? '✓' : i + 1}
            </span>
            <span className="rawkit-steps-text">
              <span className="rawkit-steps-title">{item.title}</span>
              {item.description && (
                <span className="rawkit-steps-description">
                  {item.description}
                </span>
              )}
            </span>
          </>
        );
        return (
          <li
            key={item.key}
            className={cn('rawkit-steps-item', `rawkit-steps-item--${state}`)}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            {onStepClick ? (
              <button
                type="button"
                className="rawkit-steps-btn"
                onClick={() => onStepClick(i)}
              >
                {content}
              </button>
            ) : (
              <span className="rawkit-steps-btn">{content}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
