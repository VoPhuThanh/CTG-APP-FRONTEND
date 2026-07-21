import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPageBanner } from '@/modules/banners/api/banner.api';
import { getPublicClubs } from '@/modules/clubs/api/club.api';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import {
  getPublicPostCategories,
  getPublicPosts,
} from '@/modules/posts/api/post-api';
import { NewsPagination } from '@/modules/posts/components/news-pagination';
import { NewsPostCard } from '@/modules/posts/components/news-post-card';
import { NewsRegistrationSection } from '@/modules/posts/components/news-registration-section';
import { NewsResultsFocus } from '@/modules/posts/components/news-results-focus';
import { NewsToolbar } from '@/modules/posts/components/news-toolbar';
import type {
  PaginatedPublicPosts,
  PublicPostCategory,
} from '@/modules/posts/types/post.types';
import {
  buildLocalizedNewsHref,
  buildNewsQueryString,
  getSingleSearchParam,
  parseNewsPage,
  type NewsQuery,
} from '@/modules/posts/utils/news-query';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { getLocalizedName } from '@/shared/utils/localized-field';

type NewsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{
    category?: string | string[];
    search?: string | string[];
    page?: string | string[];
  }>;
};

type CategoriesResult = {
  data: PublicPostCategory[];
  hasError: boolean;
};

type ClubsResult = {
  data: PublicClub[];
  hasError: boolean;
};

type PostsResult = {
  data: PaginatedPublicPosts | null;
  hasError: boolean;
};

export async function generateMetadata({
  params,
}: Pick<NewsPageProps, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'news.seo' });

  return {
    title: t('catalogueTitle'),
    description: t('catalogueDescription'),
  };
}

function hasArrayValue(value: string | string[] | undefined): boolean {
  return Array.isArray(value);
}

export default async function NewsPage({
  params,
  searchParams,
}: Readonly<NewsPageProps>) {
  const [{ locale }, rawQuery] = await Promise.all([params, searchParams]);

  const [t, categoriesResult, clubsResult, banner] = await Promise.all([
    getTranslations({ locale, namespace: 'news' }),
    getPublicPostCategories()
      .then<CategoriesResult>((data) => ({ data, hasError: false }))
      .catch<CategoriesResult>(() => ({ data: [], hasError: true })),
    getPublicClubs()
      .then<ClubsResult>((data) => ({ data, hasError: false }))
      .catch<ClubsResult>(() => ({ data: [], hasError: true })),
    getPageBanner('news'),
  ]);

  const rawCategory = getSingleSearchParam(rawQuery.category)?.trim();
  const rawSearch = getSingleSearchParam(rawQuery.search)?.trim();
  const rawPage = getSingleSearchParam(rawQuery.page);
  const selectedCategory = categoriesResult.data.find(
    (category) => category.slug === rawCategory,
  );
  const query: NewsQuery = {
    categorySlug: selectedCategory?.slug,
    search: rawSearch || undefined,
    page: parseNewsPage(rawPage),
  };

  const receivedQuery = new URLSearchParams();
  if (getSingleSearchParam(rawQuery.category)) {
    receivedQuery.set('category', getSingleSearchParam(rawQuery.category)!);
  }
  if (getSingleSearchParam(rawQuery.search)) {
    receivedQuery.set('search', getSingleSearchParam(rawQuery.search)!);
  }
  if (getSingleSearchParam(rawQuery.page)) {
    receivedQuery.set('page', getSingleSearchParam(rawQuery.page)!);
  }

  const hasNonCanonicalShape =
    hasArrayValue(rawQuery.category) ||
    hasArrayValue(rawQuery.search) ||
    hasArrayValue(rawQuery.page) ||
    receivedQuery.toString() !== buildNewsQueryString(query);

  if (hasNonCanonicalShape) {
    redirect(
      buildLocalizedNewsHref(locale, { ...query, includeAnchor: false }),
    );
  }

  const postsResult = await getPublicPosts({
    page: query.page,
    limit: 12,
    search: query.search,
    categorySlug: query.categorySlug,
  })
    .then<PostsResult>((data) => ({ data, hasError: false }))
    .catch<PostsResult>(() => ({ data: null, hasError: true }));

  if (
    postsResult.data &&
    query.page > Math.max(postsResult.data.meta.totalPages, 1)
  ) {
    redirect(
      buildLocalizedNewsHref(locale, {
        ...query,
        page: Math.max(postsResult.data.meta.totalPages, 1),
        includeAnchor: false,
      }),
    );
  }

  const posts = postsResult.data?.data ?? [];
  const meta = postsResult.data?.meta;
  const hasFilters = Boolean(query.categorySlug || query.search);
  const selectedCategoryName = selectedCategory
    ? getLocalizedName(selectedCategory, locale)
    : undefined;

  return (
    <main>
      <MainPageBanner
        page="news"
        imageAsset={banner?.imageAsset ?? null}
        mobileImageAsset={banner?.mobileImageAsset ?? null}
        locale={locale}
        title={t('banner.title')}
        imageAlt={t('banner.imageAlt')}
        priority
      />

      <NewsToolbar
        locale={locale}
        categories={categoriesResult.data}
        currentCategory={query.categorySlug}
        search={query.search}
        allLabel={t('toolbar.all')}
        categoriesLabel={t('toolbar.categoriesLabel')}
        searchLabel={t('toolbar.searchLabel')}
        searchPlaceholder={t('toolbar.searchPlaceholder')}
        searchButton={t('toolbar.searchButton')}
        clearSearch={t('toolbar.clearSearch')}
      />

      <section className="bg-slate-50 px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <NewsResultsFocus focusKey={buildNewsQueryString(query)} />
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="news-results"
              tabIndex={-1}
              className="text-2xl font-black text-slate-950 uppercase outline-none sm:text-3xl"
            >
              {t('results.title')}
            </h2>
            {!postsResult.hasError && meta && (
              <p className="text-sm font-semibold text-slate-600">
                {query.search && selectedCategoryName
                  ? t('results.searchInCategory', {
                      count: meta.totalItems,
                      search: query.search,
                      category: selectedCategoryName,
                    })
                  : query.search
                    ? t('results.search', {
                        count: meta.totalItems,
                        search: query.search,
                      })
                    : selectedCategoryName
                      ? t('results.category', {
                          count: meta.totalItems,
                          category: selectedCategoryName,
                        })
                      : t('results.total', { count: meta.totalItems })}
              </p>
            )}
          </div>

          {categoriesResult.hasError && (
            <p className="mt-5 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-sm text-amber-950">
              {t('states.categoriesUnavailable')}
            </p>
          )}

          {postsResult.hasError ? (
            <div className="mt-7 border border-red-200 bg-white px-5 py-10 text-center sm:px-8">
              <h3 className="text-xl font-black text-slate-950 uppercase">
                {t('states.errorTitle')}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-slate-600">
                {t('states.errorDescription')}
              </p>
              <a
                href={buildLocalizedNewsHref(locale, {
                  ...query,
                  includeAnchor: false,
                })}
                className="mt-5 inline-flex min-h-11 items-center bg-red-700 px-5 py-3 text-sm font-extrabold text-white uppercase transition hover:bg-red-800"
              >
                {t('actions.retry')}
              </a>
            </div>
          ) : posts.length === 0 ? (
            <div className="mt-7 border border-slate-200 bg-white px-5 py-10 text-center sm:px-8">
              <h3 className="text-xl font-black text-slate-950 uppercase">
                {hasFilters
                  ? t('states.noResultsTitle')
                  : t('states.noPostsTitle')}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-slate-600">
                {hasFilters
                  ? t('states.noResultsDescription')
                  : t('states.noPostsDescription')}
              </p>
              {hasFilters && (
                <a
                  href={buildLocalizedNewsHref(locale, {
                    page: 1,
                    includeAnchor: false,
                  })}
                  className="mt-5 inline-flex min-h-11 items-center bg-red-700 px-5 py-3 text-sm font-extrabold text-white uppercase transition hover:bg-red-800"
                >
                  {t('actions.clearFilters')}
                </a>
              )}
            </div>
          ) : (
            <>
              <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
                {posts.map((post) => (
                  <NewsPostCard
                    key={post.id}
                    post={post}
                    locale={locale}
                    dateUnavailable={t('cards.dateUnavailable')}
                    imageUnavailable={t('cards.imageUnavailable')}
                  />
                ))}
              </div>

              <NewsPagination
                query={query}
                totalPages={meta?.totalPages ?? 1}
                previousLabel={t('pagination.previous')}
                nextLabel={t('pagination.next')}
                pageLabel={(page) => t('pagination.page', { page })}
                ariaLabel={t('pagination.label')}
              />
            </>
          )}
        </div>
      </section>

      <NewsRegistrationSection
        locale={locale}
        clubs={clubsResult.data}
        hasError={clubsResult.hasError}
      />
    </main>
  );
}
