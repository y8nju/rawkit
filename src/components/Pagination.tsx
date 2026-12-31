'use client';

import { cn } from '../utils/cn.js';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Pages shown on each side of the current page. Defaults to 1. */
  siblingCount?: number;
  ariaLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  /** Page button label: a function, or a template containing "{page}". */
  pageLabel?: string | ((page: number) => string);
  className?: string;
}

export type PaginationPageLabel = NonNullable<PaginationProps['pageLabel']>;

function resolvePageLabel(label: PaginationPageLabel, page: number): string {
  return typeof label === 'function'
    ? label(page)
    : label.replace('{page}', String(page));
}

function pageRange(
  page: number,
  totalPages: number,
  siblingCount: number
): (number | 'ellipsis')[] {
  const totalSlots = siblingCount * 2 + 5;
  if (totalPages <= totalSlots) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, totalPages);
  const pages: (number | 'ellipsis')[] = [1];
  if (left > 2) pages.push('ellipsis');
  for (let p = Math.max(left, 2); p <= Math.min(right, totalPages - 1); p++) {
    pages.push(p);
  }
  if (right < totalPages - 1) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  ariaLabel = '페이지',
  prevLabel = '이전 페이지',
  nextLabel = '다음 페이지',
  pageLabel = (page: number) => `${page} 페이지`,
  className,
}: PaginationProps) {
  if (totalPages < 1) return null;
  const current = Math.min(Math.max(page, 1), totalPages);

  return (
    <nav className={cn('rawkit-pagination', className)} aria-label={ariaLabel}>
      <button
        type="button"
        className="rawkit-pagination-btn"
        disabled={current <= 1}
        onClick={() => onPageChange(current - 1)}
        aria-label={prevLabel}
      >
        ‹
      </button>
      {pageRange(current, totalPages, siblingCount).map((item, i) =>
        item === 'ellipsis' ? (
          <span
            key={`ellipsis-${i}`}
            className="rawkit-pagination-ellipsis"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={cn(
              'rawkit-pagination-btn',
              'font-num',
              item === current && 'rawkit-pagination-btn--current'
            )}
            aria-current={item === current ? 'page' : undefined}
            aria-label={resolvePageLabel(pageLabel, item)}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        )
      )}
      <button
        type="button"
        className="rawkit-pagination-btn"
        disabled={current >= totalPages}
        onClick={() => onPageChange(current + 1)}
        aria-label={nextLabel}
      >
        ›
      </button>
    </nav>
  );
}
