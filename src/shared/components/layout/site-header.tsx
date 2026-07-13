'use client';

import { useLocale, useTranslations } from 'next-intl';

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

  return (
    <header className="sticky top-0 z-50 h-19 bg-white shadow-sm">
      <div className="mx-auto flex h-full max-w-330 items-center px-8">
        <Link href="/" className="mr-16 block shrink-0" aria-label="Go home">
          <div className="text-2xl font-black tracking-[0.18em] text-red-800">
            CITIGYM
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-8">
          <nav className="hidden items-center gap-1 md:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-bold uppercase tracking-wide text-slate-700 transition hover:text-red-800"
              >
                {tNav(item.labelKey)}
              </Link>
            ))}
          </nav>

          <div className="relative">
            <div className="group">
              <button
                type="button"
                className="flex h-10 items-center gap-2 px-2 text-sm font-bold text-slate-700 transition hover:text-rose-600"
                aria-label={tLanguage('current')}
              >
                <FlagIcon
                  countryCode={locale === 'en' ? 'gb' : 'vn'}
                  className="text-xl"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                <div className="min-w-44 rounded-md border border-slate-200 bg-white p-1 shadow-lg">
                  <Link
                    href={pathname}
                    locale="vi"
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
        </div>
      </div>
    </header>
  );
}
