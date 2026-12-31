'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type ToastTone = 'default' | 'neutral' | 'positive' | 'warning' | 'error';
export type ToastPosition =
  | 'bottom-center'
  | 'bottom-right'
  | 'top-center'
  | 'top-right';

export interface ToastProps {
  message: ReactNode;
  title?: ReactNode;
  tone?: ToastTone;
  action?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
}

export function Toast({
  message,
  title,
  tone = 'default',
  action,
  onClose,
  closeLabel = '알림 닫기',
  className,
}: ToastProps) {
  const isUrgent = tone === 'error' || tone === 'warning';

  return (
    <div
      role={isUrgent ? 'alert' : 'status'}
      aria-live={isUrgent ? 'assertive' : 'polite'}
      aria-atomic="true"
      className={cn('rawkit-toast', `rawkit-toast--${tone}`, className)}
    >
      <div className="rawkit-toast-content">
        {title && <div className="rawkit-toast-title">{title}</div>}
        <div>{message}</div>
      </div>
      {action}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="rawkit-toast-close"
          aria-label={closeLabel}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}

export interface ToastOptions {
  message: ReactNode;
  title?: ReactNode;
  tone?: ToastTone;
  /** Duration in milliseconds before auto-dismiss. Set 0 to persist. Default: 3200. */
  duration?: number;
  action?: ReactNode;
  /** Close button label for this toast. Overrides the provider default. */
  closeLabel?: string;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  toasts: readonly ToastItem[];
  toast: (options: ToastOptions | string) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
  defaultDuration?: number;
  maxToasts?: number;
  /** Default close button label for toasts without their own closeLabel. */
  closeLabel?: string;
}

export function ToastProvider({
  children,
  position = 'bottom-center',
  defaultDuration = 3200,
  maxToasts = 4,
  closeLabel = '알림 닫기',
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map()
  );
  const seqRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const toast = useCallback(
    (input: ToastOptions | string): string => {
      const options: ToastOptions =
        typeof input === 'string' ? { message: input } : input;
      const id = `rawkit-toast-${++seqRef.current}`;
      const duration = options.duration ?? defaultDuration;

      setToasts((prev) => {
        const next = [...prev, { ...options, id }];
        if (next.length <= maxToasts) return next;
        const removed = next.slice(0, next.length - maxToasts);
        removed.forEach((item) => {
          const timer = timersRef.current.get(item.id);
          if (timer) {
            clearTimeout(timer);
            timersRef.current.delete(item.id);
          }
        });
        return next.slice(next.length - maxToasts);
      });

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [defaultDuration, dismiss, maxToasts]
  );

  const value = useMemo<ToastContextValue>(
    () => ({ toasts, toast, dismiss, clear }),
    [toasts, toast, dismiss, clear]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toasts.length > 0 && (
        <div
          className={cn(
            'rawkit-toast-viewport',
            `rawkit-toast-viewport--${position}`
          )}
        >
          {toasts.map((item) => (
            <Toast
              key={item.id}
              title={item.title}
              message={item.message}
              tone={item.tone}
              action={item.action}
              closeLabel={item.closeLabel ?? closeLabel}
              onClose={() => dismiss(item.id)}
            />
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider.');
  }
  return ctx;
}
