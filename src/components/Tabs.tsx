'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cn } from '../utils/cn.js';

export type TabsVariant = 'segmented' | 'underline';

interface TabsContextValue {
  value: string;
  setValue: (next: string) => void;
  variant: TabsVariant;
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(componentName: string): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error(`${componentName} must be used within <Tabs>.`);
  }
  return ctx;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
}

export function Tabs({
  value,
  defaultValue = '',
  onValueChange,
  variant = 'segmented',
  className,
  children,
  ...rest
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const baseId = useId();
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const setValue = useCallback(
    (next: string) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );

  const ctx = useMemo<TabsContextValue>(
    () => ({ value: currentValue, setValue, variant, baseId }),
    [currentValue, setValue, variant, baseId]
  );

  return (
    <TabsContext.Provider value={ctx}>
      <div className={cn('rawkit-tabs', className)} {...rest}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  variant?: TabsVariant;
}

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  function TabsList({ variant: variantProp, className, onKeyDown, ...rest }, ref) {
    const ctx = useTabsContext('TabsList');
    const variant = variantProp ?? ctx.variant;

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;

      const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (!keys.includes(e.key)) return;

      const tabs = Array.from(
        e.currentTarget.querySelectorAll<HTMLButtonElement>(
          '[role="tab"]:not(:disabled)'
        )
      );
      if (tabs.length === 0) return;

      const currentIndex = tabs.findIndex(
        (tab) => tab === document.activeElement
      );
      let nextIndex = currentIndex;

      if (e.key === 'ArrowRight') {
        nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex =
          currentIndex <= 0 ? tabs.length - 1 : currentIndex - 1;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      const target = tabs[nextIndex];
      if (target) {
        e.preventDefault();
        target.focus();
        target.click();
      }
    };

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        className={cn(
          'rawkit-tabs-list',
          `rawkit-tabs-list--${variant}`,
          className
        )}
        {...rest}
      />
    );
  }
);

export interface TabsTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ value, className, onClick, ...rest }, ref) {
    const ctx = useTabsContext('TabsTrigger');
    const isSelected = ctx.value === value;
    const triggerId = `${ctx.baseId}-tab-${value}`;
    const panelId = `${ctx.baseId}-panel-${value}`;

    return (
      <button
        ref={ref}
        id={triggerId}
        type="button"
        role="tab"
        aria-selected={isSelected}
        aria-controls={panelId}
        tabIndex={isSelected ? 0 : -1}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) {
            ctx.setValue(value);
          }
        }}
        className={cn('rawkit-tab-trigger', className)}
        {...rest}
      />
    );
  }
);

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  forceMount?: boolean;
}

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  function TabsContent(
    { value, forceMount = false, className, children, ...rest },
    ref
  ) {
    const ctx = useTabsContext('TabsContent');
    const isSelected = ctx.value === value;

    if (!isSelected && !forceMount) {
      return null;
    }

    const triggerId = `${ctx.baseId}-tab-${value}`;
    const panelId = `${ctx.baseId}-panel-${value}`;

    return (
      <div
        ref={ref}
        id={panelId}
        role="tabpanel"
        aria-labelledby={triggerId}
        hidden={!isSelected}
        tabIndex={0}
        className={cn('rawkit-tabs-content', className)}
        {...rest}
      >
        {children}
      </div>
    );
  }
);
