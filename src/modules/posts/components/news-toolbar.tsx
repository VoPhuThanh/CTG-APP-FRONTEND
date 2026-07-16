import { Search, X } from 'lucide-react';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicPostCategory } from '@/modules/posts/types/post.types';
import { buildNewsHref } from '@/modules/posts/utils/news-query';
import { getLocalizedName } from '@/shared/utils/localized-field';

import { NewsCategorySelect } from './news-category-select';

type NewsToolbarProps = {
  locale: Locale;
  categories: PublicPostCategory[];
  currentCategory?: string;
  search?: string;
  allLabel: string;
  categoriesLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchButton: string;
  clearSearch: string;
};

export function NewsToolbar({
  locale,
  categories,
  currentCategory,
  search,
  allLabel,
  categoriesLabel,
  searchLabel,
  searchPlaceholder,
  searchButton,
  clearSearch,
}: Readonly<NewsToolbarProps>) {
  const categoryOptions = categories.map((category) => ({
    slug: category.slug,
    label: getLocalizedName(category, locale),
  }));
  const catalogueAction = `${locale === 'en' ? '/en/news' : '/news'}#news-results`;

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-7 sm:px-8 md:grid-cols-[minmax(0,1fr)_22rem] md:items-start lg:px-0">
        <nav
          aria-label={categoriesLabel}
          className="hidden flex-wrap gap-x-7 gap-y-3 md:flex"
        >
          <form action={catalogueAction} method="get">
            {search && <input type="hidden" name="search" value={search} />}
            <button
              type="submit"
              aria-pressed={!currentCategory}
              className={`border-b-2 py-2 text-sm font-extrabold uppercase transition-colors ${
                !currentCategory
                  ? 'border-red-700 text-red-700'
                  : 'border-transparent text-slate-700 hover:border-slate-300 hover:text-red-700'
              }`}
            >
              {allLabel}
            </button>
          </form>
          {categoryOptions.map((category) => {
            const isCurrent = category.slug === currentCategory;
            return (
              <form key={category.slug} action={catalogueAction} method="get">
                <input type="hidden" name="category" value={category.slug} />
                {search && <input type="hidden" name="search" value={search} />}
                <button
                  type="submit"
                  aria-pressed={isCurrent}
                  className={`border-b-2 py-2 text-sm font-extrabold uppercase transition-colors ${
                    isCurrent
                      ? 'border-red-700 text-red-700'
                      : 'border-transparent text-slate-700 hover:border-slate-300 hover:text-red-700'
                  }`}
                >
                  {category.label}
                </button>
              </form>
            );
          })}
        </nav>

        <NewsCategorySelect
          categories={categoryOptions}
          currentCategory={currentCategory}
          search={search}
          allLabel={allLabel}
          ariaLabel={categoriesLabel}
        />

        <form
          action={catalogueAction}
          method="get"
          role="search"
          className="flex"
        >
          {currentCategory && (
            <input type="hidden" name="category" value={currentCategory} />
          )}
          <label className="sr-only" htmlFor="news-search">
            {searchLabel}
          </label>
          <div className="relative min-w-0 flex-1">
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500"
            />
            <input
              id="news-search"
              type="search"
              name="search"
              defaultValue={search}
              placeholder={searchPlaceholder}
              className="h-12 w-full border border-r-0 border-slate-300 bg-slate-50 pr-10 pl-11 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/20"
            />
            {search && (
              <Link
                href={buildNewsHref({
                  categorySlug: currentCategory,
                  page: 1,
                })}
                aria-label={clearSearch}
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center text-slate-500 transition hover:text-red-700"
              >
                <X aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
          <button
            type="submit"
            className="min-h-12 shrink-0 bg-red-700 px-5 text-sm font-extrabold text-white uppercase transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            {searchButton}
          </button>
        </form>
      </div>
    </div>
  );
}
