import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type SkeletonVariant = 'rect' | 'text' | 'circle';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  /** Renders a vertical stack of text lines (last line shortened to 72%). */
  lines?: number;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton(
    { variant = 'rect', width, height, lines, style, className, ...rest },
    ref
  ) {
    if (lines && lines > 1) {
      return (
        <div
          ref={ref}
          aria-busy="true"
          aria-hidden="true"
          className={cn('rawkit-skeleton-stack', className)}
          {...rest}
        >
          {Array.from({ length: lines }, (_, index) => (
            <span
              key={index}
              className="rawkit-skeleton rawkit-skeleton--text"
              style={{
                width: index === lines - 1 ? '72%' : width ?? '100%',
                height,
              }}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-busy="true"
        aria-hidden="true"
        className={cn('rawkit-skeleton', `rawkit-skeleton--${variant}`, className)}
        style={{ width, height, ...style }}
        {...rest}
      />
    );
  }
);
