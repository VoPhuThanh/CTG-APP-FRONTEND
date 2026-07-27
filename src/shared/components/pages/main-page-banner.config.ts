export const MAIN_PAGE_BANNER_IMAGES = {
  clubs: '/images/page-banners/clubs.jpg',
  services: '/images/services-see-more.jpg',
  memberships: '/images/weight-lifting.jpg',
  news: '/images/post-section-bg.jpg',
  contact: '/images/club-tour-registration-bg.jpg',
} as const;

export type MainPageBannerKey = keyof typeof MAIN_PAGE_BANNER_IMAGES;
