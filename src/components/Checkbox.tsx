'use client';

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type CheckboxSize = 'sm' | 'md';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  description?: ReactNode;
  size?: CheckboxSize;
  indeterminate?: boolean;
  containerClassName?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      id,
      label,
      description,
      size = 'md',
      indeterminate = false,
      disabled,
      className,
      containerClassName,
      ...rest
    },
    forwardedRef
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const innerRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const setRef = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const iconSize = size === 'sm' ? 11 : 13;

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'rawkit-checkbox',
          `rawkit-checkbox--${size}`,
          disabled && 'rawkit-checkbox--disabled',
          containerClassName
        )}
      >
        <span className="rawkit-checkbox-control">
          <input
            ref={setRef}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            className={cn('rawkit-checkbox-input', className)}
            {...rest}
          />
          <span className="rawkit-checkbox-box" aria-hidden="true">
            {indeterminate ? (
              <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="square"
              >
                <path d="M3.5 8h9" />
              </svg>
            ) : (
              <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
              </svg>
            )}
          </span>
        </span>
        {(label || description) && (
          <span className="rawkit-checkbox-text">
            {label && <span className="rawkit-checkbox-label">{label}</span>}
            {description && (
              <span className="rawkit-checkbox-description">{description}</span>
            )}
          </span>
        )}
      </label>
    );
  }
);
