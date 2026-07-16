'use client';

import { AlertCircle, ChevronDown, RefreshCw } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';

import type { Locale } from '@/i18n/routing';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { MembershipComparison } from '@/modules/memberships/components/membership-comparison';
import { MembershipConfigurator } from '@/modules/memberships/components/membership-configurator';
import { SelectedMembershipBenefits } from '@/modules/memberships/components/selected-membership-benefits';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import {
  getDefaultMembershipLevel,
  getDefaultMembershipPlan,
  sortMembershipLevels,
} from '@/modules/memberships/utils/membership-selection';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { Reveal } from '@/shared/components/motion/reveal';
import {
  getLocalizedDescription,
  getLocalizedName,
  getLocalizedShortDescription,
} from '@/shared/utils/localized-field';

const COMPARISON_ID = 'membership-comparison';

type MembershipPageContentProps = {
  initialLevels: PublicMembershipLevel[];
  clubs: PublicClub[];
  hasMembershipError: boolean;
  hasClubsError: boolean;
};

export function MembershipPageContent({
  initialLevels,
  clubs,
  hasMembershipError,
  hasClubsError,
}: Readonly<MembershipPageContentProps>) {
  const locale = useLocale() as Locale;
  const t = useTranslations('memberships');
  const tRegistration = useTranslations('clubs.registration');
  const levels = useMemo(
    () => sortMembershipLevels(initialLevels),
    [initialLevels],
  );
  const defaultLevel = getDefaultMembershipLevel(levels);
  const [selectedLevelId, setSelectedLevelId] = useState(
    defaultLevel?.id ?? '',
  );
  const [selectedPlanId, setSelectedPlanId] = useState(
    getDefaultMembershipPlan(defaultLevel)?.id ?? '',
  );
  const [comparisonLevelId, setComparisonLevelId] = useState(
    levels.find((level) => level.id !== defaultLevel?.id)?.id ?? '',
  );
  const [isComparisonExpanded, setIsComparisonExpanded] = useState(false);

  const selectedLevel =
    levels.find((level) => level.id === selectedLevelId) ?? defaultLevel;
  const selectedPlan = selectedLevel?.plans.find(
    (plan) => plan.id === selectedPlanId,
  );
  const comparisonLevel =
    levels.find(
      (level) =>
        level.id === comparisonLevelId && level.id !== selectedLevel?.id,
    ) ?? levels.find((level) => level.id !== selectedLevel?.id);

  function handleSelectLevel(levelId: string) {
    const nextLevel = levels.find((level) => level.id === levelId);

    if (!nextLevel || nextLevel.id === selectedLevel?.id) {
      return;
    }

    setSelectedLevelId(nextLevel.id);
    setSelectedPlanId(getDefaultMembershipPlan(nextLevel)?.id ?? '');

    if (
      comparisonLevelId === nextLevel.id ||
      !levels.some((level) => level.id === comparisonLevelId)
    ) {
      setComparisonLevelId(
        levels.find((level) => level.id !== nextLevel.id)?.id ?? '',
      );
    }
  }

  function handleSelectPlan(planId: string) {
    if (selectedLevel?.plans.some((plan) => plan.id === planId)) {
      setSelectedPlanId(planId);
    }
  }

  const clubOptions = clubs.map((club) => ({
    id: club.id,
    label: getLocalizedName(club, locale),
  }));
  const registrationSection = hasClubsError ? (
    <section className="bg-slate-950 px-5 py-12 text-white sm:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
        <AlertCircle aria-hidden="true" className="size-8 text-red-400" />
        <h2 className="text-xl font-black uppercase">
          {t('registrationUnavailable.title')}
        </h2>
        <p className="text-white/70">
          {t('registrationUnavailable.description')}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 inline-flex min-h-11 items-center gap-2 bg-red-700 px-5 py-3 font-extrabold uppercase hover:bg-red-800"
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          {t('actions.retry')}
        </button>
      </div>
    </section>
  ) : (
    <ClubTourRegistrationSection
      clubs={clubOptions}
      interestedMembershipLevelId={selectedLevel?.id}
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
    />
  );

  if (hasMembershipError) {
    return (
      <>
        <section className="bg-slate-50 px-5 py-16 sm:px-8">
          <div
            role="alert"
            className="mx-auto flex max-w-3xl flex-col items-center gap-5 border border-red-200 bg-white px-6 py-12 text-center text-red-900"
          >
            <AlertCircle aria-hidden="true" className="size-10 text-red-700" />
            <h2 className="text-2xl font-black uppercase">
              {t('error.title')}
            </h2>
            <p className="leading-7">{t('error.description')}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-12 items-center gap-2 bg-red-700 px-6 py-3 font-extrabold text-white uppercase hover:bg-red-800"
            >
              <RefreshCw aria-hidden="true" className="size-4" />
              {t('actions.retry')}
            </button>
          </div>
        </section>

        {registrationSection}
      </>
    );
  }

  if (!selectedLevel) {
    return (
      <>
        <section className="bg-slate-50 px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-600">
            <h2 className="text-2xl font-black text-slate-900 uppercase">
              {t('empty.title')}
            </h2>
            <p className="mt-4 leading-7">{t('empty.description')}</p>
          </div>
        </section>

        {registrationSection}
      </>
    );
  }

  const selectedLevelName = getLocalizedName(selectedLevel, locale);
  const shortDescription = getLocalizedShortDescription(selectedLevel, locale);
  const longDescription = getLocalizedDescription(selectedLevel, locale);
  const showLongDescription =
    Boolean(longDescription.trim()) &&
    longDescription.trim() !== shortDescription.trim();

  return (
    <>
      <MembershipConfigurator
        levels={levels}
        selectedLevel={selectedLevel}
        selectedPlan={selectedPlan}
        locale={locale}
        labels={{
          eyebrow: t('configurator.eyebrow'),
          title: t('configurator.title'),
          levelSelector: t('configurator.levelSelector'),
          planSelector: t('configurator.planSelector'),
          recommended: t('configurator.recommended'),
          duration: t('pricing.duration'),
          totalPrice: t('pricing.total'),
          monthlyEstimate: t('pricing.monthlyEstimate'),
          dailyEstimate: t('pricing.dailyEstimate'),
          pricingUnavailable: t('pricing.unavailable'),
          durationUnit: t('pricing.durationUnit'),
          imageAlt: (name) => t('configurator.imageAlt', { name }),
          durationValue: (months) => t('pricing.durationValue', { months }),
        }}
        onSelectLevel={handleSelectLevel}
        onSelectPlan={handleSelectPlan}
      />

      {showLongDescription ? (
        <Reveal direction="up" distance={20} once>
          <section className="bg-white px-5 pt-4 pb-14 sm:px-8 sm:pb-16">
            <div className="mx-auto max-w-3xl border-l-4 border-red-700 pl-5 sm:pl-7">
              <h2 className="text-xl font-black text-slate-900 uppercase sm:text-2xl">
                {t('description.title', { name: selectedLevelName })}
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
                {longDescription}
              </p>
            </div>
          </section>
        </Reveal>
      ) : null}

      <SelectedMembershipBenefits
        level={selectedLevel}
        locale={locale}
        heading={t('benefits.title', { name: selectedLevelName })}
        unavailableLabel={t('benefits.unavailable')}
        detailsLabel={t('benefits.details')}
      />

      {levels.length > 1 && !isComparisonExpanded ? (
        <section className="bg-white px-5 pb-14 sm:px-8 sm:pb-16">
          <div className="mx-auto flex max-w-6xl justify-center">
            <button
              type="button"
              aria-expanded="false"
              aria-controls={COMPARISON_ID}
              onClick={() => setIsComparisonExpanded(true)}
              className="inline-flex min-h-13 items-center gap-2 bg-red-700 px-7 py-3 text-sm font-extrabold text-white uppercase transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
            >
              <ChevronDown aria-hidden="true" className="size-4" />
              {t('comparison.expand')}
            </button>
          </div>
        </section>
      ) : null}

      {isComparisonExpanded && comparisonLevel ? (
        <MembershipComparison
          id={COMPARISON_ID}
          levels={levels}
          selectedLevel={selectedLevel}
          comparisonLevel={comparisonLevel}
          locale={locale}
          labels={{
            title: t('comparison.title'),
            description: t('comparison.description'),
            differencesOnly: t('comparison.differencesOnly'),
            selectedLevel: t('comparison.selectedLevel'),
            compareWith: t('comparison.compareWith'),
            included: t('comparison.included'),
            notIncluded: t('comparison.notIncluded'),
            details: t('benefits.details'),
            noDifferences: t('comparison.noDifferences'),
            collapse: t('comparison.collapse'),
            benefitColumn: t('comparison.benefitColumn'),
            tableCaption: t('comparison.tableCaption'),
          }}
          onSelectComparisonLevel={setComparisonLevelId}
          onCollapse={() => setIsComparisonExpanded(false)}
        />
      ) : null}

      {registrationSection}
    </>
  );
}
