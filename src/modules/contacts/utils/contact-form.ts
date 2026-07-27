import type { CreatePublicCustomerLeadInput } from '@/modules/customer-leads/types/customer-lead.types';

export type ContactFormValues = {
  fullName: string;
  phoneNumber: string;
  email: string;
  message: string;
  consentAccepted: boolean;
  promotionConsentAccepted: boolean;
};

export type ContactFormField = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export type ContactValidationMessages = {
  fullNameRequired: string;
  fullNameLength: string;
  phoneRequired: string;
  phoneLength: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageLength: string;
  consentRequired: string;
};

export const INITIAL_CONTACT_FORM_VALUES: ContactFormValues = {
  fullName: '',
  phoneNumber: '',
  email: '',
  message: '',
  consentAccepted: false,
  promotionConsentAccepted: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues,
  messages: ContactValidationMessages,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const fullName = values.fullName.trim();
  const phoneNumber = values.phoneNumber.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!fullName) {
    errors.fullName = messages.fullNameRequired;
  } else if (fullName.length > 150) {
    errors.fullName = messages.fullNameLength;
  }

  if (!phoneNumber) {
    errors.phoneNumber = messages.phoneRequired;
  } else if (phoneNumber.length > 30) {
    errors.phoneNumber = messages.phoneLength;
  }

  if (!email) {
    errors.email = messages.emailRequired;
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (!message) {
    errors.message = messages.messageRequired;
  } else if (message.length > 5000) {
    errors.message = messages.messageLength;
  }

  if (!values.consentAccepted) {
    errors.consentAccepted = messages.consentRequired;
  }

  return errors;
}

export function buildContactLeadPayload(
  values: ContactFormValues,
): CreatePublicCustomerLeadInput {
  return {
    fullName: values.fullName.trim(),
    phoneNumber: values.phoneNumber.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
    source: 'contact_form',
    consentAccepted: true,
    promotionConsentAccepted: values.promotionConsentAccepted,
  };
}
