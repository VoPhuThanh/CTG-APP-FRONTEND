import { publicApiClient } from '@/shared/lib/public-api-client';

import type { PaginatedPublicPosts, PublicPost } from '../types/post.types';

type GetPublicPostsOptions = {
  limit?: number;
  categorySlug?: string;
  isFeatured?: boolean;
};

function buildPublicPostsPath(options: GetPublicPostsOptions = {}) {
  const params = new URLSearchParams();

  params.set('page', '1');
  params.set('limit', String(options.limit ?? 12));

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
): Promise<PublicPost[]> {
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
  return publicApiClient<PaginatedPublicPosts>(buildPublicPostsPath(options));
}

export function getPublicPostBySlug(slug: string): Promise<PublicPost> {
  return publicApiClient<PublicPost>(`/posts/public/${slug}`);
}
