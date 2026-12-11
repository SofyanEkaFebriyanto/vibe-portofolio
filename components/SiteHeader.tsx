'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { CloseIcon, MenuIcon } from './icons';

const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Notes', href: '/notes' },
  { label: 'Projects', href: '/projects' },
  { label: 'Now', href: '/now' },
  { label: 'Contact', href: '/contact' }
];

const isActive = (pathname: string, href: string) =>
  pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? '/';
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="border-b border-border bg-bg">
      <div className="container-page flex items-center justify-between gap-4 py-3 md:py-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-heading text-base tracking-tight md:text-lg"
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          Sofyan Eka Febriyanto
          <span aria-hidden="true" className="ml-2 h-2 w-2 rotate-45 bg-accent" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded-control px-3 text-sm transition duration-fast ease-expo hover:text-text ${
                  active
                    ? 'font-semibold text-text underline decoration-accent decoration-2 underline-offset-8'
                    : 'text-muted'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-borderStrong transition duration-fast ease-expo hover:border-accent hover:text-accent active:scale-[0.97]"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-border md:hidden"
          >
            <div className="container-page divide-y divide-border py-2">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-11 items-center text-base ${
                      active ? 'font-semibold text-text' : 'text-muted'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-3 h-2 w-2 rotate-45 ${active ? 'bg-accent' : 'bg-border'}`}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
