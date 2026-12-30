'use client';

import {
  forwardRef,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'role' | 'aria-checked' | 'onChange'
  > {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  size?: SwitchSize;
  containerClassName?: string;
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch(
    {
      id,
      checked,
      defaultChecked = false,
      onCheckedChange,
      label,
      description,
      size = 'md',
      disabled,
      className,
      containerClassName,
      onClick,
      ...rest
    },
    ref
  ) {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    const autoId = useId();
    const switchId = id ?? autoId;
    const labelId = label ? `${switchId}-label` : undefined;
    const descId = description ? `${switchId}-desc` : undefined;

    const toggle = () => {
      if (disabled) return;
      const next = !isChecked;
      if (!isControlled) {
        setInternalChecked(next);
      }
      onCheckedChange?.(next);
    };

    const switchButton = (
      <button
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-labelledby={labelId}
        aria-describedby={descId}
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) {
            toggle();
          }
        }}
        className={cn('rawkit-switch', `rawkit-switch--${size}`, className)}
        {...rest}
      >
        <span className="rawkit-switch-thumb" aria-hidden="true" />
      </button>
    );

    if (!label && !description) {
      return switchButton;
    }

    return (
      <div
        className={cn(
          'rawkit-switch-field',
          disabled && 'rawkit-switch-field--disabled',
          containerClassName
        )}
      >
        {switchButton}
        <label htmlFor={switchId} className="rawkit-switch-text">
          {label && (
            <span id={labelId} className="rawkit-switch-label">
              {label}
            </span>
          )}
          {description && (
            <span id={descId} className="rawkit-switch-description">
              {description}
            </span>
          )}
        </label>
      </div>
    );
  }
);
