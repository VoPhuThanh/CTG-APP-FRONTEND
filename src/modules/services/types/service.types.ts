import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';

export type PublicServiceVariantSkillLevel =
  'beginner' | 'intermediate' | 'advanced' | 'all_levels';

export type PublicServiceVariant = {
  id: string;
  serviceId: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  shortDescriptionEn: string | null;
  shortDescriptionVi: string | null;
  descriptionEn: string | null;
  descriptionVi: string | null;

  imageAsset: PublicMediaAsset | null;

  durationMinutes: number | null;
  caloriesBurnedMin: number | null;
  caloriesBurnedMax: number | null;
  skillLevel: PublicServiceVariantSkillLevel;
  displayOrder: number;
  isFeatured: boolean;
};

export type PublicServiceVariantDetailClub = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  displayOrder: number;
};

export type PublicServiceVariantDetail = PublicServiceVariant & {
  bannerImageAsset: PublicMediaAsset | null;
  modelImageAsset: PublicMediaAsset | null;

  service: {
    id: string;
    nameEn: string;
    nameVi: string;
    slug: string;
  };

  clubs: PublicServiceVariantDetailClub[];
};

export type PublicService = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  shortDescriptionEn: string | null;
  shortDescriptionVi: string | null;
  descriptionEn: string | null;
  descriptionVi: string | null;

  imageAsset: PublicMediaAsset | null;

  displayOrder: number;
  isFeatured: boolean;
  variants: PublicServiceVariant[];
};

export type PublicServiceVariantListItem = {
  service: PublicService;
  variant: PublicServiceVariant;
};
