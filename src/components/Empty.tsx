'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface EmptyProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

export function Empty({
  title = '데이터가 없습니다',
  description,
  icon,
  action,
  className,
  ...rest
}: EmptyProps) {
  return (
    <div className={cn('rawkit-empty', className)} {...rest}>
      <div className="rawkit-empty-icon" aria-hidden="true">
        {icon ?? '∅'}
      </div>
      <div className="rawkit-empty-title">{title}</div>
      {description && <p className="rawkit-empty-description">{description}</p>}
      {action && <div className="rawkit-empty-action">{action}</div>}
    </div>
  );
}
