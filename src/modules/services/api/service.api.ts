import { publicApiClient } from '@/shared/lib/public-api-client';

import type {
  PaginatedPublicServiceVariants,
  PublicService,
  PublicServiceVariantDetail,
} from '../types/service.types';

type GetPublicServiceVariantsOptions = {
  page?: number;
  limit?: number;
  signal?: AbortSignal;
};

export function getPublicFeaturedServices(): Promise<PublicService[]> {
  return publicApiClient<PublicService[]>('/services/public/featured');
}

export function getPublicServices(): Promise<PublicService[]> {
  return publicApiClient<PublicService[]>('/services/public');
}

export function getPublicServiceBySlug(slug: string): Promise<PublicService> {
  return publicApiClient<PublicService>(
    `/services/public/${encodeURIComponent(slug)}`,
  );
}

export function getPublicServiceVariants(
  slug: string,
  options: GetPublicServiceVariantsOptions = {},
): Promise<PaginatedPublicServiceVariants> {
  const params = new URLSearchParams({
    page: String(options.page ?? 1),
    limit: String(options.limit ?? 9),
  });

  return publicApiClient<PaginatedPublicServiceVariants>(
    `/services/public/${encodeURIComponent(slug)}/variants?${params.toString()}`,
    {
      signal: options.signal,
    },
  );
}

export function getPublicServiceVariantBySlug(
  serviceSlug: string,
  variantSlug: string,
): Promise<PublicServiceVariantDetail> {
  return publicApiClient<PublicServiceVariantDetail>(
    `/services/public/${encodeURIComponent(serviceSlug)}/variants/${encodeURIComponent(variantSlug)}`,
  );
}
