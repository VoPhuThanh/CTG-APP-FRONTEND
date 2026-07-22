import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import { MembershipLevelSelector } from '@/modules/memberships/components/membership-level-selector';
import { MembershipPlanSelector } from '@/modules/memberships/components/membership-plan-selector';
import type {
  PublicMembershipLevel,
  PublicMembershipPlan,
} from '@/modules/memberships/types/membership.types';
import { getMembershipPricing } from '@/modules/memberships/utils/membership-price';
import { Reveal } from '@/shared/components/motion/reveal';
import { StaticCornerBreadcrumb } from '@/shared/components/media/corner-breadcrumb-hover';

type MembershipConfiguratorLabels = {
  levelSelector: string;
  planSelector: string;
  recommended: string;
  duration: string;
  totalPrice: string;
  monthlyEstimate: string;
  dailyEstimate: string;
  pricingUnavailable: string;
  durationUnit: string;
  durationValue: (months: number) => string;
};

type MembershipConfiguratorProps = {
  levels: PublicMembershipLevel[];
  selectedLevel: PublicMembershipLevel;
  selectedPlan: PublicMembershipPlan | undefined;
  selectedLevelName: string;
  locale: Locale;
  labels: MembershipConfiguratorLabels;
  onSelectLevel: (levelId: string) => void;
  onSelectPlan: (planId: string) => void;
};

type PriceFactProps = {
  label: string;
  value: string;
  featured?: boolean;
};

function PriceFact({
  label,
  value,
  featured = false,
}: Readonly<PriceFactProps>) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(9rem,auto)] items-baseline gap-6 py-2 font-body text-base leading-6">
      <dt className="font-normal text-[#454545]">{label}</dt>

      <dd
        className={`text-right font-bold break-words ${
          featured ? 'text-red-700' : 'text-[#454545]'
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export function MembershipConfigurator({
  levels,
  selectedLevel,
  selectedPlan,
  selectedLevelName,
  locale,
  labels,
  onSelectLevel,
  onSelectPlan,
}: Readonly<MembershipConfiguratorProps>) {
  const pricing = getMembershipPricing(selectedPlan, locale);

  return (
    <Reveal direction="up" distance={20} once>
      <section className="relative isolate overflow-hidden bg-white px-4 py-8 sm:px-8 sm:py-10 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-20 w-3/5 opacity-60 [background:linear-gradient(135deg,transparent_0_35%,rgb(248_250_252)_35%_42%,transparent_42%_55%,rgb(248_250_252)_55%_62%,transparent_62%)]"
        />

        <div className="mx-auto max-w-7xl">
          <div className="relative grid items-start gap-x-10 gap-y-10 lg:grid-cols-[22rem_minmax(21rem,24rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
            {/* Membership-level selector */}
            <div className="relative z-10 lg:col-span-2 lg:col-start-1 lg:row-start-1">
              <MembershipLevelSelector
                levels={levels}
                selectedLevelId={selectedLevel.id}
                locale={locale}
                ariaLabel={labels.levelSelector}
                onSelect={onSelectLevel}
              />
            </div>

            {/* Membership model and static breadcrumb */}
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.09] lg:relative lg:inset-auto lg:z-0 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:h-[31rem] lg:overflow-visible lg:opacity-100">
              <StaticCornerBreadcrumb
                className="size-80 sm:size-96 lg:size-[34rem]"
                imageClassName="brightness-0 opacity-[0.07]"
              />

              <Image
                src="/images/membership-model.png"
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 34vw"
                className="z-[3] object-contain object-center lg:object-right"
              />
            </div>

            {/* Duration selector */}
            <div className="relative z-10 mx-auto w-full max-w-[332.5px] px-[15px] lg:col-start-1 lg:row-start-2">
              <h2 className="sr-only">{selectedLevelName}</h2>

              {selectedLevel.plans.length > 0 ? (
                <MembershipPlanSelector
                  plans={selectedLevel.plans}
                  selectedPlanId={selectedPlan?.id ?? ''}
                  ariaLabel={labels.planSelector}
                  durationUnitLabel={labels.durationUnit}
                  recommendedLabel={labels.recommended}
                  onSelect={onSelectPlan}
                />
              ) : (
                <div className="border-y border-dashed border-slate-300 bg-white/85 px-4 py-8 text-center font-body text-base text-slate-600">
                  {labels.pricingUnavailable}
                </div>
              )}
            </div>

            {/* Selected pricing information */}
            <div className="relative z-10 lg:col-start-2 lg:row-start-2 lg:self-center">
              {selectedPlan && pricing ? (
                <dl className="border-l-2 border-red-700 bg-white/88 py-2 pl-8 backdrop-blur-[1px] sm:pl-10">
                  <PriceFact
                    label={labels.duration}
                    value={labels.durationValue(selectedPlan.durationMonths)}
                  />

                  <PriceFact
                    label={labels.totalPrice}
                    value={pricing.total}
                    featured
                  />

                  <PriceFact
                    label={labels.monthlyEstimate}
                    value={pricing.monthly}
                  />

                  <PriceFact
                    label={labels.dailyEstimate}
                    value={pricing.daily}
                  />
                </dl>
              ) : selectedPlan ? (
                <div className="border-l-2 border-red-700 bg-white/90 px-6 py-6 font-body text-base text-red-900">
                  {labels.pricingUnavailable}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
