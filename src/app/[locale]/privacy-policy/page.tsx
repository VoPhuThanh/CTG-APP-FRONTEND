import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

type PrivacyPolicyPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function PrivacyPolicyPage({
  params,
}: Readonly<PrivacyPolicyPageProps>) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: 'privacyPolicy',
  });

  return (
    <main className="min-h-[calc(100vh-76px)] bg-slate-50 px-6 py-20">
      <article className="mx-auto max-w-3xl bg-white px-8 py-12 shadow-sm md:px-14 md:py-16">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-red-800">
          CITIGYM
        </p>

        <h1 className="mt-5 text-3xl font-black uppercase tracking-wide text-slate-800 md:text-4xl">
          {t('title')}
        </h1>

        <div className="mt-8 space-y-5 text-base leading-8 text-slate-700">
          <p>{t('intro')}</p>
          <p>{t('body')}</p>
          <p>{t('contact')}</p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center justify-center bg-red-800 px-8 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-900"
        >
          {t('backHome')}
        </Link>
      </article>
    </main>
  );
}
