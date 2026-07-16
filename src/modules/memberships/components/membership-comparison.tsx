'use client';

import { ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { useMemo, useState } from 'react';

import type { Locale } from '@/i18n/routing';
import { DesktopMembershipComparison } from '@/modules/memberships/components/desktop-membership-comparison';
import { MobileMembershipComparison } from '@/modules/memberships/components/mobile-membership-comparison';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import {
  filterDesktopComparisonBenefits,
  filterPairwiseComparisonBenefits,
  getMembershipBenefitUnion,
} from '@/modules/memberships/utils/membership-comparison';
import { Reveal } from '@/shared/components/motion/reveal';

type MembershipComparisonLabels = {
  title: string;
  description: string;
  differencesOnly: string;
  selectedLevel: string;
  compareWith: string;
  included: string;
  notIncluded: string;
  details: string;
  noDifferences: string;
  collapse: string;
  benefitColumn: string;
  tableCaption: string;
};

type MembershipComparisonProps = {
  id: string;
  levels: PublicMembershipLevel[];
  selectedLevel: PublicMembershipLevel;
  comparisonLevel: PublicMembershipLevel;
  locale: Locale;
  labels: MembershipComparisonLabels;
  onSelectComparisonLevel: (levelId: string) => void;
  onCollapse: () => void;
};

export function MembershipComparison({
  id,
  levels,
  selectedLevel,
  comparisonLevel,
  locale,
  labels,
  onSelectComparisonLevel,
  onCollapse,
}: Readonly<MembershipComparisonProps>) {
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const benefitUnion = useMemo(
    () => getMembershipBenefitUnion(levels),
    [levels],
  );
  const desktopBenefits = useMemo(
    () =>
      filterDesktopComparisonBenefits(benefitUnion, levels, differencesOnly),
    [benefitUnion, differencesOnly, levels],
  );
  const mobileBenefits = useMemo(
    () =>
      filterPairwiseComparisonBenefits(
        benefitUnion,
        selectedLevel,
        comparisonLevel,
        differencesOnly,
      ),
    [benefitUnion, comparisonLevel, differencesOnly, selectedLevel],
  );
  const comparisonOptions = levels.filter(
    (level) => level.id !== selectedLevel.id,
  );

  return (
    <Reveal direction="up" distance={28} once>
      <section
        id={id}
        className="relative isolate overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
      >
        <Image
          src="/images/gym-stock-2.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-30 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-slate-950/82"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(185,28,28,0.35),transparent_38%)]"
        />

        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl text-white">
              <h2 className="text-2xl leading-tight font-black tracking-tight uppercase sm:text-3xl lg:text-4xl">
                {labels.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
                {labels.description}
              </p>
            </div>

            <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start bg-white px-4 py-3 text-sm font-bold text-slate-800 lg:self-auto">
              <input
                type="checkbox"
                checked={differencesOnly}
                onChange={(event) => setDifferencesOnly(event.target.checked)}
                className="size-4 accent-red-700"
              />
              {labels.differencesOnly}
            </label>
          </div>

          <div className="mt-8 hidden lg:block">
            <DesktopMembershipComparison
              levels={levels}
              benefits={desktopBenefits}
              selectedLevelId={selectedLevel.id}
              locale={locale}
              includedLabel={labels.included}
              notIncludedLabel={labels.notIncluded}
              detailsLabel={labels.details}
              noDifferencesLabel={labels.noDifferences}
              benefitColumnLabel={labels.benefitColumn}
              tableCaption={labels.tableCaption}
            />
          </div>

          <div className="mt-8 lg:hidden">
            <MobileMembershipComparison
              selectedLevel={selectedLevel}
              comparisonLevel={comparisonLevel}
              comparisonOptions={comparisonOptions}
              benefits={mobileBenefits}
              locale={locale}
              selectedLabel={labels.selectedLevel}
              compareWithLabel={labels.compareWith}
              includedLabel={labels.included}
              notIncludedLabel={labels.notIncluded}
              detailsLabel={labels.details}
              noDifferencesLabel={labels.noDifferences}
              onSelectComparisonLevel={onSelectComparisonLevel}
            />
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onCollapse}
              className="inline-flex min-h-12 items-center gap-2 bg-red-700 px-6 py-3 text-sm font-extrabold text-white uppercase transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ChevronUp aria-hidden="true" className="size-4" />
              {labels.collapse}
            </button>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
