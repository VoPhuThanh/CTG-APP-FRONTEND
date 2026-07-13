import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPublicClubBySlug } from '@/modules/clubs/api/club.api';
import { ClubDetailHeading } from '@/modules/clubs/components/club-detail-heading';
import { ClubIntroductionSection } from '@/modules/clubs/components/club-introduction-section';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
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

  const t = await getTranslations({
    locale,
    namespace: 'clubs.detail',
  });

  const clubName = getLocalizedName(club, locale);

  return (
    <main>
      <ClubDetailHeading
        clubName={clubName}
        clubsLabel={t('breadcrumbClubs')}
      />

      <MainPageBanner
        page="clubs"
        imageSrc={club.coverImageUrl}
        imageAlt={t('bannerAlt', {
          clubName,
        })}
        priority
      />

      <ClubIntroductionSection
        club={club}
        locale={locale}
        addressLabel={t('address')}
        openingHoursLabel={t('openingHours')}
        phoneLabel={t('phone')}
        scheduleButtonLabel={t('viewSchedule')}
        membershipsButtonLabel={t('viewMemberships')}
      />
    </main>
  );
}
