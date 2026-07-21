import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';

export type PublicMembershipBenefit = {
  id: string;
  nameEn: string;
  nameVi: string;
  descriptionEn: string | null;
  descriptionVi: string | null;
  displayOrder: number;
};

export type PublicMembershipPlan = {
  id: string;
  levelId: string;
  durationMonths: number;
  totalPrice: string;
  currency: string;
  labelEn: string | null;
  labelVi: string | null;
  isFeatured: boolean;
  displayOrder: number;
};

export type PublicMembershipLevel = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  shortDescriptionEn: string | null;
  shortDescriptionVi: string | null;
  descriptionEn: string | null;
  descriptionVi: string | null;
  imageAsset: PublicMediaAsset | null;
  isFeatured: boolean;
  displayOrder: number;
  plans: PublicMembershipPlan[];
  benefits: PublicMembershipBenefit[];
};
