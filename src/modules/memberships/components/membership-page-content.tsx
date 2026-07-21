'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';

import type { Locale } from '@/i18n/routing';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { MembershipComparison } from '@/modules/memberships/components/membership-comparison';
import { MembershipConfigurator } from '@/modules/memberships/components/membership-configurator';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { getLocalizedMembershipName } from '@/modules/memberships/utils/membership-localization';
import {
  getInitialMembershipPageSelection,
  resolveMembershipPageSelection,
  selectMembershipLevel,
  selectMembershipPlan,
} from '@/modules/memberships/utils/membership-page-state';
import { sortMembershipLevels } from '@/modules/memberships/utils/membership-selection';
import { ClubTourRegistrationSection } from '@/shared/components/forms/club-tour-registration-section';
import { getLocalizedName } from '@/shared/utils/localized-field';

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
  const [selection, setSelection] = useState(() =>
    getInitialMembershipPageSelection(levels),
  );
  const { level: selectedLevel, plan: selectedPlan } =
    resolveMembershipPageSelection(levels, selection);

  function handleSelectLevel(levelId: string) {
    setSelection((current) => selectMembershipLevel(levels, current, levelId));
  }

  function handleSelectPlan(planId: string) {
    setSelection((current) => selectMembershipPlan(levels, current, planId));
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

  const selectedLevelName = getLocalizedMembershipName(
    selectedLevel,
    locale,
    selectedLevel.slug,
  );

  return (
    <>
      <MembershipConfigurator
        levels={levels}
        selectedLevel={selectedLevel}
        selectedPlan={selectedPlan}
        selectedLevelName={selectedLevelName}
        locale={locale}
        labels={{
          levelSelector: t('configurator.levelSelector'),
          planSelector: t('configurator.planSelector'),
          recommended: t('configurator.recommended'),
          duration: t('pricing.duration'),
          totalPrice: t('pricing.total'),
          monthlyEstimate: t('pricing.monthlyEstimate'),
          dailyEstimate: t('pricing.dailyEstimate'),
          pricingUnavailable: t('pricing.unavailable'),
          durationUnit: t('pricing.durationUnit'),
          durationValue: (months) => t('pricing.durationValue', { months }),
        }}
        onSelectLevel={handleSelectLevel}
        onSelectPlan={handleSelectPlan}
      />

      <MembershipComparison
        id={COMPARISON_ID}
        levels={levels}
        locale={locale}
        labels={{
          title: t('comparison.title'),
          included: t('comparison.included'),
          notIncluded: t('comparison.notIncluded'),
          unavailable: t('benefits.unavailable'),
          benefitColumn: t('comparison.benefitColumn'),
          tableCaption: t('comparison.tableCaption'),
        }}
      />

      {registrationSection}
    </>
  );
}
