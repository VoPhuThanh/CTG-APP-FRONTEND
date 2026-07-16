export type NewsQuery = {
  categorySlug?: string;
  search?: string;
  page: number;
};

type NewsHrefOptions = NewsQuery & {
  includeAnchor?: boolean;
};

export function getSingleSearchParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseNewsPage(value: string | undefined): number {
  if (!value || !/^\d+$/.test(value)) {
    return 1;
  }

  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function buildNewsQueryString(query: NewsQuery): string {
  const searchParams = new URLSearchParams();

  if (query.categorySlug) {
    searchParams.set('category', query.categorySlug);
  }

  if (query.search) {
    searchParams.set('search', query.search);
  }

  if (query.page > 1) {
    searchParams.set('page', String(query.page));
  }

  return searchParams.toString();
}

export function buildNewsHref({
  includeAnchor = true,
  ...query
}: NewsHrefOptions): string {
  const queryString = buildNewsQueryString(query);
  return `/news${queryString ? `?${queryString}` : ''}${
    includeAnchor ? '#news-results' : ''
  }`;
}

export function buildLocalizedNewsHref(
  locale: string,
  query: NewsHrefOptions,
): string {
  const href = buildNewsHref(query);
  return locale === 'en' ? `/en${href}` : href;
}
