export type PublicPostCategory = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  descriptionEn: string | null;
  descriptionVi: string | null;
};

export type PublicPostCategorySummary = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  isActive: boolean;
};

export type PublicPost = {
  id: string;
  titleEn: string;
  titleVi: string;
  slug: string;
  category: PublicPostCategorySummary;
  shortDescriptionEn: string | null;
  shortDescriptionVi: string | null;
  contentUrlEn: string | null;
  contentUrlVi: string | null;
  coverImageUrl: string | null;
  publishedAt: string | null;
  isFeatured: boolean;
};

export type PaginatedPublicPosts = {
  data: PublicPost[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

export type GetPublicPostsOptions = {
  page?: number;
  limit?: number;
  search?: string;
  categorySlug?: string;
  isFeatured?: boolean;
  signal?: AbortSignal;
};
