'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterNavigationGroupProps {
  id: string;
  title: string;
  links: FooterLink[];
}

/**
 * Responsive footer navigation column: always expanded on tablet/desktop (md+),
 * and an accessible collapsible accordion on mobile (< md).
 */
export function FooterNavigationGroup({ id, title, links }: FooterNavigationGroupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const listId = `footer-nav-${id}`;

  return (
    <div className="border-b border-white/10 md:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex min-h-[48px] w-full items-center justify-between py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] md:hidden"
      >
        <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DFC57B]">
          {title}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-[#DFC57B] transition-transform duration-200 motion-reduce:transition-none',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <h2 className="hidden font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DFC57B] md:block">
        {title}
      </h2>

      <ul
        id={listId}
        className={cn(
          'pb-3.5 md:mt-4 md:block md:space-y-2.5 md:pb-0',
          !isOpen && 'hidden'
        )}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-[14px] text-[#FAF8F2]/82 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline hover:decoration-[#C6A13B]/80 focus-visible:outline-2 focus-visible:outline-offset-2 md:min-h-0"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
