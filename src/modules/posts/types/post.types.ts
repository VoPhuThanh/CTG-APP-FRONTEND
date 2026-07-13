export type PublicPostCategory = {
  id: string;
  nameEn: string;
  nameVi: string;
  slug: string;
  isActive?: boolean;
};

export type PublicPost = {
  id: string;
  titleEn: string;
  titleVi: string;
  slug: string;
  category: PublicPostCategory;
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
