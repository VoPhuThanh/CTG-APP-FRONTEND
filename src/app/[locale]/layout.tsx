import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';

import type { Locale } from '@/i18n/routing';
import { routing } from '@/i18n/routing';
import { FloatingPromo } from '@/shared/components/layout/floating-promo';
import { SiteFooter } from '@/shared/components/layout/site-footer';
import { SiteHeader } from '@/shared/components/layout/site-header';

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<LocaleLayoutProps>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <NextIntlClientProvider>
      <SiteHeader />

      {children}

      <SiteFooter locale={locale as Locale} />

      <FloatingPromo />
    </NextIntlClientProvider>
  );
}
