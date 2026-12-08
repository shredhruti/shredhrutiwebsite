'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { headerNavigation } from '@/data/navigation';
import { siteConfig } from '@/config/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileOpen = useRef(false);

  // Close menus on route change (e.g. browser back/forward)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenDropdown(null);
    setMobileOpen(false);
  }

  // Restore focus when mobile drawer closes
  useEffect(() => {
    if (mobileOpen) {
      wasMobileOpen.current = true;
      closeButtonRef.current?.focus();
    } else if (wasMobileOpen.current) {
      wasMobileOpen.current = false;
      mobileToggleRef.current?.focus();
    }
  }, [mobileOpen]);

  // Escape & outside click handling
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-default)] bg-white/95 backdrop-blur-sm">
        <Container wide>
          <div className="flex h-[78px] items-center justify-between gap-2 min-[375px]:h-[84px] sm:h-[88px] sm:gap-3 lg:h-24">
            <BrandLogo className="min-w-0 shrink-0" />

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden items-center lg:flex lg:gap-5 xl:gap-7"
          >
            {headerNavigation.map((item) => {
              const active = isRouteActive(item.href);
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'whitespace-nowrap py-2 text-[14px] font-medium transition-colors xl:text-[15px]',
                      active
                        ? 'text-[var(--brand-primary)] underline decoration-[var(--brand-gold)] decoration-2 underline-offset-8'
                        : 'text-[var(--text-primary)] hover:text-[var(--brand-secondary)]'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={cn(
                      'inline-flex items-center gap-1 whitespace-nowrap py-2 text-[14px] font-medium transition-colors xl:text-[15px]',
                      active
                        ? 'text-[var(--brand-primary)] underline decoration-[var(--brand-gold)] decoration-2 underline-offset-8'
                        : 'text-[var(--text-primary)] hover:text-[var(--brand-secondary)]'
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 transition-transform duration-150',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>

                  {isOpen ? (
                    <div
                      className={cn(
                        'absolute left-0 top-full pt-2',
                        item.label === 'Services' ? 'w-[540px] -left-24' : 'w-72'
                      )}
                    >
                      <div className="rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-3 shadow-[var(--shadow-md)]">
                        <div
                          className={cn(
                            'grid gap-1',
                            item.label === 'Services' ? 'grid-cols-2' : 'grid-cols-1'
                          )}
                        >
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={cn(
                                'rounded-[var(--radius-md)] p-2.5 transition-colors hover:bg-[var(--background-warm)]',
                                pathname === child.href && 'bg-[var(--background-soft)]'
                              )}
                            >
                              <div className="text-sm font-semibold text-[var(--brand-primary)]">
                                {child.label}
                              </div>
                              {child.description ? (
                                <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-secondary)]">
                                  {child.description}
                                </p>
                              ) : null}
                            </Link>
                          ))}
                        </div>
                        {item.label === 'Services' ? (
                          <div className="mt-2 border-t border-[var(--border-default)] pt-2">
                            <Link
                              href="/services"
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-[var(--radius-md)] px-2.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-secondary)] hover:bg-[var(--background-warm)]"
                            >
                              View All 9 Services →
                            </Link>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href="/request-a-quote" variant="primary" className="min-h-[44px] px-5 py-2.5 text-sm">
                Request a Quote
              </Button>
            </div>

            <button
              ref={mobileToggleRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] text-[var(--brand-primary)] transition-colors hover:bg-[var(--background-warm)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer rendered outside <header> so backdrop-filter never clips fixed positioning */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
          className="fixed inset-0 z-50 flex h-[100dvh] justify-end bg-black/45 lg:hidden"
        >
          <div className="flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border-default)] px-4 sm:h-20 sm:px-5">
              <BrandLogo />
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] text-[var(--brand-primary)] hover:bg-[var(--background-warm)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Menu" className="flex-1 space-y-1 px-5 py-6">
              {headerNavigation.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.label;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'block rounded-[var(--radius-md)] px-3 py-3 text-base font-medium',
                        isRouteActive(item.href)
                          ? 'bg-[var(--background-soft)] text-[var(--brand-primary)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--background-warm)]'
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="rounded-[var(--radius-md)]">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      className="flex w-full items-center justify-between rounded-[var(--radius-md)] px-3 py-3 text-left text-base font-medium text-[var(--text-primary)] hover:bg-[var(--background-warm)]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'h-4 w-4 transition-transform duration-150',
                          isExpanded && 'rotate-180'
                        )}
                      />
                    </button>
                    {isExpanded ? (
                      <div className="ml-3 space-y-1 border-l border-[var(--border-default)] pl-3 pt-1 pb-2">
                        {item.label === 'Services' ? (
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-[var(--brand-primary)] hover:bg-[var(--background-warm)]"
                          >
                            All Services Overview
                          </Link>
                        ) : null}
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--background-warm)] hover:text-[var(--brand-primary)]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>

            <div className="border-t border-[var(--border-default)] bg-[var(--background-warm)] p-5">
              <Button
                href="/request-a-quote"
                variant="primary"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Request a Quote
              </Button>
              <div className="mt-4 space-y-1 text-sm text-[var(--text-secondary)]">
                <a href={siteConfig.phoneHref} className="block font-medium text-[var(--brand-primary)]">
                  {siteConfig.phoneDisplay}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="block hover:underline">
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
