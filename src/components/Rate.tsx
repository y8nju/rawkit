'use client';

import { useState } from 'react';
import { cn } from '../utils/cn.js';

export interface RateProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  count?: number;
  /** Allow half-star values. */
  allowHalf?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  /** Group label: a function, or a template containing "{value}" and "{count}". */
  ratingLabel?: string | ((value: number, count: number) => string);
  /** Star button label: a function, or a template containing "{value}". */
  starLabel?: string | ((value: number) => string);
  className?: string;
}

export type RateRatingLabel = NonNullable<RateProps['ratingLabel']>;
export type RateStarLabel = NonNullable<RateProps['starLabel']>;

export function Rate({
  value,
  defaultValue = 0,
  onValueChange,
  count = 5,
  allowHalf = false,
  readOnly = false,
  disabled = false,
  ratingLabel = (value: number, count: number) => `별점 ${value} / ${count}`,
  starLabel = (value: number) => `${value}점`,
  className,
}: RateProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = value ?? internal;
  const shown = hover ?? current;
  const interactive = !readOnly && !disabled;

  const pick = (next: number) => {
    const final = next === current ? 0 : next;
    if (value === undefined) setInternal(final);
    onValueChange?.(final);
  };

  return (
    <span
      className={cn('rawkit-rate', disabled && 'rawkit-rate--disabled', className)}
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={
        typeof ratingLabel === 'function'
          ? ratingLabel(current, count)
          : ratingLabel
              .replace('{value}', String(current))
              .replace('{count}', String(count))
      }
      onMouseLeave={() => setHover(null)}
    >
      {Array.from({ length: count }, (_, i) => {
        const starValue = i + 1;
        const fill =
          shown >= starValue ? 'full' : shown >= starValue - 0.5 ? 'half' : 'empty';
        const star = (
          <span className={cn('rawkit-rate-star', `rawkit-rate-star--${fill}`)}>
            <span className="rawkit-rate-star-base" aria-hidden="true">★</span>
            {fill !== 'empty' && (
              <span
                className="rawkit-rate-star-fill"
                style={{ width: fill === 'half' ? '50%' : '100%' }}
                aria-hidden="true"
              >
                ★
              </span>
            )}
          </span>
        );
        if (!interactive) return <span key={i}>{star}</span>;
        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={current === starValue}
            aria-label={
              typeof starLabel === 'function'
                ? starLabel(starValue)
                : starLabel.replace('{value}', String(starValue))
            }
            className="rawkit-rate-btn"
            onMouseEnter={() => setHover(starValue)}
            onClick={(e) => {
              if (allowHalf) {
                const rect = e.currentTarget.getBoundingClientRect();
                const isLeft = e.clientX - rect.left < rect.width / 2;
                pick(isLeft ? starValue - 0.5 : starValue);
              } else {
                pick(starValue);
              }
            }}
          >
            {star}
          </button>
        );
      })}
    </span>
  );
}
