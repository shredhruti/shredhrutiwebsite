import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'inverse' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-secondary)] border border-transparent shadow-sm',
  secondary:
    'bg-transparent text-[var(--brand-primary)] border border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white',
  accent:
    'bg-[var(--brand-gold)] text-[var(--text-primary)] hover:bg-[var(--brand-gold-light)] border border-transparent font-semibold',
  inverse:
    'bg-white text-[var(--brand-primary)] hover:bg-[var(--background-warm)] border border-transparent',
  ghost:
    'bg-transparent text-white border border-white/40 hover:bg-white/10 hover:border-white',
};

const baseClasses =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 py-3 text-[15px] font-semibold tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-50';

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', children, className } = props;
  const classes = cn(baseClasses, variantClasses[variant], className);

  if (typeof props.href === 'string') {
    if (props.external) {
      return (
        <a href={props.href} className={classes} rel="noopener noreferrer" onClick={props.onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    );
  }

  const buttonProps: ButtonHTMLAttributes<HTMLButtonElement> = { ...props };
  delete (buttonProps as Record<string, unknown>).variant;
  delete (buttonProps as Record<string, unknown>).className;
  delete (buttonProps as Record<string, unknown>).href;
  delete (buttonProps as Record<string, unknown>).children;

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
