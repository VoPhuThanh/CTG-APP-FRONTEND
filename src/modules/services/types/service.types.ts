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
  imageUrl: string | null;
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
  bannerImageUrl: string | null;
  modelImageUrl: string | null;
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
  imageUrl: string | null;
  displayOrder: number;
  isFeatured: boolean;
  variants: PublicServiceVariant[];
};

export type PaginatedPublicServiceVariants = {
  data: PublicServiceVariant[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};
