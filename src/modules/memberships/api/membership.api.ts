import { publicApiClient } from '@/shared/lib/public-api-client';

import type { PublicMembershipLevel } from '../types/membership.types';

export function getPublicMembershipLevels(): Promise<PublicMembershipLevel[]> {
  return publicApiClient<PublicMembershipLevel[]>('/memberships/public/levels');
}
