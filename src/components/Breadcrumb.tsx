'use client';

import type { ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  separator?: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function Breadcrumb({
  items,
  separator = '/',
  ariaLabel = 'breadcrumb',
  className,
}: BreadcrumbProps) {
  return (
    <nav className={cn('rawkit-breadcrumb', className)} aria-label={ariaLabel}>
      <ol className="rawkit-breadcrumb-list">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="rawkit-breadcrumb-item">
              {item.href && !isLast ? (
                <a className="rawkit-breadcrumb-link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span
                  className={cn(
                    'rawkit-breadcrumb-current',
                    !isLast && 'rawkit-breadcrumb-link'
                  )}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="rawkit-breadcrumb-separator" aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
