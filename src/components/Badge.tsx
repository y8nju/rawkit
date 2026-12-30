import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type BadgeVariant =
  | 'default'
  | 'accent'
  | 'muted'
  | 'positive'
  | 'negative'
  | 'outline';

export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Applies tabular-nums styling (.font-num), ideal for D-Day or numeric tags. */
  numeric?: boolean;
  strikethrough?: boolean;
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    variant = 'default',
    size = 'md',
    numeric = false,
    strikethrough = false,
    dot = false,
    className,
    children,
    ...rest
  },
  ref
) {
  return (
    <span
      ref={ref}
      className={cn(
        'rawkit-badge',
        `rawkit-badge--${variant}`,
        `rawkit-badge--${size}`,
        numeric && 'font-num',
        strikethrough && 'rawkit-badge--strike',
        className
      )}
      {...rest}
    >
      {dot && <span className="rawkit-badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
});
