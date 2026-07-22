'use client';

import { CheckCircle2, LoaderCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FormEvent, useEffect, useState } from 'react';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { createPublicCustomerLead } from '@/modules/customer-leads/api/customer-lead.api';
import type {
  CustomerLeadGender,
  PublicCustomerLeadResponse,
} from '@/modules/customer-leads/types/customer-lead.types';
import { Reveal } from '@/shared/components/motion/reveal';
import { StaticCornerBreadcrumb } from '@/shared/components/media/corner-breadcrumb-hover';

type HomeBmiSectionProps = {
  locale: Locale;
};

type BmiFormValues = {
  heightCm: string;
  weightKg: string;
  age: string;
  gender: CustomerLeadGender | '';
  fullName: string;
  phoneNumber: string;
  consentAccepted: boolean;
  promotionConsentAccepted: boolean;
};

type BmiFormErrors = Partial<Record<keyof BmiFormValues, string>>;

const INITIAL_VALUES: BmiFormValues = {
  heightCm: '',
  weightKg: '',
  age: '',
  gender: '',
  fullName: '',
  phoneNumber: '',
  consentAccepted: false,
  promotionConsentAccepted: false,
};

const fieldClassName =
  'h-12 w-full border border-transparent bg-slate-100 px-5 font-body text-base font-normal text-[#454545] outline-none transition placeholder:font-body placeholder:font-normal placeholder:text-[#454545] focus:border-red-800 focus:bg-white';

export function HomeBmiSection({ locale }: Readonly<HomeBmiSectionProps>) {
  const t = useTranslations('home.bmi');

  const [values, setValues] = useState<BmiFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<BmiFormErrors>({});
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [result, setResult] = useState<PublicCustomerLeadResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const homePath = locale === 'en' ? '/en' : '/';

  useEffect(() => {
    if (!result) {
      return;
    }

    const countdownInterval = window.setInterval(() => {
      setCountdown((current) => Math.max(current - 1, 0));
    }, 1000);

    const redirectTimeout = window.setTimeout(() => {
      window.location.replace(homePath);
    }, 5000);

    return () => {
      window.clearInterval(countdownInterval);
      window.clearTimeout(redirectTimeout);
    };
  }, [homePath, result]);

  function updateField<K extends keyof BmiFormValues>(
    field: K,
    value: BmiFormValues[K],
  ) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[field];

      return nextErrors;
    });

    setSubmissionError(null);
  }

  function validateForm(): BmiFormErrors {
    const nextErrors: BmiFormErrors = {};

    const heightCm = Number(values.heightCm);
    const weightKg = Number(values.weightKg);
    const age = Number(values.age);

    if (!Number.isInteger(heightCm) || heightCm < 50 || heightCm > 300) {
      nextErrors.heightCm = t('validation.height');
    }

    if (!Number.isFinite(weightKg) || weightKg <= 0 || weightKg > 999.99) {
      nextErrors.weightKg = t('validation.weight');
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
      nextErrors.age = t('validation.age');
    }

    if (!values.gender) {
      nextErrors.gender = t('validation.gender');
    }

    if (!values.fullName.trim()) {
      nextErrors.fullName = t('validation.fullName');
    } else if (values.fullName.trim().length > 150) {
      nextErrors.fullName = t('validation.fullNameLength');
    }

    if (!values.phoneNumber.trim()) {
      nextErrors.phoneNumber = t('validation.phoneNumber');
    } else if (values.phoneNumber.trim().length > 30) {
      nextErrors.phoneNumber = t('validation.phoneNumberLength');
    }

    if (!values.consentAccepted) {
      nextErrors.consentAccepted = t('validation.consent');
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const response = await createPublicCustomerLead({
        fullName: values.fullName.trim(),
        phoneNumber: values.phoneNumber.trim(),
        source: 'bmi_form',
        age: Number(values.age),
        gender: values.gender as CustomerLeadGender,
        heightCm: Number(values.heightCm),
        weightKg: Number(values.weightKg).toFixed(2),
        consentAccepted: true,
        promotionConsentAccepted: values.promotionConsentAccepted,
      });

      setCountdown(5);
      setResult(response);
    } catch {
      setSubmissionError(t('submitError'));
    } finally {
      setIsSubmitting(false);
    }
  }

  function redirectToHome() {
    window.location.replace(homePath);
  }

  return (
    <section className="bg-white px-5 py-14 text-slate-800 sm:px-8 sm:py-16 xl:py-24">
      <Reveal direction="up" distance={36}>
        <div className="mx-auto grid max-w-[1170px] items-center gap-10 xl:grid-cols-2 xl:gap-0">
          {/* Static model image */}
          <div className="relative isolate mx-auto aspect-[585/645] w-full max-w-[585px] overflow-visible">
            <StaticCornerBreadcrumb
              className="size-72 sm:size-96 xl:size-[30rem]"
              imageClassName="brightness-0 opacity-[0.08]"
            />

            <Image
              src="/images/bmi/bmi-text.png"
              alt={t('imageAlt')}
              fill
              sizes="(min-width: 1280px) 585px, (min-width: 640px) 80vw, 100vw"
              className="z-[3] object-contain object-bottom"
            />
          </div>

          {/* Form / success area */}
          <div className="xl:flex xl:min-h-[645px] xl:items-center xl:px-[45px]">
            <AnimatePresence mode="wait" initial={false}>
              {result ? (
                <motion.div
                  key="success"
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -20,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex min-h-142.5 flex-col items-center justify-center text-center"
                >
                  <div className="flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="size-11" aria-hidden="true" />
                  </div>

                  <h2 className="mt-7 text-3xl font-black uppercase tracking-wide text-slate-800">
                    {t('success.title')}
                  </h2>

                  <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                    {t('success.description')}
                  </p>

                  {result.bmiValue ? (
                    <div className="mt-8 border border-slate-200 bg-slate-50 px-10 py-6">
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                        {t('success.bmiLabel')}
                      </p>

                      <p className="mt-2 text-4xl font-black text-red-800">
                        {result.bmiValue}
                      </p>

                      {result.bmiCategory ? (
                        <p className="mt-2 font-semibold text-slate-700">
                          {t(`categories.${result.bmiCategory}`)}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  <p className="mt-7 text-sm text-slate-500">
                    {t('success.redirect', {
                      seconds: countdown,
                    })}
                  </p>

                  <button
                    type="button"
                    onClick={redirectToHome}
                    className="mt-6 h-12 bg-red-800 px-8 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-900"
                  >
                    {t('success.backHome')}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="w-full font-body"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  noValidate
                  onSubmit={handleSubmit}
                >
                  <h2 className="font-sans text-3xl font-black uppercase tracking-wide text-slate-700">
                    {t('title')}
                  </h2>

                  <div className="mt-5 space-y-2 font-body text-base font-normal leading-6 text-[#454545]">
                    <p>{t('intro')}</p>
                    <p>{t('description')}</p>
                  </div>

                  <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                    <div>
                      <input
                        type="number"
                        min={50}
                        max={300}
                        step={1}
                        inputMode="numeric"
                        placeholder={t('fields.height')}
                        value={values.heightCm}
                        onChange={(event) => {
                          updateField('heightCm', event.target.value);
                        }}
                        className={fieldClassName}
                      />

                      {errors.heightCm ? (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.heightCm}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <input
                        type="number"
                        min={1}
                        max={999.99}
                        step="0.01"
                        inputMode="decimal"
                        placeholder={t('fields.weight')}
                        value={values.weightKg}
                        onChange={(event) => {
                          updateField('weightKg', event.target.value);
                        }}
                        className={fieldClassName}
                      />

                      {errors.weightKg ? (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.weightKg}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <input
                        type="number"
                        min={1}
                        max={120}
                        step={1}
                        inputMode="numeric"
                        placeholder={t('fields.age')}
                        value={values.age}
                        onChange={(event) => {
                          updateField('age', event.target.value);
                        }}
                        className={fieldClassName}
                      />

                      {errors.age ? (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.age}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <select
                        value={values.gender}
                        onChange={(event) => {
                          updateField(
                            'gender',
                            event.target.value as CustomerLeadGender | '',
                          );
                        }}
                        className={fieldClassName}
                      >
                        <option value="">{t('fields.gender')}</option>
                        <option value="male">{t('genders.male')}</option>
                        <option value="female">{t('genders.female')}</option>
                        <option value="other">{t('genders.other')}</option>
                        <option value="prefer_not_to_say">
                          {t('genders.preferNotToSay')}
                        </option>
                      </select>

                      {errors.gender ? (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.gender}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <input
                        type="text"
                        maxLength={150}
                        autoComplete="name"
                        placeholder={t('fields.fullName')}
                        value={values.fullName}
                        onChange={(event) => {
                          updateField('fullName', event.target.value);
                        }}
                        className={fieldClassName}
                      />

                      {errors.fullName ? (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <input
                        type="tel"
                        maxLength={30}
                        autoComplete="tel"
                        placeholder={t('fields.phoneNumber')}
                        value={values.phoneNumber}
                        onChange={(event) => {
                          updateField('phoneNumber', event.target.value);
                        }}
                        className={fieldClassName}
                      />

                      {errors.phoneNumber ? (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.phoneNumber}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-start gap-3">
                      <input
                        id="bmi-consent"
                        type="checkbox"
                        checked={values.consentAccepted}
                        onChange={(event) => {
                          updateField('consentAccepted', event.target.checked);
                        }}
                        className="mt-1 size-4 shrink-0 accent-red-800"
                      />

                      <label
                        htmlFor="bmi-consent"
                        className="font-body text-base font-normal leading-5 text-[#454545]"
                      >
                        {t('consent.before')}{' '}
                        <Link
                          href="/privacy-policy"
                          className="font-bold text-red-800 transition hover:text-red-950 hover:underline"
                        >
                          {t('consent.link')}
                        </Link>{' '}
                        {t('consent.after')}
                      </label>
                    </div>

                    {errors.consentAccepted ? (
                      <p className="mt-1 pl-7 text-xs text-red-700">
                        {errors.consentAccepted}
                      </p>
                    ) : null}
                  </div>

                  {/* Optional promotion checkbox */}
                  <div className="mt-3 flex items-start gap-3">
                    <input
                      id="bmi-promotion-consent"
                      type="checkbox"
                      checked={values.promotionConsentAccepted}
                      onChange={(event) => {
                        updateField(
                          'promotionConsentAccepted',
                          event.target.checked,
                        );
                      }}
                      className="mt-1 size-4 shrink-0 accent-red-800"
                    />

                    <label
                      htmlFor="bmi-promotion-consent"
                      className="font-body text-base font-normal leading-5 text-[#454545]"
                    >
                      {t('promotionConsent')}
                    </label>
                  </div>

                  {submissionError ? (
                    <p
                      role="alert"
                      className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {submissionError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-4 inline-flex h-15 min-w-40 items-center justify-center gap-2 bg-red-800 px-8 font-body text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle
                          className="size-5 animate-spin"
                          aria-hidden="true"
                        />
                        {t('submitting')}
                      </>
                    ) : (
                      t('submit')
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
