import { ChevronRight } from 'lucide-react';

import { Link } from '@/i18n/navigation';

type ClubDetailHeadingProps = {
  clubName: string;
  clubsLabel: string;
};

export function ClubDetailHeading({
  clubName,
  clubsLabel,
}: Readonly<ClubDetailHeadingProps>) {
  return (
    <section className="bg-white px-5 py-7 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-xl font-extrabold uppercase text-slate-800 sm:text-2xl">
          {clubName}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500 sm:text-base"
        >
          <Link href="/clubs" className="transition-colors hover:text-red-700">
            {clubsLabel}
          </Link>

          <ChevronRight aria-hidden="true" className="size-4 shrink-0" />

          <span aria-current="page">{clubName}</span>
        </nav>
      </div>
    </section>
  );
}
