import type { PublicMembershipPlan } from '@/modules/memberships/types/membership.types';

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
      className="flex flex-wrap justify-center"
    >
      {plans.map((plan) => {
        const isSelected = plan.id === selectedPlanId;

        return (
          <button
            key={plan.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(plan.id)}
            className={`relative min-h-24 basis-1/4 border-x-0 border-t-0 px-3 py-4 text-center transition lg:min-h-28 lg:basis-1/2 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
              isSelected
                ? 'border-b-2 border-red-700 text-red-700'
                : 'border-b border-slate-200 text-slate-700 hover:border-red-300 hover:text-red-700'
            }`}
          >
            {plan.isFeatured ? (
              <span className="sr-only">{recommendedLabel}</span>
            ) : null}

            <span className="block text-3xl leading-none font-black sm:text-4xl">
              {plan.durationMonths}
            </span>
            <span className="mt-2 block text-[0.68rem] font-bold tracking-wide text-slate-500 uppercase sm:text-xs">
              {durationUnitLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
