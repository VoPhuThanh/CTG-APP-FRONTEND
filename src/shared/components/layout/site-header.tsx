'use client';

import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

import { Link, usePathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { cn } from '@/shared/lib/utils';
import { FlagIcon } from '../ui/flag-icon';

const navigationItems = [
  {
    href: '/clubs',
    labelKey: 'clubs',
  },
  {
    href: '/services',
    labelKey: 'services',
  },
  {
    href: '/memberships',
    labelKey: 'memberships',
  },
  {
    href: '/news',
    labelKey: 'posts',
  },
  {
    href: '/citireward',
    labelKey: 'citireward',
  },
] as const;

function isNavigationItemActive(pathname: string, href: string): boolean {
  // Prevent "/" from matching every route.
  if (href === '/') {
    return pathname === '/';
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const tNav = useTranslations('nav');
  const tLanguage = useTranslations('language');
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

  const languageMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node)
      ) {
        setIsLanguageMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex h-18 w-full max-w-330 items-center justify-between px-4 sm:px-6 xl:px-8">
        <Link
          href="/"
          className="block shrink-0 xl:ml-16"
          aria-label="Go to homepage"
          onClick={() => {
            setIsMenuOpen(false);
          }}
        >
          <Image
            src="/images/header/logo.png"
            alt="CITIGYM"
            width={180}
            height={48}
            priority
            className="h-4 w-auto object-contain sm:h-5"
          />
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-1 xl:flex">
            {navigationItems.map((item) => {
              const isActive = isNavigationItemActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    setIsMenuOpen(false);
                  }}
                  className={cn(
                    'rounded-md px-3 py-3 text-[16px] font-bold uppercase leading-6 transition-colors',
                    isActive
                      ? 'text-red-800'
                      : 'text-[#454545] hover:text-red-800',
                  )}
                >
                  {tNav(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <div ref={languageMenuRef} className="relative shrink-0">
            <button
              type="button"
              className="flex h-[25px] cursor-pointer items-center justify-center border-0 bg-transparent px-[10px] text-[#333] shadow-none outline-none"
              aria-label={tLanguage('current')}
              aria-haspopup="menu"
              aria-expanded={isLanguageMenuOpen}
              onClick={() => {
                setIsLanguageMenuOpen((current) => !current);
              }}
            >
              <FlagIcon
                countryCode={locale === 'en' ? 'gb' : 'vn'}
                className="text-[12px] leading-none"
              />
            </button>

            <div
              className={
                isLanguageMenuOpen
                  ? 'absolute left-0 top-full z-50 mt-2 min-w-44 rounded-md border border-slate-200 bg-white p-1 shadow-lg'
                  : 'hidden'
              }
              role="menu"
            >
              <Link
                href={pathname}
                locale="vi"
                role="menuitem"
                onClick={() => {
                  setIsLanguageMenuOpen(false);
                  setIsMenuOpen(false);
                }}
                className="block rounded px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <FlagIcon
                    countryCode="vn"
                    className="text-[14px] leading-none"
                  />
                  {tLanguage('vi')}
                </span>
              </Link>

              <Link
                href={pathname}
                locale="en"
                role="menuitem"
                onClick={() => {
                  setIsLanguageMenuOpen(false);
                  setIsMenuOpen(false);
                }}
                className="block rounded px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <FlagIcon
                    countryCode="gb"
                    className="text-[14px] leading-none"
                  />
                  {tLanguage('en')}
                </span>
              </Link>
            </div>
          </div>

          <button
            type="button"
            className="flex size-10 shrink-0 items-center justify-center rounded-md text-slate-700 transition hover:bg-slate-100 hover:text-red-800 xl:hidden"
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls="site-mobile-navigation"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="site-mobile-navigation"
        className={
          isMenuOpen ? 'border-t border-slate-200 bg-white xl:hidden' : 'hidden'
        }
      >
        <nav className="mx-auto flex w-full max-w-330 flex-col px-4 py-3 sm:px-6">
          {navigationItems.map((item) => {
            const isActive = isNavigationItemActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  setIsMenuOpen(false);
                }}
                className={cn(
                  'rounded-md px-3 py-3 text-[16px] font-bold uppercase leading-6 transition-colors hover:bg-slate-100',
                  isActive
                    ? 'bg-red-50 text-red-800'
                    : 'text-[#454545] hover:text-red-800',
                )}
              >
                {tNav(item.labelKey)}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
