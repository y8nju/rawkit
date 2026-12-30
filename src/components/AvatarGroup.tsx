'use client';

import { Children, isValidElement, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';
import { Avatar, type AvatarSize } from './Avatar.js';

export interface AvatarGroupProps {
  children: ReactNode;
  /** Maximum avatars shown before a "+N" overflow chip. */
  max?: number;
  size?: AvatarSize;
  className?: string;
}

export function AvatarGroup({
  children,
  max,
  size = 'md',
  className,
}: AvatarGroupProps) {
  const items = Children.toArray(children).filter(isValidElement);
  const visible = max !== undefined ? items.slice(0, max) : items;
  const overflow = items.length - visible.length;

  return (
    <span className={cn('rawkit-avatar-group', className)}>
      {visible}
      {overflow > 0 && (
        <Avatar size={size} fallback={`+${overflow}`} alt={`외 ${overflow}명`} />
      )}
    </span>
  );
}
