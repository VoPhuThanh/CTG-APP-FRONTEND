import { publicApiClient } from '@/shared/lib/public-api-client';

import {
  PAGE_BANNER_PLACEMENTS,
  type PageBannerPage,
  type PublicBanner,
} from '../types/banner.types';

export function getHeroCarouselBanners(): Promise<PublicBanner[]> {
  return publicApiClient<PublicBanner[]>('/banners/public/hero-carousel');
}

export async function getPageBanner(
  page: PageBannerPage,
): Promise<PublicBanner | null> {
  const placement = PAGE_BANNER_PLACEMENTS[page];
  try {
    const banners = await publicApiClient<PublicBanner[]>(
      `/banners/public?placement=${encodeURIComponent(placement)}`,
    );

    return banners[0] ?? null;
  } catch {
    return null;
  }
}
