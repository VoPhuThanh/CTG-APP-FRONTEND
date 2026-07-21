import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import {
  getPublicClubBySlug,
  getPublicClubs,
} from '@/modules/clubs/api/club.api';
import { ClubFacilitiesSection } from '@/modules/clubs/components/club-facilities-section';
import { ClubImageGallery } from '@/modules/clubs/components/club-image-gallery';
import { ClubIntroductionSection } from '@/modules/clubs/components/club-introduction-section';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { DetailPageHeading } from '@/shared/components/pages/detail-page-heading';
import { PublicApiError } from '@/shared/lib/public-api-client';
import { getLocalizedName } from '@/shared/utils/localized-field';

type ClubDetailPageProps = {
  params: Promise<{
    locale: Locale;
    slug: string;
  }>;
};

export default async function ClubDetailPage({
  params,
}: Readonly<ClubDetailPageProps>) {
  const { locale, slug } = await params;

  let club: PublicClub;

  try {
    club = await getPublicClubBySlug(slug);
  } catch (error) {
    if (error instanceof PublicApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  const [t, allClubs] = await Promise.all([
    getTranslations({
      locale,
      namespace: 'clubs',
    }),
    getPublicClubs(),
  ]);

  const clubName = getLocalizedName(club, locale);

  const clubTourOptions = allClubs.map((item) => ({
    id: item.id,
    label: getLocalizedName(item, locale),
  }));

  return (
    <main>
      <DetailPageHeading
        title={clubName}
        breadcrumbs={[
          {
            label: t('detail.breadcrumbClubs'),
            href: '/clubs',
          },
          { label: clubName },
        ]}
      />

      <MainPageBanner
        page="clubs"
        imageAsset={club.coverImageAsset}
        locale={locale}
        imageAlt={t('detail.bannerAlt', {
          clubName,
        })}
        priority
      />

      <ClubIntroductionSection
        club={club}
        locale={locale}
        addressLabel={t('detail.address')}
        openingHoursLabel={t('detail.openingHours')}
        phoneLabel={t('detail.phone')}
        scheduleButtonLabel={t('detail.viewSchedule')}
        membershipsButtonLabel={t('detail.viewMemberships')}
      />

      <ClubImageGallery
        clubName={clubName}
        locale={locale}
        coverImageAsset={club.coverImageAsset}
        galleryMedia={club.galleryMedia}
        openImageLabel={t('detail.openGalleryImage')}
        closeLabel={t('detail.closeGallery')}
      />

      <ClubFacilitiesSection facilities={club.facilities} locale={locale} />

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
