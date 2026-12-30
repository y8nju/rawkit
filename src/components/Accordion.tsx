'use client';

import { useId, useState, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export interface AccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: readonly AccordionItem[];
  /** 'single' keeps one panel open; 'multiple' allows several. */
  type?: 'single' | 'multiple';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
}

export function Accordion({
  items,
  type = 'single',
  value,
  defaultValue = [],
  onValueChange,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const open = value ?? internal;

  const toggle = (itemValue: string) => {
    const isOpen = open.includes(itemValue);
    const next =
      type === 'single'
        ? isOpen
          ? []
          : [itemValue]
        : isOpen
          ? open.filter((v) => v !== itemValue)
          : [...open, itemValue];
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div className={cn('rawkit-accordion', className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.value);
        const panelId = `${baseId}-${item.value}-panel`;
        const buttonId = `${baseId}-${item.value}-button`;
        return (
          <div
            key={item.value}
            className={cn(
              'rawkit-accordion-item',
              isOpen && 'rawkit-accordion-item--open'
            )}
          >
            <h3 className="rawkit-accordion-heading">
              <button
                type="button"
                id={buttonId}
                className="rawkit-accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.value)}
              >
                <span>{item.title}</span>
                <span className="rawkit-accordion-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="rawkit-accordion-panel"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
