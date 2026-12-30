'use client';

import { useState, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'square' | 'circle';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  /** Text shown when there is no image (e.g. initials). */
  fallback?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
}

export function Avatar({
  src,
  alt = '',
  fallback,
  size = 'md',
  shape = 'square',
  className,
  ...rest
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <span
      className={cn(
        'rawkit-avatar',
        `rawkit-avatar--${size}`,
        shape === 'circle' && 'rawkit-avatar--circle',
        className
      )}
      role={showImage ? undefined : 'img'}
      aria-label={showImage ? undefined : alt || fallback}
      {...rest}
    >
      {showImage ? (
        <img
          className="rawkit-avatar-img"
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true">{fallback ?? '?'}</span>
      )}
    </span>
  );
}
