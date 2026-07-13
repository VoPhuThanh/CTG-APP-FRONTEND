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
  skillLevel: string;
  displayOrder: number;
  isFeatured: boolean;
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
