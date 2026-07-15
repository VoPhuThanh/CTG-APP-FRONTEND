'use client';

import { Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import { Link, usePathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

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
    href: '/posts',
    labelKey: 'posts',
  },
] as const;

export function SiteHeader() {
  const tNav = useTranslations('nav');
  const tLanguage = useTranslations('language');
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex h-19 w-full max-w-330 items-center justify-between px-4 sm:px-6 xl:px-8">
        <Link href="/" className="block shrink-0" aria-label="Go home">
          <div className="text-xl font-black tracking-[0.14em] text-red-800 sm:text-2xl sm:tracking-[0.18em]">
            CITIGYM
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-1 xl:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setIsMenuOpen(false);
                }}
                className="rounded-md px-3 py-3 text-sm font-bold uppercase tracking-wide text-slate-700 transition hover:bg-slate-100 hover:text-red-800"
              >
                {tNav(item.labelKey)}
              </Link>
            ))}
          </nav>

          <div className="relative shrink-0">
            <div className="group">
              <button
                type="button"
                className="flex h-10 items-center justify-center gap-2 px-2 text-sm font-bold text-slate-700 transition hover:text-rose-600"
                aria-label={tLanguage('current')}
              >
                <FlagIcon
                  countryCode={locale === 'en' ? 'gb' : 'vn'}
                  className="text-xl"
                />
              </button>

              <div className="invisible absolute right-0 top-full z-50 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                <div className="min-w-44 rounded-md border border-slate-200 bg-white p-1 shadow-lg">
                  <Link
                    href={pathname}
                    locale="vi"
                    onClick={() => {
                      setIsMenuOpen(false);
                    }}
                    className="block rounded px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <span className="flex items-center gap-2">
                      <FlagIcon countryCode="vn" className="text-base" />
                      {tLanguage('vi')}
                    </span>
                  </Link>

                  <Link
                    href={pathname}
                    locale="en"
                    onClick={() => {
                      setIsMenuOpen(false);
                    }}
                    className="block rounded px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <span className="flex items-center gap-2">
                      <FlagIcon countryCode="gb" className="text-base" />
                      {tLanguage('en')}
                    </span>
                  </Link>
                </div>
              </div>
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
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-3 text-sm font-bold uppercase tracking-wide text-slate-700 transition hover:bg-slate-100 hover:text-red-800"
            >
              {tNav(item.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
