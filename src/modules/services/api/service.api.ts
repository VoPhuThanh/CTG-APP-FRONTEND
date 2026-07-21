import { publicApiClient } from '@/shared/lib/public-api-client';

import type {
  PublicService,
  PublicServiceVariantDetail,
} from '../types/service.types';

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

export function getPublicServiceVariantBySlug(
  serviceSlug: string,
  variantSlug: string,
): Promise<PublicServiceVariantDetail> {
  return publicApiClient<PublicServiceVariantDetail>(
    `/services/public/${encodeURIComponent(serviceSlug)}/variants/${encodeURIComponent(variantSlug)}`,
  );
}
