'use client';

import { Children, isValidElement, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';
import { Avatar, type AvatarSize } from './Avatar.js';

export interface AvatarGroupProps {
  children: ReactNode;
  /** Maximum avatars shown before a "+N" overflow chip. */
  max?: number;
  size?: AvatarSize;
  /** Overflow chip label: a function, or a template containing "{count}". */
  overflowLabel?: string | ((count: number) => string);
  className?: string;
}

export type AvatarGroupOverflowLabel = NonNullable<
  AvatarGroupProps['overflowLabel']
>;

export function AvatarGroup({
  children,
  max,
  size = 'md',
  overflowLabel = (count: number) => `외 ${count}명`,
  className,
}: AvatarGroupProps) {
  const items = Children.toArray(children).filter(isValidElement);
  const visible = max !== undefined ? items.slice(0, max) : items;
  const overflow = items.length - visible.length;

  return (
    <span className={cn('rawkit-avatar-group', className)}>
      {visible}
      {overflow > 0 && (
        <Avatar
          size={size}
          fallback={`+${overflow}`}
          alt={
            typeof overflowLabel === 'function'
              ? overflowLabel(overflow)
              : overflowLabel.replace('{count}', String(overflow))
          }
        />
      )}
    </span>
  );
}
