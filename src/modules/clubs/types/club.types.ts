import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';

export type PublicClubGalleryMedia = {
  id: string;
  displayOrder: number;
  mediaAsset: PublicMediaAsset;
};

export type PublicClubFacility = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  descriptionEn: string | null;
  descriptionVi: string | null;

  coverImageAsset: PublicMediaAsset | null;
  displayOrder: number;
};

export type PublicClubService = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;

  imageAsset: PublicMediaAsset | null;
  displayOrder: number;
};

export type PublicClub = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  addressEn: string;
  addressVi: string;
  openingHoursTextEn: string | null;
  openingHoursTextVi: string | null;
  phoneNumbers: string[];
  shortDescriptionEn: string | null;
  shortDescriptionVi: string | null;
  descriptionEn: string | null;
  descriptionVi: string | null;

  coverImageAsset: PublicMediaAsset | null;
  galleryMedia: PublicClubGalleryMedia[];

  displayOrder: number;
  isFeatured: boolean;
  facilities: PublicClubFacility[];
  services: PublicClubService[];
};
