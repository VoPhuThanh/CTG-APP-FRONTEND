'use client';

import { useTranslations } from 'next-intl';

export default function MembershipsLoading() {
  const t = useTranslations('memberships');

  return (
    <main aria-busy="true">
      <span className="sr-only" role="status">
        {t('loading')}
      </span>

      <div className="h-[clamp(22rem,38vw,37.5rem)] animate-pulse bg-slate-300" />
      <section className="bg-white px-4 py-10 sm:px-8 lg:py-14">
        <div className="mx-auto max-w-6xl animate-pulse">
          <div className="mx-auto h-8 max-w-3xl bg-slate-200" />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="h-36 bg-slate-100" />
            <div className="h-36 bg-slate-100" />
            <div className="h-60 bg-slate-100" />
          </div>
        </div>
      </section>
      <section className="bg-slate-900 px-4 py-12 sm:px-8">
        <div className="mx-auto h-96 max-w-6xl animate-pulse bg-white/15" />
      </section>
    </main>
  );
}
