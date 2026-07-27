import { publicApiClient } from '@/shared/lib/public-api-client';

import type { PublicContact } from '../types/contact.types';

export function getPublicContact(): Promise<PublicContact | null> {
  return publicApiClient<PublicContact | null>('/contacts/public');
}
