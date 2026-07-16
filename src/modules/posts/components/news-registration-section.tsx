import { AlertCircle } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { getLocalizedName } from '@/shared/utils/localized-field';

type NewsRegistrationSectionProps = {
  locale: Locale;
  clubs: PublicClub[];
  hasError: boolean;
};

export async function NewsRegistrationSection({
  locale,
  clubs,
  hasError,
}: Readonly<NewsRegistrationSectionProps>) {
  const [t, tRegistration] = await Promise.all([
    getTranslations({ locale, namespace: 'news' }),
    getTranslations({ locale, namespace: 'clubs.registration' }),
  ]);

  if (hasError) {
    return (
      <section className="bg-slate-950 px-5 py-12 text-white sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
          <AlertCircle aria-hidden="true" className="size-8 text-red-400" />
          <h2 className="text-xl font-black uppercase">
            {t('registrationUnavailable.title')}
          </h2>
          <p className="max-w-xl text-white/70">
            {t('registrationUnavailable.description')}
          </p>
          <a
            href=""
            className="mt-2 bg-red-700 px-5 py-3 text-sm font-extrabold uppercase transition hover:bg-red-800"
          >
            {t('actions.retry')}
          </a>
        </div>
      </section>
    );
  }

  return (
    <ClubTourRegistrationSection
      clubs={clubs.map((club) => ({
        id: club.id,
        label: getLocalizedName(club, locale),
      }))}
      title={tRegistration('title')}
      fullNamePlaceholder={tRegistration('fullNamePlaceholder')}
      phonePlaceholder={tRegistration('phonePlaceholder')}
      clubPlaceholder={tRegistration('clubPlaceholder')}
      callTimePlaceholder={tRegistration('callTimePlaceholder')}
      privacyConsentBefore={tRegistration('privacyConsentBefore')}
      privacyPolicyLabel={tRegistration('privacyPolicyLabel')}
      privacyConsentAfter={tRegistration('privacyConsentAfter')}
      promotionConsentLabel={tRegistration('promotionConsentLabel')}
      submitLabel={tRegistration('submit')}
      submittingLabel={tRegistration('submitting')}
      successMessage={tRegistration('success')}
      errorMessage={tRegistration('error')}
      backgroundImageSrc="/images/club-tour-registration-bg.jpg"
    />
  );
}
