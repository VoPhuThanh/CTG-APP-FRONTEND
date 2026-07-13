import { publicApiClient } from '@/shared/lib/public-api-client';

import type { PublicService } from '../types/service.types';

export function getPublicFeaturedServices(): Promise<PublicService[]> {
  return publicApiClient<PublicService[]>('/services/public/featured');
}

export function getPublicServices(): Promise<PublicService[]> {
  return publicApiClient<PublicService[]>('/services/public');
}

export function getPublicServiceBySlug(slug: string): Promise<PublicService> {
  return publicApiClient<PublicService>(`/services/public/${slug}`);
}
