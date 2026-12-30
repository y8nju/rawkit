'use client';

import {
  forwardRef,
  useId,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn.js';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  label: string;
  options: readonly SelectOption[];
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  size?: SelectSize;
  options?: readonly (SelectOption | SelectOptionGroup)[];
  containerClassName?: string;
}

function isOptionGroup(
  item: SelectOption | SelectOptionGroup
): item is SelectOptionGroup {
  return 'options' in item;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      id,
      label,
      helperText,
      error,
      placeholder,
      size = 'md',
      options,
      className,
      containerClassName,
      children,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const selectId = id ?? autoId;
    const helperId = helperText ? `${selectId}-helper` : undefined;
    const errorId = error ? `${selectId}-error` : undefined;
    const describedBy =
      [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') ||
      undefined;
    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

    const selectNode = (
      <div className="rawkit-select-wrap">
        <select
          ref={ref}
          id={selectId}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            'rawkit-select',
            `rawkit-select--${size}`,
            isInvalid && 'rawkit-select--invalid',
            className
          )}
          {...rest}
        >
          {placeholder !== undefined && (
            <option value="">{placeholder}</option>
          )}
          {options
            ? options.map((entry) =>
                isOptionGroup(entry) ? (
                  <optgroup key={entry.label} label={entry.label}>
                    {entry.options.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ) : (
                  <option
                    key={entry.value}
                    value={entry.value}
                    disabled={entry.disabled}
                  >
                    {entry.label}
                  </option>
                )
              )
            : children}
        </select>
        <span className="rawkit-select-chevron" aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </span>
      </div>
    );

    if (!label && !helperText && !error) {
      return containerClassName ? (
        <div className={cn('rawkit-field', containerClassName)}>{selectNode}</div>
      ) : (
        selectNode
      );
    }

    return (
      <div className={cn('rawkit-field', containerClassName)}>
        {label && (
          <label htmlFor={selectId} className="rawkit-field-label">
            {label}
          </label>
        )}
        {selectNode}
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
  }
);
