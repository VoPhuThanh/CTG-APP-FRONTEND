export type BannerLinkTarget = 'self' | 'blank';

export type PublicBanner = {
  id: string;
  placement: string;
  titleEn: string | null;
  titleVi: string | null;
  subtitleEn: string | null;
  subtitleVi: string | null;
  imageUrl: string;
  mobileImageUrl: string | null;
  linkUrlEn: string | null;
  linkUrlVi: string | null;
  linkTarget: BannerLinkTarget;
};
