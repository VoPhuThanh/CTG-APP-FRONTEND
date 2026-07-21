import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';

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

export type PublicPostListItem = {
  id: string;
  titleEn: string;
  titleVi: string;
  slug: string;
  category: PublicPostCategorySummary;
  shortDescriptionEn: string | null;
  shortDescriptionVi: string | null;
  coverImageAsset: PublicMediaAsset | null;
  publishedAt: string | null;
  isFeatured: boolean;
};

export type PublicPostDetail = PublicPostListItem & {
  /** Compatibility aliases currently returned by the public detail DTO. */
  contentHtmlEn: string | null;
  contentHtmlVi: string | null;
  /** Canonical render-ready fields with managed media URLs resolved. */
  resolvedContentHtmlEn: string | null;
  resolvedContentHtmlVi: string | null;
};

export type PublicPost = PublicPostListItem;

export type PaginatedPublicPosts = {
  data: PublicPostListItem[];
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
