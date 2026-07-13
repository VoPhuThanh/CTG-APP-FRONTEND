import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPublicClubs } from '@/modules/clubs/api/club.api';
import { ClubGallery } from '@/modules/clubs/components/club-gallery';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { getLocalizedName } from '@/shared/utils/localized-field';

type ClubsPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function ClubsPage({ params }: Readonly<ClubsPageProps>) {
  const { locale } = await params;

  const [t, clubs] = await Promise.all([
    getTranslations({
      locale,
      namespace: 'clubs',
    }),
    getPublicClubs(),
  ]);

  const clubTourOptions = clubs.map((club) => ({
    id: club.id,
    label: getLocalizedName(club, locale),
  }));

  return (
    <main>
      <MainPageBanner
        page="clubs"
        title={t('banner.title')}
        imageAlt={t('banner.imageAlt')}
        priority
      />

      <ClubGallery
        clubs={clubs}
        locale={locale}
        title={t('gallery.title')}
        description={t('gallery.description')}
        districtPlaceholder={t('gallery.districtPlaceholder')}
        allDistrictsLabel={t('gallery.allDistricts')}
        emptyLabel={t('gallery.empty')}
      />

      <ClubTourRegistrationSection
        clubs={clubTourOptions}
        title={t('registration.title')}
        fullNamePlaceholder={t('registration.fullNamePlaceholder')}
        phonePlaceholder={t('registration.phonePlaceholder')}
        clubPlaceholder={t('registration.clubPlaceholder')}
        callTimePlaceholder={t('registration.callTimePlaceholder')}
        privacyConsentBefore={t('registration.privacyConsentBefore')}
        privacyPolicyLabel={t('registration.privacyPolicyLabel')}
        privacyConsentAfter={t('registration.privacyConsentAfter')}
        promotionConsentLabel={t('registration.promotionConsentLabel')}
        submitLabel={t('registration.submit')}
        submittingLabel={t('registration.submitting')}
        successMessage={t('registration.success')}
        errorMessage={t('registration.error')}
        backgroundImageSrc="/images/club-tour-registration-bg.jpg"
      />
    </main>
  );
}
