export type CustomerLeadGender =
  'male' | 'female' | 'other' | 'prefer_not_to_say';

export type CustomerLeadSource =
  'booking_form' | 'bmi_form' | 'contact_form' | 'trial_form';

export type BmiCategory = 'underweight' | 'normal' | 'overweight' | 'obese';

export type CustomerLeadStatus =
  'new' | 'contacted' | 'converted' | 'closed' | 'spam';

export type CreatePublicCustomerLeadInput = {
  fullName?: string;
  phoneNumber: string;
  email?: string;
  message?: string;
  source: CustomerLeadSource;
  preferredClubId?: string;
  preferredCallTime?: string;
  age?: number;
  gender?: CustomerLeadGender;
  heightCm?: number;
  weightKg?: string;
  interestedServiceId?: string;
  interestedMembershipLevelId?: string;
  consentAccepted: true;
  promotionConsentAccepted: boolean;
};

export type PublicCustomerLeadResponse = {
  id: string;
  bmiValue: string | null;
  bmiCategory: BmiCategory | null;
  status: CustomerLeadStatus;
};
