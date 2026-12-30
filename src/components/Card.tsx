import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type CardVariant = 'default' | 'sm' | 'box' | 'muted';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = 'default', padding = 'md', className, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'rawkit-card',
        variant !== 'default' && `rawkit-card--${variant}`,
        `rawkit-card--pad-${padding}`,
        className
      )}
      {...rest}
    />
  );
});

export const CardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function CardHeader({ className, ...rest }, ref) {
  return (
    <div ref={ref} className={cn('rawkit-card-header', className)} {...rest} />
  );
});

export const CardEyebrow = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function CardEyebrow({ className, ...rest }, ref) {
  return (
    <div ref={ref} className={cn('rawkit-card-eyebrow', className)} {...rest} />
  );
});

export const CardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(function CardTitle({ className, ...rest }, ref) {
  return (
    <h3 ref={ref} className={cn('rawkit-card-title', className)} {...rest} />
  );
});

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(function CardDescription({ className, ...rest }, ref) {
  return (
    <p
      ref={ref}
      className={cn('rawkit-card-description', className)}
      {...rest}
    />
  );
});

export const CardContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function CardContent({ className, ...rest }, ref) {
  return (
    <div ref={ref} className={cn('rawkit-card-content', className)} {...rest} />
  );
});

export const CardFooter = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function CardFooter({ className, ...rest }, ref) {
  return (
    <div ref={ref} className={cn('rawkit-card-footer', className)} {...rest} />
  );
});
