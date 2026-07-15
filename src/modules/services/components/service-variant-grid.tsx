import { AlertCircle, LoaderCircle } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import type { PublicServiceVariant } from '@/modules/services/types/service.types';
import { ServiceVariantCard } from '@/modules/services/components/service-variant-card';
import { Button } from '@/shared/components/ui/button';
import { getLocalizedName } from '@/shared/utils/localized-field';

type ServiceVariantGridProps = {
  variants: PublicServiceVariant[];
  serviceSlug: string;
  locale: Locale;
  title: string;
  emptyLabel: string;
  errorLabel: string;
  retryLabel: string;
  loadMoreLabel: string;
  loadingLabel: string;
  imageUnavailableLabel: string;
  getDetailLinkLabel: (name: string) => string;
  isInitialLoading: boolean;
  isLoadingMore: boolean;
  hasError: boolean;
  hasMore: boolean;
  metadataLabels: React.ComponentProps<
    typeof ServiceVariantCard
  >['metadataLabels'];
  onRetry: () => void;
  onLoadMore: () => void;
};

function VariantGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-sm border border-slate-200 bg-white"
        >
          <div className="aspect-16/10 animate-pulse bg-slate-200 motion-reduce:animate-none" />
          <div className="space-y-3 p-6">
            <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ServiceVariantGrid({
  variants,
  serviceSlug,
  locale,
  title,
  emptyLabel,
  errorLabel,
  retryLabel,
  loadMoreLabel,
  loadingLabel,
  imageUnavailableLabel,
  getDetailLinkLabel,
  isInitialLoading,
  isLoadingMore,
  hasError,
  hasMore,
  metadataLabels,
  onRetry,
  onLoadMore,
}: Readonly<ServiceVariantGridProps>) {
  const hasVariants = variants.length > 0;

  return (
    <section aria-busy={isInitialLoading || isLoadingMore}>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>
        <span aria-hidden="true" className="mb-1 h-1 w-16 bg-red-700" />
      </div>

      <div className="mt-8" role="status" aria-live="polite">
        {isInitialLoading ? <VariantGridSkeleton /> : null}

        {!isInitialLoading && !hasVariants && !hasError ? (
          <div className="border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-600">
            {emptyLabel}
          </div>
        ) : null}

        {!isInitialLoading && hasVariants ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {variants.map((variant) => (
              <ServiceVariantCard
                key={variant.id}
                variant={variant}
                serviceSlug={serviceSlug}
                locale={locale}
                imageUnavailableLabel={imageUnavailableLabel}
                detailLinkLabel={getDetailLinkLabel(
                  getLocalizedName(variant, locale),
                )}
                metadataLabels={metadataLabels}
              />
            ))}
          </div>
        ) : null}
      </div>

      {hasError ? (
        <div
          role="alert"
          className="mt-8 flex flex-col items-center gap-4 border border-red-200 bg-red-50 px-6 py-6 text-center text-sm text-red-900 sm:flex-row sm:justify-between sm:text-left"
        >
          <p className="flex items-center gap-2 font-semibold">
            <AlertCircle aria-hidden="true" className="size-5 shrink-0" />
            {errorLabel}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={onRetry}
            className="border-red-700 bg-white px-5 text-red-800 hover:bg-red-100"
          >
            {retryLabel}
          </Button>
        </div>
      ) : null}

      {!hasError && (hasMore || isLoadingMore) ? (
        <div className="mt-10 flex justify-center">
          <Button
            type="button"
            size="lg"
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="min-w-44 bg-red-700 px-7 font-extrabold uppercase text-white hover:bg-red-800"
          >
            {isLoadingMore ? (
              <>
                <LoaderCircle
                  aria-hidden="true"
                  className="animate-spin motion-reduce:animate-none"
                />
                {loadingLabel}
              </>
            ) : (
              loadMoreLabel
            )}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
