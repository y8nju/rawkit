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
    <div className="rawkit-input-wrap">
      {leftSlot && (
        <span className="rawkit-input-slot rawkit-input-slot--left" aria-hidden="true">
          {leftSlot}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          'rawkit-input',
          `rawkit-input--${size}`,
          numeric && 'rawkit-input--numeric',
          isInvalid && 'rawkit-input--invalid',
          Boolean(leftSlot) && 'rawkit-input--has-left',
          Boolean(rightSlot) && 'rawkit-input--has-right',
          className
        )}
        {...rest}
      />
      {rightSlot && (
        <span className="rawkit-input-slot rawkit-input-slot--right" aria-hidden="true">
          {rightSlot}
        </span>
      )}
    </div>
  );

  if (!label && !helperText && !error) {
    return containerClassName ? (
      <div className={cn('rawkit-field', containerClassName)}>{inputNode}</div>
    ) : (
      inputNode
    );
  }

  return (
    <div className={cn('rawkit-field', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="rawkit-field-label">
          {label}
        </label>
      )}
      {inputNode}
      {error && (
        <p id={errorId} role="alert" className="rawkit-field-error">
          {error}
        </p>
      )}
      {helperText && (
        <p id={helperId} className="rawkit-field-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});
