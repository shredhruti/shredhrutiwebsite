import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  optional = false,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={id} className="block text-sm font-semibold text-[var(--text-primary)]">
        <span>{label}</span>
        {required ? (
          <span className="ml-1 text-[var(--text-accent)]" aria-hidden="true">
            *
          </span>
        ) : null}
        {optional ? (
          <span className="ml-1.5 text-xs font-normal text-[var(--text-muted)]">(Optional)</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[#8B2626]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inputBaseClasses =
  'w-full rounded-[var(--radius-md)] border border-[var(--border-default)] bg-white px-4 py-3 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--border-focus)] focus:outline-none';
