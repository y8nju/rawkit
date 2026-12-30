'use client';

import { useId, useState, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type RadioGroupSize = 'sm' | 'md';

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: readonly RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  label?: ReactNode;
  size?: RadioGroupSize;
  orientation?: 'vertical' | 'horizontal';
  disabled?: boolean;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  label,
  size = 'md',
  orientation = 'vertical',
  disabled = false,
  className,
}: RadioGroupProps) {
  const autoName = useId();
  const groupName = name ?? autoName;
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <fieldset
      className={cn('rawkit-radio-group', className)}
      disabled={disabled}
    >
      {label && <legend className="rawkit-field-label">{label}</legend>}
      <div
        className={cn(
          'rawkit-radio-list',
          orientation === 'horizontal' && 'rawkit-radio-list--horizontal'
        )}
        role="radiogroup"
      >
        {options.map((option) => {
          const optionDisabled = disabled || option.disabled;
          return (
            <label
              key={option.value}
              className={cn(
                'rawkit-radio',
                `rawkit-radio--${size}`,
                optionDisabled && 'rawkit-radio--disabled'
              )}
            >
              <input
                type="radio"
                className="rawkit-radio-input"
                name={groupName}
                value={option.value}
                checked={current === option.value}
                disabled={optionDisabled}
                onChange={() => select(option.value)}
              />
              <span className="rawkit-radio-control" aria-hidden="true" />
              <span className="rawkit-radio-text">
                <span className="rawkit-radio-label">{option.label}</span>
                {option.description && (
                  <span className="rawkit-radio-description">
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
