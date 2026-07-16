import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Link } from '@/i18n/navigation';
import {
  buildNewsHref,
  type NewsQuery,
} from '@/modules/posts/utils/news-query';

type PageToken = number | 'ellipsis';

function getPageTokens(
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PageToken[] {
  if (totalPages <= 1) {
    return [];
  }

  const pages = new Set<number>([1, totalPages, currentPage]);
  for (let offset = 1; offset <= siblingCount; offset += 1) {
    pages.add(Math.max(1, currentPage - offset));
    pages.add(Math.min(totalPages, currentPage + offset));
  }

  const sortedPages = [...pages].sort((a, b) => a - b);
  const tokens: PageToken[] = [];

  sortedPages.forEach((page, index) => {
    const previousPage = sortedPages[index - 1];
    if (previousPage && page - previousPage > 1) {
      tokens.push('ellipsis');
    }
    tokens.push(page);
  });

  return tokens;
}

type NewsPaginationProps = {
  query: NewsQuery;
  totalPages: number;
  previousLabel: string;
  nextLabel: string;
  pageLabel: (page: number) => string;
  ariaLabel: string;
};

export function NewsPagination({
  query,
  totalPages,
  previousLabel,
  nextLabel,
  pageLabel,
  ariaLabel,
}: Readonly<NewsPaginationProps>) {
  if (totalPages <= 1) {
    return null;
  }

  const pageLink = (page: number) =>
    buildNewsHref({ ...query, page: Math.min(Math.max(page, 1), totalPages) });

  const renderTokens = (tokens: PageToken[]) =>
    tokens.map((token, index) =>
      token === 'ellipsis' ? (
        <span
          key={`ellipsis-${index}`}
          aria-hidden="true"
          className="grid size-11 place-items-center text-slate-500"
        >
          …
        </span>
      ) : (
        <Link
          key={token}
          href={pageLink(token)}
          aria-current={token === query.page ? 'page' : undefined}
          aria-label={pageLabel(token)}
          className={`grid size-11 place-items-center border text-sm font-extrabold transition ${
            token === query.page
              ? 'border-red-700 bg-red-700 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:border-red-700 hover:text-red-700'
          }`}
        >
          {token}
        </Link>
      ),
    );

  return (
    <nav
      aria-label={ariaLabel}
      className="mt-10 flex items-center justify-center gap-2"
    >
      <Link
        href={pageLink(query.page - 1)}
        aria-label={previousLabel}
        aria-disabled={query.page <= 1}
        tabIndex={query.page <= 1 ? -1 : undefined}
        className={`grid size-11 place-items-center border transition ${
          query.page <= 1
            ? 'pointer-events-none border-slate-100 text-slate-300'
            : 'border-slate-200 bg-white text-slate-700 hover:border-red-700 hover:text-red-700'
        }`}
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
      </Link>

      <div className="hidden items-center gap-2 sm:flex">
        {renderTokens(getPageTokens(query.page, totalPages, 2))}
      </div>
      <div className="flex items-center gap-2 sm:hidden">
        {renderTokens(getPageTokens(query.page, totalPages, 0))}
      </div>

      <Link
        href={pageLink(query.page + 1)}
        aria-label={nextLabel}
        aria-disabled={query.page >= totalPages}
        tabIndex={query.page >= totalPages ? -1 : undefined}
        className={`grid size-11 place-items-center border transition ${
          query.page >= totalPages
            ? 'pointer-events-none border-slate-100 text-slate-300'
            : 'border-slate-200 bg-white text-slate-700 hover:border-red-700 hover:text-red-700'
        }`}
      >
        <ChevronRight aria-hidden="true" className="size-5" />
      </Link>
    </nav>
  );
}
