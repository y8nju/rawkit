'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
}

export function Kbd({ className, children, ...rest }: KbdProps) {
  return (
    <kbd className={cn('rawkit-kbd', className)} {...rest}>
      {children}
    </kbd>
  );
}
