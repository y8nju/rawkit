'use client';

import { useCallback, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';
import { useDismiss } from '../utils/useDismiss.js';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() === startOfDay(b).getTime();
}

export function formatDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export interface CalendarProps {
  value?: Date | null;
  onSelect?: (date: Date) => void;
  min?: Date;
  max?: Date;
  /** Weekday headings starting Sunday. Defaults to Korean single characters. */
  weekdays?: readonly string[];
  prevMonthLabel?: string;
  nextMonthLabel?: string;
  className?: string;
}

export function Calendar({
  value,
  onSelect,
  min,
  max,
  weekdays = WEEKDAYS,
  prevMonthLabel = '이전 달',
  nextMonthLabel = '다음 달',
  className,
}: CalendarProps) {
  const today = startOfDay(new Date());
  const [view, setView] = useState(() => {
    const base = value ?? today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(year, month, i + 1)
    ),
  ];

  const move = (delta: number) =>
    setView(new Date(year, month + delta, 1));

  return (
    <div className={cn('rawkit-calendar', className)}>
      <div className="rawkit-calendar-head">
        <button
          type="button"
          className="rawkit-calendar-nav"
          aria-label={prevMonthLabel}
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <span className="rawkit-calendar-title font-num">
          {year}.{String(month + 1).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="rawkit-calendar-nav"
          aria-label={nextMonthLabel}
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
      <div className="rawkit-calendar-grid" role="grid">
        {weekdays.map((day) => (
          <span key={day} className="rawkit-calendar-weekday" aria-hidden="true">
            {day}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`empty-${i}`} />;
          const disabled =
            (min && startOfDay(date) < startOfDay(min)) ||
            (max && startOfDay(date) > startOfDay(max));
          const selected = value ? isSameDay(date, value) : false;
          return (
            <button
              key={date.getTime()}
              type="button"
              disabled={Boolean(disabled)}
              aria-pressed={selected}
              aria-label={formatDate(date)}
              className={cn(
                'rawkit-calendar-day',
                'font-num',
                isSameDay(date, today) && 'rawkit-calendar-day--today',
                selected && 'rawkit-calendar-day--selected'
              )}
              onClick={() => onSelect?.(date)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  min?: Date;
  max?: Date;
  label?: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  clearable?: boolean;
  clearLabel?: string;
  /** Weekday headings starting Sunday, forwarded to Calendar. */
  weekdays?: readonly string[];
  prevMonthLabel?: string;
  nextMonthLabel?: string;
  className?: string;
  containerClassName?: string;
}

export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  label,
  placeholder = '날짜 선택',
  disabled = false,
  clearable = false,
  clearLabel = '날짜 지우기',
  weekdays,
  prevMonthLabel,
  nextMonthLabel,
  className,
  containerClassName,
}: DatePickerProps) {
  const inputId = useId();
  const [internal, setInternal] = useState<Date | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const current = value !== undefined ? value : internal;
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, rootRef, close);

  const commit = (date: Date | null) => {
    if (value === undefined) setInternal(date);
    onValueChange?.(date);
  };

  const field = (
    <div ref={rootRef} className={cn('rawkit-datepicker', className)}>
      <button
        type="button"
        id={inputId}
        className={cn(
          'rawkit-input',
          'rawkit-input--md',
          'rawkit-datepicker-trigger',
          !current && 'rawkit-datepicker-trigger--placeholder'
        )}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-num">
          {current ? formatDate(current) : placeholder}
        </span>
        <span aria-hidden="true">▾</span>
      </button>
      {clearable && current && !disabled && (
        <button
          type="button"
          className="rawkit-datepicker-clear"
          aria-label={clearLabel}
          onClick={() => commit(null)}
        >
          ×
        </button>
      )}
      {open && (
        <div className="rawkit-datepicker-panel" role="dialog">
          <Calendar
            value={current}
            min={min}
            max={max}
            weekdays={weekdays}
            prevMonthLabel={prevMonthLabel}
            nextMonthLabel={nextMonthLabel}
            onSelect={(date) => {
              commit(date);
              close();
            }}
          />
        </div>
      )}
    </div>
  );

  if (!label) return field;

  return (
    <div className={cn('rawkit-field', containerClassName)}>
      <label htmlFor={inputId} className="rawkit-field-label">
        {label}
      </label>
      {field}
    </div>
  );
}
