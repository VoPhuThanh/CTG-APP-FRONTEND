'use client';

import { LoaderCircle } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { Link } from '@/i18n/navigation';
import { createPublicCustomerLead } from '@/modules/customer-leads/api/customer-lead.api';
import {
  buildContactLeadPayload,
  INITIAL_CONTACT_FORM_VALUES,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  type ContactValidationMessages,
  validateContactForm,
} from '@/modules/contacts/utils/contact-form';

export type ContactFormLabels = {
  fullName: string;
  phone: string;
  email: string;
  message: string;
  privacyConsentBefore: string;
  privacyPolicyLabel: string;
  privacyConsentAfter: string;
  promotionConsent: string;
  submit: string;
  submitting: string;
  success: string;
  error: string;
  validation: ContactValidationMessages;
};

type ContactFormProps = {
  labels: ContactFormLabels;
};

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

const fieldClassName =
  'w-full border border-transparent bg-slate-100 px-5 font-body text-base font-normal leading-6 text-[#454545] outline-none transition placeholder:text-slate-500 focus:border-[#a50000] focus:bg-white focus:ring-2 focus:ring-[#a50000]/15';

export function ContactForm({ labels }: Readonly<ContactFormProps>) {
  const [values, setValues] = useState<ContactFormValues>(
    INITIAL_CONTACT_FORM_VALUES,
  );
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');

  function updateField<K extends ContactFormField>(
    field: K,
    value: ContactFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[field];
      return nextErrors;
    });

    if (status !== 'idle') {
      setStatus('idle');
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === 'submitting') {
      return;
    }

    const nextErrors = validateContactForm(values, labels.validation);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus('submitting');

    try {
      await createPublicCustomerLead(buildContactLeadPayload(values));
      setValues(INITIAL_CONTACT_FORM_VALUES);
      setErrors({});
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  function errorId(field: ContactFormField) {
    return errors[field] ? `contact-${field}-error` : undefined;
  }

  return (
    <form className="font-body" noValidate onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label className="sr-only" htmlFor="contact-full-name">
            {labels.fullName}
          </label>
          <input
            id="contact-full-name"
            type="text"
            autoComplete="name"
            maxLength={150}
            value={values.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            placeholder={labels.fullName}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errorId('fullName')}
            className={`${fieldClassName} h-13`}
          />
          {errors.fullName ? (
            <p
              id="contact-fullName-error"
              className="mt-1 text-sm leading-5 text-[#a50000]"
            >
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label className="sr-only" htmlFor="contact-phone">
            {labels.phone}
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            value={values.phoneNumber}
            onChange={(event) => updateField('phoneNumber', event.target.value)}
            placeholder={labels.phone}
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errorId('phoneNumber')}
            className={`${fieldClassName} h-13`}
          />
          {errors.phoneNumber ? (
            <p
              id="contact-phoneNumber-error"
              className="mt-1 text-sm leading-5 text-[#a50000]"
            >
              {errors.phoneNumber}
            </p>
          ) : null}
        </div>

        <div>
          <label className="sr-only" htmlFor="contact-email">
            {labels.email}
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder={labels.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errorId('email')}
            className={`${fieldClassName} h-13`}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              className="mt-1 text-sm leading-5 text-[#a50000]"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label className="sr-only" htmlFor="contact-message">
            {labels.message}
          </label>
          <textarea
            id="contact-message"
            maxLength={5000}
            rows={5}
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
            placeholder={labels.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errorId('message')}
            className={`${fieldClassName} min-h-32 resize-y py-3`}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              className="mt-1 text-sm leading-5 text-[#a50000]"
            >
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 space-y-3 text-base font-normal leading-6 text-[#454545]">
        <div>
          <div className="flex items-start gap-3">
            <input
              id="contact-privacy-consent"
              type="checkbox"
              checked={values.consentAccepted}
              onChange={(event) =>
                updateField('consentAccepted', event.target.checked)
              }
              aria-invalid={Boolean(errors.consentAccepted)}
              aria-describedby={errorId('consentAccepted')}
              className="mt-1 size-4 shrink-0 accent-[#a50000]"
            />
            <label htmlFor="contact-privacy-consent">
              {labels.privacyConsentBefore}{' '}
              <Link
                href="/privacy-policy"
                className="font-medium text-[#a50000] transition-colors hover:text-[#870000] hover:underline"
              >
                {labels.privacyPolicyLabel}
              </Link>{' '}
              {labels.privacyConsentAfter}
            </label>
          </div>
          {errors.consentAccepted ? (
            <p
              id="contact-consentAccepted-error"
              className="mt-1 pl-7 text-sm leading-5 text-[#a50000]"
            >
              {errors.consentAccepted}
            </p>
          ) : null}
        </div>

        <div className="flex items-start gap-3">
          <input
            id="contact-promotion-consent"
            type="checkbox"
            checked={values.promotionConsentAccepted}
            onChange={(event) =>
              updateField('promotionConsentAccepted', event.target.checked)
            }
            className="mt-1 size-4 shrink-0 accent-[#a50000]"
          />
          <label htmlFor="contact-promotion-consent">
            {labels.promotionConsent}
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 inline-flex min-h-13 min-w-28 items-center justify-center gap-2 bg-[#a50000] px-7 py-3 text-base font-bold text-white uppercase transition-colors hover:bg-[#870000] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            {labels.submitting}
          </>
        ) : (
          labels.submit
        )}
      </button>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-4 min-h-6 text-base font-normal leading-6"
      >
        {status === 'success' ? (
          <p className="text-emerald-700">{labels.success}</p>
        ) : null}
        {status === 'error' ? (
          <p role="alert" className="text-[#a50000]">
            {labels.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
