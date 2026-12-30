'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SegmentedProps {
  options: readonly SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  block?: boolean;
  className?: string;
}

export function Segmented({
  options,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  block = false,
  className,
}: SegmentedProps) {
  const [internal, setInternal] = useState(
    defaultValue ?? options[0]?.value
  );
  const current = value ?? internal;

  return (
    <div
      className={cn(
        'rawkit-segmented',
        `rawkit-segmented--${size}`,
        block && 'rawkit-segmented--block',
        className
      )}
      role="radiogroup"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={current === option.value}
          disabled={option.disabled}
          className={cn(
            'rawkit-segmented-item',
            current === option.value && 'rawkit-segmented-item--active'
          )}
          onClick={() => {
            if (value === undefined) setInternal(option.value);
            onValueChange?.(option.value);
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
