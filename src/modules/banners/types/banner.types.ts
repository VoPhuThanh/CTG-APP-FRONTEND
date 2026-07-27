import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';

export type BannerLinkTarget = 'self' | 'blank';

export const PAGE_BANNER_PLACEMENTS = {
  clubs: 'club',
  services: 'service',
  memberships: 'membership',
  news: 'news',
  contact: 'contact',
} as const;

export type PageBannerPage = keyof typeof PAGE_BANNER_PLACEMENTS;
export type PageBannerPlacement =
  (typeof PAGE_BANNER_PLACEMENTS)[PageBannerPage];

export type PublicBanner = {
  id: string;
  placement: 'homepage_carousel' | PageBannerPlacement;
  titleEn: string | null;
  titleVi: string | null;
  subtitleEn: string | null;
  subtitleVi: string | null;
  imageAsset: PublicMediaAsset | null;
  mobileImageAsset: PublicMediaAsset | null;
  linkUrlEn: string | null;
  linkUrlVi: string | null;
  linkTarget: BannerLinkTarget;
};
