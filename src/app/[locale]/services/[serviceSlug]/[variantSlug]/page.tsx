import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPublicClubs } from '@/modules/clubs/api/club.api';
import { getPublicServiceVariantBySlug } from '@/modules/services/api/service.api';
import { ServiceVariantBenefits } from '@/modules/services/components/service-variant-benefits';
import {
  ServiceVariantFacts,
  type ServiceVariantFact,
} from '@/modules/services/components/service-variant-facts';
import { ServiceVariantIntroduction } from '@/modules/services/components/service-variant-introduction';
import type {
  PublicServiceVariantDetail,
  PublicServiceVariantSkillLevel,
} from '@/modules/services/types/service.types';
import { getRenderableServiceImageSource } from '@/modules/services/utils/service-image';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { DetailPageHeading } from '@/shared/components/pages/detail-page-heading';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { PublicApiError } from '@/shared/lib/public-api-client';
import {
  getLocalizedDescription,
  getLocalizedName,
  getLocalizedShortDescription,
} from '@/shared/utils/localized-field';

type ServiceVariantDetailPageProps = {
  params: Promise<{
    locale: Locale;
    serviceSlug: string;
    variantSlug: string;
  }>;
};

const SKILL_LEVEL_KEYS: Record<PublicServiceVariantSkillLevel, string> = {
  beginner: 'beginner',
  intermediate: 'intermediate',
  advanced: 'advanced',
  all_levels: 'allLevels',
};

async function getVariantOrNotFound(
  serviceSlug: string,
  variantSlug: string,
): Promise<PublicServiceVariantDetail> {
  try {
    return await getPublicServiceVariantBySlug(serviceSlug, variantSlug);
  } catch (error) {
    if (error instanceof PublicApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
}

export default async function ServiceVariantDetailPage({
  params,
}: Readonly<ServiceVariantDetailPageProps>) {
  const { locale, serviceSlug, variantSlug } = await params;

  const [variant, t, tRegistration] = await Promise.all([
    getVariantOrNotFound(serviceSlug, variantSlug),
    getTranslations({ locale, namespace: 'services' }),
    getTranslations({ locale, namespace: 'clubs.registration' }),
  ]);

  const fallbackClubs =
    variant.clubs.length === 0 ? await getPublicClubs() : [];
  const registrationClubs =
    variant.clubs.length > 0 ? variant.clubs : fallbackClubs;
  const variantName = getLocalizedName(variant, locale);
  const serviceName = getLocalizedName(variant.service, locale);
  const shortDescription = getLocalizedShortDescription(variant, locale);
  const longDescription = getLocalizedDescription(variant, locale);
  const bannerImageSrc =
    getRenderableServiceImageSource(variant.bannerImageUrl) ??
    getRenderableServiceImageSource(variant.imageUrl);
  const modelImageSrc = getRenderableServiceImageSource(variant.modelImageUrl);
  const clubNames = variant.clubs.map((club) => getLocalizedName(club, locale));
  const availableClubs =
    clubNames.length === 0
      ? t('detail.facts.clubs.updating')
      : clubNames.length <= 2
        ? new Intl.ListFormat(locale, {
            style: 'short',
            type: 'conjunction',
          }).format(clubNames)
        : t('detail.facts.clubs.count', { count: clubNames.length });
  const calories =
    variant.caloriesBurnedMin !== null && variant.caloriesBurnedMax !== null
      ? t('detail.facts.calories.range', {
          min: variant.caloriesBurnedMin,
          max: variant.caloriesBurnedMax,
        })
      : variant.caloriesBurnedMin !== null
        ? t('detail.facts.calories.from', {
            min: variant.caloriesBurnedMin,
          })
        : variant.caloriesBurnedMax !== null
          ? t('detail.facts.calories.upTo', {
              max: variant.caloriesBurnedMax,
            })
          : t('detail.facts.unavailable');
  const skillKey = SKILL_LEVEL_KEYS[variant.skillLevel] ?? 'unknown';
  const facts: [
    ServiceVariantFact,
    ServiceVariantFact,
    ServiceVariantFact,
    ServiceVariantFact,
  ] = [
    {
      label: t('detail.facts.duration.label'),
      value:
        variant.durationMinutes === null
          ? t('detail.facts.unavailable')
          : t('detail.facts.duration.value', {
              minutes: variant.durationMinutes,
            }),
    },
    {
      label: t('detail.facts.calories.label'),
      value: calories,
    },
    {
      label: t('detail.facts.clubs.label'),
      value: availableClubs,
    },
    {
      label: t('detail.facts.skill.label'),
      value: t(`detail.facts.skill.levels.${skillKey}`),
    },
  ];

  return (
    <main>
      <DetailPageHeading
        title={variantName}
        breadcrumbs={[
          {
            label: t('detail.breadcrumbServices'),
            href: '/services',
          },
          {
            label: serviceName,
            href: `/services?service=${encodeURIComponent(variant.service.slug)}`,
          },
          { label: variantName },
        ]}
      />

      <MainPageBanner
        page="services"
        title={variantName}
        titleAs="p"
        imageSrc={bannerImageSrc}
        imageAlt={t('detail.bannerAlt', { variantName })}
        size="detail"
        priority
      />

      <ServiceVariantIntroduction
        name={variantName}
        description={shortDescription}
        modelImageSrc={modelImageSrc}
        modelImageAlt={t('detail.modelAlt', { variantName })}
      />

      <ServiceVariantFacts
        facts={facts}
        previousLabel={t('detail.carousel.previousFact')}
        nextLabel={t('detail.carousel.nextFact')}
      />

      <ServiceVariantBenefits
        title={t('detail.benefits.title')}
        description={
          longDescription ||
          t('detail.benefits.fallbackDescription', { variantName })
        }
        labels={[
          t('detail.benefits.strength'),
          t('detail.benefits.flexibility'),
          t('detail.benefits.endurance'),
          t('detail.benefits.cardio'),
        ]}
        previousLabel={t('detail.carousel.previousBenefit')}
        nextLabel={t('detail.carousel.nextBenefit')}
      />

      <ClubTourRegistrationSection
        clubs={registrationClubs.map((club) => ({
          id: club.id,
          label: getLocalizedName(club, locale),
        }))}
        interestedServiceId={variant.service.id}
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
