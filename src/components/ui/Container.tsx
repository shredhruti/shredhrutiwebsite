import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}

export function Container({ children, className, wide = false }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12',
        wide ? 'max-w-[1440px]' : 'max-w-[1280px]',
        className
      )}
    >
      {children}
    </div>
  );
}
