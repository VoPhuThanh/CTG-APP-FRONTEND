export type PublicClubFacility = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  descriptionEn: string | null;
  descriptionVi: string | null;
  coverImageUrl: string | null;
  displayOrder: number;
};
export type PublicClubService = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  imageUrl: string | null;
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
  coverImageUrl: string | null;
  galleryImageUrls: string[];
  displayOrder: number;
  isFeatured: boolean;
  facilities: PublicClubFacility[];
  services: PublicClubService[];
};
