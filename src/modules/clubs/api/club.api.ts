import type { PublicClub } from '@/modules/clubs/types/club.types';
import { publicApiClient } from '@/shared/lib/public-api-client';

export function getPublicClubs(): Promise<PublicClub[]> {
  return publicApiClient<PublicClub[]>('/clubs/public');
}

export function getPublicFeaturedClubs(): Promise<PublicClub[]> {
  return publicApiClient<PublicClub[]>('/clubs/public/featured');
}

export function getPublicClubBySlug(slug: string): Promise<PublicClub> {
  return publicApiClient<PublicClub>(
    `/clubs/public/${encodeURIComponent(slug)}`,
  );
}
