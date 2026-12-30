'use client';

import { useId, useState, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  showValue?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Slider({
  value,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = false,
  disabled = false,
  className,
}: SliderProps) {
  const inputId = useId();
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const percent = max > min ? ((current - min) / (max - min)) * 100 : 0;

  return (
    <div className={cn('rawkit-slider-wrap', className)}>
      {(label || showValue) && (
        <div className="rawkit-progress-head">
          {label && (
            <label htmlFor={inputId} className="rawkit-field-label">
              {label}
            </label>
          )}
          {showValue && (
            <span className="rawkit-progress-value font-num">{current}</span>
          )}
        </div>
      )}
      <input
        id={inputId}
        type="range"
        className="rawkit-slider"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        style={{ '--rawkit-slider-fill': `${percent}%` } as React.CSSProperties}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (value === undefined) setInternal(next);
          onValueChange?.(next);
        }}
      />
    </div>
  );
}
