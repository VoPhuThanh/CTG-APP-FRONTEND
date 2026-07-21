import type {
  PublicService,
  PublicServiceVariantListItem,
} from '@/modules/services/types/service.types';

export const SERVICE_VARIANT_BATCH_SIZE = 6;

export function resolveServiceFilter(
  services: PublicService[],
  requestedSlug: string | null | undefined,
): string {
  return services.some((service) => service.slug === requestedSlug)
    ? (requestedSlug ?? '')
    : '';
}

export function getFilteredServiceVariants(
  services: PublicService[],
  selectedSlug: string,
): PublicServiceVariantListItem[] {
  const seenIds = new Set<string>();
  const items: PublicServiceVariantListItem[] = [];

  for (const service of services) {
    if (selectedSlug && service.slug !== selectedSlug) {
      continue;
    }

    for (const variant of service.variants) {
      if (seenIds.has(variant.id)) {
        continue;
      }

      seenIds.add(variant.id);
      items.push({ service, variant });
    }
  }

  return items;
}

export function getVisibleServiceVariants(
  variants: PublicServiceVariantListItem[],
  visibleCount: number,
): PublicServiceVariantListItem[] {
  return variants.slice(0, Math.min(visibleCount, variants.length));
}
