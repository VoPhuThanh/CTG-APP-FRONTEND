import type { PublicMembershipPlan } from '@/modules/memberships/types/membership.types';
import { cn } from '@/shared/lib/utils';

type MembershipPlanSelectorProps = {
  plans: PublicMembershipPlan[];
  selectedPlanId: string;
  ariaLabel: string;
  durationUnitLabel: string;
  recommendedLabel: string;
  onSelect: (planId: string) => void;
};

export function MembershipPlanSelector({
  plans,
  selectedPlanId,
  ariaLabel,
  durationUnitLabel,
  recommendedLabel,
  onSelect,
}: Readonly<MembershipPlanSelectorProps>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="mx-auto inline-flex h-[360px] w-full max-w-[302.5px] flex-wrap justify-center border-b-0 p-0 font-condensed"
    >
      {plans.map((plan, index) => {
        const isSelected = plan.id === selectedPlanId;

        const isLastUnpairedPlan =
          plans.length % 2 === 1 && index === plans.length - 1;

        const hasVerticalDivider = index % 2 === 0 && !isLastUnpairedPlan;

        return (
          <button
            key={plan.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(plan.id)}
            className={cn(
              'relative flex h-[120px] basis-1/2 flex-col items-center justify-center',
              'border-b border-slate-200 px-2 py-3 text-center',
              'font-condensed uppercase transition-colors',
              'focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700',
              hasVerticalDivider && 'border-r border-slate-200',
              isSelected ? 'text-red-700' : 'text-[#454545] hover:text-red-700',
            )}
          >
            {plan.isFeatured ? (
              <span className="sr-only">{recommendedLabel}</span>
            ) : null}

            <span className="block text-[36px] leading-none font-bold">
              {plan.durationMonths}
            </span>

            <span className="mt-2 block text-[16px] leading-5 font-bold uppercase">
              {durationUnitLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
