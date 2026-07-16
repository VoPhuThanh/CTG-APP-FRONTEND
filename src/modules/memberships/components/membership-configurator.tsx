import {
  CalendarDays,
  CircleDollarSign,
  Coins,
  WalletCards,
} from 'lucide-react';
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
import {
  getLocalizedName,
  getLocalizedShortDescription,
} from '@/shared/utils/localized-field';
import { getRenderableImageSource } from '@/shared/utils/image-source';

type MembershipConfiguratorLabels = {
  eyebrow: string;
  title: string;
  levelSelector: string;
  planSelector: string;
  recommended: string;
  duration: string;
  totalPrice: string;
  monthlyEstimate: string;
  dailyEstimate: string;
  pricingUnavailable: string;
  durationUnit: string;
  imageAlt: (name: string) => string;
  durationValue: (months: number) => string;
};

type MembershipConfiguratorProps = {
  levels: PublicMembershipLevel[];
  selectedLevel: PublicMembershipLevel;
  selectedPlan: PublicMembershipPlan | undefined;
  locale: Locale;
  labels: MembershipConfiguratorLabels;
  onSelectLevel: (levelId: string) => void;
  onSelectPlan: (planId: string) => void;
};

type PriceFactProps = {
  icon: typeof CalendarDays;
  label: string;
  value: string;
  featured?: boolean;
};

function PriceFact({
  icon: Icon,
  label,
  value,
  featured = false,
}: Readonly<PriceFactProps>) {
  return (
    <div
      className={`border px-4 py-4 ${
        featured
          ? 'border-red-700 bg-red-700 text-white'
          : 'border-slate-200 bg-white text-slate-900'
      }`}
    >
      <div className="flex items-center gap-2">
        <Icon
          aria-hidden="true"
          className={`size-4 ${featured ? 'text-white' : 'text-red-700'}`}
        />
        <p
          className={`text-[0.68rem] font-extrabold tracking-[0.12em] uppercase ${
            featured ? 'text-white/75' : 'text-slate-500'
          }`}
        >
          {label}
        </p>
      </div>
      <p className="mt-2 text-lg leading-snug font-black break-words sm:text-xl">
        {value}
      </p>
    </div>
  );
}

export function MembershipConfigurator({
  levels,
  selectedLevel,
  selectedPlan,
  locale,
  labels,
  onSelectLevel,
  onSelectPlan,
}: Readonly<MembershipConfiguratorProps>) {
  const selectedLevelName = getLocalizedName(selectedLevel, locale);
  const shortDescription = getLocalizedShortDescription(selectedLevel, locale);
  const imageSource = getRenderableImageSource(selectedLevel.imageUrl);
  const pricing = getMembershipPricing(selectedPlan, locale);

  return (
    <Reveal direction="up" distance={28} once>
      <section className="relative overflow-hidden bg-slate-50 px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(185,28,28,0.09),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.08),transparent_38%)]"
        />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-extrabold tracking-[0.22em] text-red-700 uppercase">
            {labels.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl leading-tight font-black tracking-tight text-slate-950 uppercase sm:text-4xl lg:text-5xl">
            {labels.title}
          </h2>

          <div className="mt-8">
            <MembershipLevelSelector
              levels={levels}
              selectedLevelId={selectedLevel.id}
              locale={locale}
              ariaLabel={labels.levelSelector}
              onSelect={onSelectLevel}
            />
          </div>

          <div
            className={`mt-10 grid items-center gap-10 ${
              imageSource
                ? 'lg:grid-cols-[minmax(0,1.08fr)_minmax(22rem,0.92fr)] lg:gap-14'
                : ''
            }`}
          >
            <div>
              <h2 className="text-3xl leading-tight font-black tracking-tight text-slate-950 uppercase sm:text-4xl">
                {selectedLevelName}
              </h2>

              {shortDescription ? (
                <p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
                  {shortDescription}
                </p>
              ) : null}

              {selectedLevel.plans.length > 0 ? (
                <div className="mt-8">
                  <MembershipPlanSelector
                    plans={selectedLevel.plans}
                    selectedPlanId={selectedPlan?.id ?? ''}
                    ariaLabel={labels.planSelector}
                    durationUnitLabel={labels.durationUnit}
                    recommendedLabel={labels.recommended}
                    onSelect={onSelectPlan}
                  />
                </div>
              ) : (
                <div className="mt-8 border border-dashed border-slate-300 bg-white px-5 py-8 text-center font-semibold text-slate-600">
                  {labels.pricingUnavailable}
                </div>
              )}

              {selectedPlan && pricing ? (
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <PriceFact
                    icon={CalendarDays}
                    label={labels.duration}
                    value={labels.durationValue(selectedPlan.durationMonths)}
                  />
                  <PriceFact
                    icon={CircleDollarSign}
                    label={labels.totalPrice}
                    value={pricing.total}
                    featured
                  />
                  <PriceFact
                    icon={WalletCards}
                    label={labels.monthlyEstimate}
                    value={pricing.monthly}
                  />
                  <PriceFact
                    icon={Coins}
                    label={labels.dailyEstimate}
                    value={pricing.daily}
                  />
                </div>
              ) : selectedPlan ? (
                <div className="mt-8 border border-red-200 bg-red-50 px-5 py-6 font-semibold text-red-900">
                  {labels.pricingUnavailable}
                </div>
              ) : null}
            </div>

            {imageSource ? (
              <div className="relative order-last h-[22rem] overflow-hidden bg-slate-200 sm:h-[28rem] lg:h-[34rem]">
                <Image
                  src={imageSource}
                  alt={labels.imageAlt(selectedLevelName)}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 45vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-slate-950/25 via-transparent to-transparent"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
