'use client';

import {
  forwardRef,
  useId,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn.js';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  size?: TextareaSize;
  containerClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      helperText,
      error,
      size = 'md',
      containerClassName,
      className,
      id,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const textareaId = id ?? autoId;
    const helperId = helperText ? `${textareaId}-helper` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;
    const describedBy =
      [errorId, helperId].filter(Boolean).join(' ') || undefined;

    const textareaNode = (
      <textarea
        ref={ref}
        id={textareaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'rawkit-textarea',
          `rawkit-textarea--${size}`,
          Boolean(error) && 'rawkit-textarea--invalid',
          className
        )}
        {...rest}
      />
    );

    if (!label && !helperText && !error) return textareaNode;

    return (
      <div className={cn('rawkit-field', containerClassName)}>
        {label && (
          <label htmlFor={textareaId} className="rawkit-field-label">
            {label}
          </label>
        )}
        {textareaNode}
        {error ? (
          <p id={errorId} role="alert" className="rawkit-field-error">
            {error}
          </p>
        ) : (
          helperText && (
            <p id={helperId} className="rawkit-field-helper">
              {helperText}
            </p>
          )
        )}
      </div>
    );
  }
);
