import { ChevronRight } from 'lucide-react';
import type { ComponentProps } from 'react';

import { Link } from '@/i18n/navigation';

export type DetailPageBreadcrumb = {
  label: string;
  href?: ComponentProps<typeof Link>['href'];
};

type DetailPageHeadingProps = {
  title: string;
  breadcrumbs: DetailPageBreadcrumb[];
};

export function DetailPageHeading({
  title,
  breadcrumbs,
}: Readonly<DetailPageHeadingProps>) {
  return (
    <section className="bg-white px-5 py-7 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="py-1 text-xl leading-snug font-bold font-body break-words text-slate-800 uppercase sm:text-2xl">
          {title}
        </h1>

        <nav aria-label="Breadcrumb" className="mt-4">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500 sm:text-base">
            {breadcrumbs.map((breadcrumb, index) => {
              const isCurrent = index === breadcrumbs.length - 1;

              return (
                <li
                  key={`${breadcrumb.label}-${index}`}
                  className="flex items-center gap-2"
                >
                  {index > 0 ? (
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  ) : null}

                  {!isCurrent && breadcrumb.href ? (
                    <Link
                      href={breadcrumb.href}
                      className="transition-colors hover:text-red-700"
                    >
                      {breadcrumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isCurrent ? 'page' : undefined}>
                      {breadcrumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
