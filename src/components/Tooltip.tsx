'use client';

import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  side?: TooltipSide;
  /** Hover delay in ms. Defaults to 300. */
  delay?: number;
  children: ReactElement;
  className?: string;
}

export function Tooltip({
  content,
  side = 'top',
  delay = 300,
  children,
  className,
}: TooltipProps) {
  const tooltipId = useId();
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const show = (immediate: boolean) => {
    if (timer.current) clearTimeout(timer.current);
    if (immediate || delay <= 0) {
      setVisible(true);
    } else {
      timer.current = setTimeout(() => setVisible(true), delay);
    }
  };

  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    setVisible(false);
  };

  const child = cloneElement(children, {
    'aria-describedby': visible ? tooltipId : undefined,
  } as Partial<unknown> & Record<string, unknown>);

  return (
    <span
      className="rawkit-tooltip-wrap"
      onMouseEnter={() => show(false)}
      onMouseLeave={hide}
      onFocus={() => show(true)}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === 'Escape') hide();
      }}
    >
      {child}
      {visible && (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn('rawkit-tooltip', `rawkit-tooltip--${side}`, className)}
        >
          {content}
        </span>
      )}
    </span>
  );
}
