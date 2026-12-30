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
  /** inset: 트랙 안에 떠 있는 선택 칩(기본). joined: 테두리를 공유하며 붙은 버튼 그룹, 선택 항목은 반전 표시 */
  variant?: 'inset' | 'joined';
  block?: boolean;
  className?: string;
}

export function Segmented({
  options,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  variant = 'inset',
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
        variant === 'joined' && 'rawkit-segmented--joined',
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
