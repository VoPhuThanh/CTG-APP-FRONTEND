import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPageBanner } from '@/modules/banners/api/banner.api';
import { getPublicClubs } from '@/modules/clubs/api/club.api';
import { getPublicServices } from '@/modules/services/api/service.api';
import { ServicePageContent } from '@/modules/services/components/service-page-content';
import type { PublicService } from '@/modules/services/types/service.types';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { getLocalizedName } from '@/shared/utils/localized-field';

type ServicesPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
  searchParams: Promise<{
    service?: string | string[];
  }>;
};

type ServicesResult = {
  data: PublicService[];
  hasError: boolean;
};

export default async function ServicesPage({
  params,
  searchParams,
}: Readonly<ServicesPageProps>) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);

  const [t, tRegistration, clubs, servicesResult, banner] = await Promise.all([
    getTranslations({ locale, namespace: 'services' }),
    getTranslations({ locale, namespace: 'clubs.registration' }),
    getPublicClubs().catch(() => []),
    getPublicServices()
      .then<ServicesResult>((data) => ({ data, hasError: false }))
      .catch<ServicesResult>(() => ({ data: [], hasError: true })),
    getPageBanner('services'),
  ]);

  const requestedSlug =
    typeof query.service === 'string' ? query.service : undefined;
  const initialSelectedSlug =
    servicesResult.data.find((service) => service.slug === requestedSlug)
      ?.slug ??
    servicesResult.data[0]?.slug ??
    '';

  const clubTourOptions = clubs.map((club) => ({
    id: club.id,
    label: getLocalizedName(club, locale),
  }));

  return (
    <main>
      <MainPageBanner
        page="services"
        imageAsset={banner?.imageAsset ?? null}
        mobileImageAsset={banner?.mobileImageAsset ?? null}
        locale={locale}
        title={t('banner.title')}
        imageAlt={t('banner.imageAlt')}
        priority
      />

      <ServicePageContent
        initialServices={servicesResult.data}
        initialSelectedSlug={initialSelectedSlug}
        initialServicesError={servicesResult.hasError}
        locale={locale}
      />

      <ClubTourRegistrationSection
        clubs={clubTourOptions}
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
    </main>
  );
}
