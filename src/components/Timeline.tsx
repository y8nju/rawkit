'use client';

import type { ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type TimelineTone = 'default' | 'positive' | 'negative' | 'muted';

export interface TimelineItem {
  key: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  tone?: TimelineTone;
}

export interface TimelineProps {
  items: readonly TimelineItem[];
  className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <ol className={cn('rawkit-timeline', className)}>
      {items.map((item) => (
        <li key={item.key} className="rawkit-timeline-item">
          <span
            className={cn(
              'rawkit-timeline-dot',
              `rawkit-timeline-dot--${item.tone ?? 'default'}`
            )}
            aria-hidden="true"
          />
          <div className="rawkit-timeline-body">
            <div className="rawkit-timeline-head">
              <span className="rawkit-timeline-title">{item.title}</span>
              {item.time && (
                <span className="rawkit-timeline-time font-num">{item.time}</span>
              )}
            </div>
            {item.description && (
              <p className="rawkit-timeline-description">{item.description}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
