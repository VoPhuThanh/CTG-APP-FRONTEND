import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPageBanner } from '@/modules/banners/api/banner.api';
import { getPublicClubs } from '@/modules/clubs/api/club.api';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { getPublicMembershipLevels } from '@/modules/memberships/api/membership.api';
import { MembershipPageContent } from '@/modules/memberships/components/membership-page-content';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';

type MembershipsPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

type MembershipsResult = {
  data: PublicMembershipLevel[];
  hasError: boolean;
};

type ClubsResult = {
  data: PublicClub[];
  hasError: boolean;
};

export default async function MembershipsPage({
  params,
}: Readonly<MembershipsPageProps>) {
  const { locale } = await params;

  const [t, membershipsResult, clubsResult, banner] = await Promise.all([
    getTranslations({ locale, namespace: 'memberships' }),
    getPublicMembershipLevels()
      .then<MembershipsResult>((data) => ({ data, hasError: false }))
      .catch<MembershipsResult>(() => ({ data: [], hasError: true })),
    getPublicClubs()
      .then<ClubsResult>((data) => ({ data, hasError: false }))
      .catch<ClubsResult>(() => ({ data: [], hasError: true })),
    getPageBanner('memberships'),
  ]);

  return (
    <main>
      <MainPageBanner
        page="memberships"
        imageAsset={banner?.imageAsset ?? null}
        mobileImageAsset={banner?.mobileImageAsset ?? null}
        locale={locale}
        title={t('banner.title')}
        imageAlt={t('banner.imageAlt')}
        priority
      />

      <MembershipPageContent
        initialLevels={membershipsResult.data}
        clubs={clubsResult.data}
        hasMembershipError={membershipsResult.hasError}
        hasClubsError={clubsResult.hasError}
      />
    </main>
  );
}
