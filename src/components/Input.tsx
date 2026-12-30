'use client';

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  size?: InputSize;
  /** Applies tabular-nums typography (.font-num) for currency and numeric inputs. */
  numeric?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    helperText,
    error,
    size = 'md',
    numeric = false,
    leftSlot,
    rightSlot,
    className,
    containerClassName,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') ||
    undefined;
  const isInvalid = Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

  const inputNode = (
    <div className="fixb-input-wrap">
      {leftSlot && (
        <span className="fixb-input-slot fixb-input-slot--left" aria-hidden="true">
          {leftSlot}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          'fixb-input',
          `fixb-input--${size}`,
          numeric && 'fixb-input--numeric',
          isInvalid && 'fixb-input--invalid',
          Boolean(leftSlot) && 'fixb-input--has-left',
          Boolean(rightSlot) && 'fixb-input--has-right',
          className
        )}
        {...rest}
      />
      {rightSlot && (
        <span className="fixb-input-slot fixb-input-slot--right" aria-hidden="true">
          {rightSlot}
        </span>
      )}
    </div>
  );

  if (!label && !helperText && !error) {
    return containerClassName ? (
      <div className={cn('fixb-field', containerClassName)}>{inputNode}</div>
    ) : (
      inputNode
    );
  }

  return (
    <div className={cn('fixb-field', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="fixb-field-label">
          {label}
        </label>
      )}
      {inputNode}
      {error && (
        <p id={errorId} role="alert" className="fixb-field-error">
          {error}
        </p>
      )}
      {helperText && (
        <p id={helperId} className="fixb-field-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});
