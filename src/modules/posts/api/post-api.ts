import { publicApiClient } from '@/shared/lib/public-api-client';

import type {
  GetPublicPostsOptions,
  PaginatedPublicPosts,
  PublicPostDetail,
  PublicPostListItem,
  PublicPostCategory,
} from '../types/post.types';

function buildPublicPostsPath(options: GetPublicPostsOptions = {}) {
  const params = new URLSearchParams();

  params.set('page', String(options.page ?? 1));
  params.set('limit', String(options.limit ?? 12));

  const search = options.search?.trim();
  if (search) {
    params.set('search', search);
  }

  if (options.categorySlug) {
    params.set('categorySlug', options.categorySlug);
  }

  if (options.isFeatured !== undefined) {
    params.set('isFeatured', String(options.isFeatured));
  }

  return `/posts/public?${params.toString()}`;
}

export async function getPublicFeaturedPosts(
  options: Omit<GetPublicPostsOptions, 'isFeatured'> = {},
): Promise<PublicPostListItem[]> {
  const response = await publicApiClient<PaginatedPublicPosts>(
    buildPublicPostsPath({
      ...options,
      isFeatured: true,
    }),
  );

  return response.data;
}

export async function getPublicPosts(
  options: GetPublicPostsOptions = {},
): Promise<PaginatedPublicPosts> {
  return publicApiClient<PaginatedPublicPosts>(buildPublicPostsPath(options), {
    signal: options.signal,
  });
}

export function getPublicPostBySlug(slug: string): Promise<PublicPostDetail> {
  return publicApiClient<PublicPostDetail>(
    `/posts/public/${encodeURIComponent(slug)}`,
  );
}

export function getPublicPostCategories(): Promise<PublicPostCategory[]> {
  return publicApiClient<PublicPostCategory[]>('/posts/public/categories', {
    next: { revalidate: 300 },
  });
}
