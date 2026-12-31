'use client';

import { useId, useState, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface InputNumberProps {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  /** Hide the +/- stepper buttons. */
  hideStepper?: boolean;
  incrementLabel?: string;
  decrementLabel?: string;
  className?: string;
  containerClassName?: string;
}

export function InputNumber({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  label,
  helperText,
  error,
  placeholder,
  disabled = false,
  hideStepper = false,
  incrementLabel = '증가',
  decrementLabel = '감소',
  className,
  containerClassName,
}: InputNumberProps) {
  const inputId = useId();
  const [internal, setInternal] = useState<number | null>(defaultValue);
  const [text, setText] = useState<string | null>(null);
  const current = value !== undefined ? value : internal;

  const clamp = (n: number) =>
    Math.min(Math.max(n, min ?? -Infinity), max ?? Infinity);

  const commit = (next: number | null) => {
    const clamped = next === null ? null : clamp(next);
    if (value === undefined) setInternal(clamped);
    onValueChange?.(clamped);
  };

  const stepBy = (dir: 1 | -1) => {
    commit((current ?? 0) + dir * step);
    setText(null);
  };

  const field = (
    <div className={cn('rawkit-input-number', className)}>
      <input
        id={inputId}
        className={cn(
          'rawkit-input',
          'rawkit-input--md',
          'rawkit-input--numeric',
          Boolean(error) && 'rawkit-input--invalid'
        )}
        inputMode="decimal"
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        value={text ?? (current === null ? '' : String(current))}
        onChange={(e) => {
          setText(e.target.value);
          const parsed = Number(e.target.value);
          if (e.target.value.trim() === '') commit(null);
          else if (!Number.isNaN(parsed)) commit(parsed);
        }}
        onBlur={() => setText(null)}
      />
      {!hideStepper && (
        <span className="rawkit-input-number-stepper">
          <button
            type="button"
            aria-label={incrementLabel}
            disabled={disabled || (max !== undefined && (current ?? 0) >= max)}
            onClick={() => stepBy(1)}
          >
            +
          </button>
          <button
            type="button"
            aria-label={decrementLabel}
            disabled={disabled || (min !== undefined && (current ?? 0) <= min)}
            onClick={() => stepBy(-1)}
          >
            −
          </button>
        </span>
      )}
    </div>
  );

  if (!label && !helperText && !error) return field;

  return (
    <div className={cn('rawkit-field', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="rawkit-field-label">
          {label}
        </label>
      )}
      {field}
      {error ? (
        <p role="alert" className="rawkit-field-error">
          {error}
        </p>
      ) : (
        helperText && <p className="rawkit-field-helper">{helperText}</p>
      )}
    </div>
  );
}
