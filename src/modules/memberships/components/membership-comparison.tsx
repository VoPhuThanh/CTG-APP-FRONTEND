import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import { MembershipBenefitsTable } from '@/modules/memberships/components/membership-benefits-table';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { getMembershipBenefitUnion } from '@/modules/memberships/utils/membership-comparison';
import { Reveal } from '@/shared/components/motion/reveal';

type MembershipComparisonLabels = {
  title: string;
  included: string;
  notIncluded: string;
  unavailable: string;
  benefitColumn: string;
  tableCaption: string;
};

type MembershipComparisonProps = {
  id: string;
  levels: PublicMembershipLevel[];
  locale: Locale;
  labels: MembershipComparisonLabels;
};

export function MembershipComparison({
  id,
  levels,
  locale,
  labels,
}: Readonly<MembershipComparisonProps>) {
  const benefits = getMembershipBenefitUnion(levels);

  return (
    <Reveal direction="up" distance={20} once>
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="relative isolate overflow-hidden px-2 py-9 sm:px-8 sm:py-12 lg:py-16"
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
          className="absolute inset-0 -z-20 bg-slate-950/52"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(2,6,23,0.24),transparent_45%,rgba(127,29,29,0.18))]"
        />

        <div className="mx-auto max-w-6xl">
          <h2 id={`${id}-title`} className="sr-only">
            {labels.title}
          </h2>

          {benefits.length > 0 ? (
            <MembershipBenefitsTable
              levels={levels}
              benefits={benefits}
              locale={locale}
              benefitColumnLabel={labels.benefitColumn}
              tableCaption={labels.tableCaption}
              includedLabel={labels.included}
              notIncludedLabel={labels.notIncluded}
            />
          ) : (
            <div className="border-l-4 border-red-700 bg-white px-5 py-12 text-center text-sm font-semibold text-slate-600 shadow-xl">
              {labels.unavailable}
            </div>
          )}
        </div>
      </section>
    </Reveal>
  );
}
