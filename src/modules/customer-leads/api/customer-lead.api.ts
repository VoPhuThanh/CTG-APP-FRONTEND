import { publicApiClient } from '@/shared/lib/public-api-client';

import type {
  CreatePublicCustomerLeadInput,
  PublicCustomerLeadResponse,
} from '../types/customer-lead.types';

export function createPublicCustomerLead(
  input: CreatePublicCustomerLeadInput,
): Promise<PublicCustomerLeadResponse> {
  return publicApiClient<PublicCustomerLeadResponse>('/customer-leads/public', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
