'use client';

import { ChevronDown } from 'lucide-react';

import { useRouter } from '@/i18n/navigation';
import { buildNewsHref } from '@/modules/posts/utils/news-query';

type CategoryOption = {
  slug: string;
  label: string;
};

type NewsCategorySelectProps = {
  categories: CategoryOption[];
  currentCategory?: string;
  search?: string;
  allLabel: string;
  ariaLabel: string;
};

export function NewsCategorySelect({
  categories,
  currentCategory,
  search,
  allLabel,
  ariaLabel,
}: Readonly<NewsCategorySelectProps>) {
  const router = useRouter();

  return (
    <div className="relative md:hidden">
      <select
        aria-label={ariaLabel}
        value={currentCategory ?? ''}
        onChange={(event) => {
          router.push(
            buildNewsHref({
              categorySlug: event.target.value || undefined,
              search,
              page: 1,
            }),
          );
        }}
        className="h-12 w-full appearance-none border border-slate-300 bg-white px-4 pr-11 text-sm font-bold text-slate-900 outline-none focus:border-red-700 focus:ring-2 focus:ring-red-700/20"
      >
        <option value="">{allLabel}</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-600"
      />
    </div>
  );
}
