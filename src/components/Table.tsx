import {
  forwardRef,
  type HTMLAttributes,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn.js';

export type TableCellAlign = 'left' | 'center' | 'right';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Wraps the table with rawkit bordered surface card styling. Defaults to true. */
  framed?: boolean;
  wrapperClassName?: string;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { framed = true, wrapperClassName, className, ...rest },
  ref
) {
  return (
    <div
      className={cn(
        'rawkit-table-container',
        framed && 'rawkit-table-container--framed',
        wrapperClassName
      )}
    >
      <table ref={ref} className={cn('rawkit-table', className)} {...rest} />
    </div>
  );
});

export const TableHeader = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(function TableHeader({ className, ...rest }, ref) {
  return (
    <thead
      ref={ref}
      className={cn('rawkit-table-header', className)}
      {...rest}
    />
  );
});

export const TableBody = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(function TableBody({ className, ...rest }, ref) {
  return (
    <tbody ref={ref} className={cn('rawkit-table-body', className)} {...rest} />
  );
});

export const TableFooter = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(function TableFooter({ className, ...rest }, ref) {
  return (
    <tfoot
      ref={ref}
      className={cn('rawkit-table-footer', className)}
      {...rest}
    />
  );
});

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  muted?: boolean;
}

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  function TableRow({ muted = false, className, ...rest }, ref) {
    return (
      <tr
        ref={ref}
        className={cn(muted && 'rawkit-table-row--muted', className)}
        {...rest}
      />
    );
  }
);

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  align?: TableCellAlign;
  numeric?: boolean;
}

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
  function TableHead(
    { align = 'left', numeric = false, className, ...rest },
    ref
  ) {
    return (
      <th
        ref={ref}
        className={cn(
          'rawkit-table-head',
          `rawkit-align-${align}`,
          numeric && 'font-num',
          className
        )}
        {...rest}
      />
    );
  }
);

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  align?: TableCellAlign;
  numeric?: boolean;
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell(
    { align = 'left', numeric = false, className, ...rest },
    ref
  ) {
    return (
      <td
        ref={ref}
        className={cn(
          'rawkit-table-cell',
          `rawkit-align-${align}`,
          numeric && 'font-num',
          className
        )}
        {...rest}
      />
    );
  }
);

export const TableCaption = forwardRef<
  HTMLTableCaptionElement,
  HTMLAttributes<HTMLTableCaptionElement>
>(function TableCaption({ className, ...rest }, ref) {
  return (
    <caption
      ref={ref}
      className={cn('rawkit-table-caption', className)}
      {...rest}
    />
  );
});

export interface TableEmptyProps extends TdHTMLAttributes<HTMLTableCellElement> {
  colSpan: number;
}

export function TableEmpty({
  colSpan,
  className,
  children = '표시할 항목이 없습니다.',
  ...rest
}: TableEmptyProps) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className={cn('rawkit-table-empty', className)}
        {...rest}
      >
        {children}
      </td>
    </tr>
  );
}
