export const MAIN_PAGE_BANNER_IMAGES = {
  clubs: '/images/page-banners/clubs.jpg',
} as const;

export type MainPageBannerKey = keyof typeof MAIN_PAGE_BANNER_IMAGES;
