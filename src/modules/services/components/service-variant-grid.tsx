import type { Locale } from '@/i18n/routing';
import { ServiceVariantCard } from '@/modules/services/components/service-variant-card';
import type { PublicServiceVariantListItem } from '@/modules/services/types/service.types';
import { Button } from '@/shared/components/ui/button';
import { getLocalizedName } from '@/shared/utils/localized-field';

type ServiceVariantGridProps = {
  items: PublicServiceVariantListItem[];
  locale: Locale;
  emptyLabel: string;
  loadMoreLabel: string;
  imageUnavailableLabel: string;
  getDetailLinkLabel: (name: string) => string;
  hasMore: boolean;
  metadataLabels: React.ComponentProps<
    typeof ServiceVariantCard
  >['metadataLabels'];
  onLoadMore: () => void;
};

export function ServiceVariantGrid({
  items,
  locale,
  emptyLabel,
  loadMoreLabel,
  imageUnavailableLabel,
  getDetailLinkLabel,
  hasMore,
  metadataLabels,
  onLoadMore,
}: Readonly<ServiceVariantGridProps>) {
  return (
    <section aria-live="polite" aria-atomic="false">
      {items.length === 0 ? (
        <div className="border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-600">
          {emptyLabel}
        </div>
      ) : (
        <div className="grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map(({ service, variant }) => (
            <ServiceVariantCard
              key={variant.id}
              variant={variant}
              serviceSlug={service.slug}
              serviceName={getLocalizedName(service, locale)}
              locale={locale}
              imageUnavailableLabel={imageUnavailableLabel}
              detailLinkLabel={getDetailLinkLabel(
                getLocalizedName(variant, locale),
              )}
              metadataLabels={metadataLabels}
            />
          ))}
        </div>
      )}

      {hasMore ? (
        <div className="mt-10 flex min-h-12 justify-center">
          <Button
            type="button"
            size="lg"
            onClick={onLoadMore}
            className="min-w-44 rounded-none bg-red-700 px-8 font-extrabold uppercase text-white hover:bg-red-800 focus-visible:ring-red-700"
          >
            {loadMoreLabel}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
