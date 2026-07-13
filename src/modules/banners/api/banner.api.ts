import { publicApiClient } from '@/shared/lib/public-api-client';

import { PublicBanner } from '../types/banner.types';

export function getHeroCarouselBanners(): Promise<PublicBanner[]> {
  return publicApiClient<PublicBanner[]>('/banners/public/hero-carousel');
}
