import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  inverse?: boolean;
  className?: string;
  children?: ReactNode;
}

export function Heading({
  eyebrow,
  title,
  description,
  as = 'h2',
  align = 'left',
  inverse = false,
  className,
  children,
}: HeadingProps) {
  const Tag = as;
  const headingClass = as === 'h1' ? 'text-h1' : as === 'h2' ? 'text-h2' : 'text-h3';

  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl',
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'mb-3 text-xs font-semibold uppercase tracking-[0.18em]',
            inverse ? 'text-[var(--brand-gold-light)]' : 'text-[var(--text-accent)]'
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          'font-editorial',
          headingClass,
          inverse ? 'text-white' : 'text-[var(--text-heading)]'
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            'mt-4 text-lead',
            inverse ? 'text-white/85' : 'text-[var(--text-secondary)]'
          )}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
