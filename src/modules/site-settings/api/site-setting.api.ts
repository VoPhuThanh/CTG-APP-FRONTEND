import { publicApiClient } from '@/shared/lib/public-api-client';

import type { PublicSiteSetting } from '../types/site-setting.types';

export function getPublicSiteSettings(
  group?: string,
): Promise<PublicSiteSetting[]> {
  const params = new URLSearchParams();

  if (group) {
    params.set('group', group);
  }

  const query = params.toString();

  return publicApiClient<PublicSiteSetting[]>(
    `/site-settings/public${query ? `?${query}` : ''}`,
  );
}
