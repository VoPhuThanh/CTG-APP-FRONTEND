'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useState, type FormEvent } from 'react';

import { Link } from '@/i18n/navigation';
import { createPublicCustomerLead } from '@/modules/customer-leads/api/customer-lead.api';
import { Reveal } from '@/shared/components/motion/reveal';

const CALL_TIME_OPTIONS = [
  '9AM-12PM',
  '12PM-2PM',
  '2PM-5PM',
  '5PM-10PM',
] as const;

type ClubTourOption = {
  id: string;
  label: string;
};

type ClubTourRegistrationSectionProps = {
  clubs: ClubTourOption[];
  title: string;
  fullNamePlaceholder: string;
  phonePlaceholder: string;
  clubPlaceholder: string;
  callTimePlaceholder: string;
  privacyConsentBefore: string;
  privacyPolicyLabel: string;
  privacyConsentAfter: string;
  promotionConsentLabel: string;
  submitLabel: string;
  submittingLabel: string;
  successMessage: string;
  errorMessage: string;
  backgroundImageSrc?: string;
  interestedServiceId?: string;
  interestedMembershipLevelId?: string;
};

type RegistrationFormState = {
  fullName: string;
  phoneNumber: string;
  preferredClubId: string;
  preferredCallTime: string;
  consentAccepted: boolean;
  promotionConsentAccepted: boolean;
};

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FORM_STATE: RegistrationFormState = {
  fullName: '',
  phoneNumber: '',
  preferredClubId: '',
  preferredCallTime: '',
  consentAccepted: false,
  promotionConsentAccepted: false,
};

export function ClubTourRegistrationSection({
  clubs,
  title,
  fullNamePlaceholder,
  phonePlaceholder,
  clubPlaceholder,
  callTimePlaceholder,
  privacyConsentBefore,
  privacyPolicyLabel,
  privacyConsentAfter,
  promotionConsentLabel,
  submitLabel,
  submittingLabel,
  successMessage,
  errorMessage,
  backgroundImageSrc = '/images/club-tour-registration-bg.jpg',
  interestedServiceId,
  interestedMembershipLevelId,
}: Readonly<ClubTourRegistrationSectionProps>) {
  const [form, setForm] = useState<RegistrationFormState>(INITIAL_FORM_STATE);
  const [status, setStatus] = useState<SubmissionStatus>('idle');

  function updateField<K extends keyof RegistrationFormState>(
    field: K,
    value: RegistrationFormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (status !== 'idle') {
      setStatus('idle');
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.consentAccepted) {
      return;
    }

    setStatus('submitting');

    try {
      await createPublicCustomerLead({
        fullName: form.fullName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        source: 'booking_form',
        preferredClubId: form.preferredClubId,
        preferredCallTime: form.preferredCallTime,
        interestedServiceId,
        interestedMembershipLevelId,
        consentAccepted: true,
        promotionConsentAccepted: form.promotionConsentAccepted,
      });

      setForm(INITIAL_FORM_STATE);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <Reveal direction="up" distance={36} once>
      <section className="relative isolate overflow-hidden px-5 text-white sm:px-8 py-8 sm:py-10 lg:min-h-104">
        <Image
          src={backgroundImageSrc}
          alt=""
          fill
          sizes="100vw"
          className="-z-30 object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-black/40"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-70"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, transparent 0, transparent 190px, rgba(255,255,255,0.10) 190px, rgba(255,255,255,0.10) 212px, transparent 212px, transparent 350px)',
          }}
        />

        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold uppercase tracking-wide sm:text-3xl lg:text-3xl">
            {title}
          </h2>

          <form onSubmit={handleSubmit} className="mt-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="sr-only" htmlFor="tour-full-name">
                {fullNamePlaceholder}
              </label>

              <input
                id="tour-full-name"
                type="text"
                value={form.fullName}
                onChange={(event) =>
                  updateField('fullName', event.target.value)
                }
                placeholder={fullNamePlaceholder}
                autoComplete="name"
                maxLength={150}
                required
                className="h-13 font-body w-full border border-white/25 bg-white px-6 text-base text-slate-800 outline-none placeholder:text-slate-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/30"
              />

              <label className="sr-only" htmlFor="tour-phone">
                {phonePlaceholder}
              </label>

              <input
                id="tour-phone"
                type="tel"
                value={form.phoneNumber}
                onChange={(event) =>
                  updateField('phoneNumber', event.target.value)
                }
                placeholder={phonePlaceholder}
                autoComplete="tel"
                maxLength={30}
                required
                className="h-13 font-body w-full border border-white/25 bg-white px-6 text-base text-slate-800 outline-none placeholder:text-slate-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/30"
              />
            </div>

            <div className="relative mt-5">
              <label className="sr-only" htmlFor="tour-preferred-club">
                {clubPlaceholder}
              </label>

              <select
                id="tour-preferred-club"
                value={form.preferredClubId}
                onChange={(event) =>
                  updateField('preferredClubId', event.target.value)
                }
                required
                className="h-13 font-body w-full appearance-none border border-white/25 bg-white px-6 pr-12 text-base text-slate-800 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/30"
              >
                <option value="" disabled>
                  {clubPlaceholder}
                </option>

                {clubs.map((club) => (
                  <option key={club.id} value={club.id}>
                    {club.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-slate-700"
              />
            </div>

            <div className="relative mt-5">
              <label className="sr-only" htmlFor="tour-call-time">
                {callTimePlaceholder}
              </label>

              <select
                id="tour-call-time"
                value={form.preferredCallTime}
                onChange={(event) =>
                  updateField('preferredCallTime', event.target.value)
                }
                required
                className="h-13 font-body w-full appearance-none border border-white/25 bg-white px-6 pr-12 text-base text-slate-800 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/30"
              >
                <option value="" disabled>
                  {callTimePlaceholder}
                </option>

                {CALL_TIME_OPTIONS.map((callTime) => (
                  <option key={callTime} value={callTime}>
                    {callTime}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-slate-700"
              />
            </div>

            <div className="mt-6 font-body space-y-5 text-normal font-normal leading-6 sm:text-base">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={form.consentAccepted}
                  onChange={(event) =>
                    updateField('consentAccepted', event.target.checked)
                  }
                  required
                  className="mt-1 size-4 shrink-0 accent-red-700"
                />

                <span>
                  {privacyConsentBefore}{' '}
                  <Link
                    href="/privacy-policy"
                    className="font-bold hover:underline underline-offset-2 transition"
                  >
                    {privacyPolicyLabel}
                  </Link>{' '}
                  {privacyConsentAfter}
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={form.promotionConsentAccepted}
                  onChange={(event) =>
                    updateField(
                      'promotionConsentAccepted',
                      event.target.checked,
                    )
                  }
                  className="mt-1 size-4 shrink-0 accent-red-700"
                />

                <span>{promotionConsentLabel}</span>
              </label>
            </div>

            <div className="mt-5 flex flex-col items-center">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="min-h-13 bg-red-700 px-9 py-3 text-base font-extrabold uppercase text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {status === 'submitting' ? submittingLabel : submitLabel}
              </button>

              <div
                aria-live="polite"
                className="mt-4 min-h-6 text-center text-sm font-semibold"
              >
                {status === 'success' && (
                  <p className="text-emerald-300">{successMessage}</p>
                )}

                {status === 'error' && (
                  <p className="text-red-300">{errorMessage}</p>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>
    </Reveal>
  );
}
