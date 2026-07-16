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
      className="grid grid-cols-2 gap-3 sm:grid-cols-3"
    >
      {plans.map((plan) => {
        const isSelected = plan.id === selectedPlanId;

        return (
          <button
            key={plan.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(plan.id)}
            className={`relative min-h-24 border px-3 py-4 text-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
              isSelected
                ? 'border-red-700 bg-red-50 text-red-900 shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-red-300'
            }`}
          >
            {plan.isFeatured ? (
              <span className="absolute inset-x-2 -top-2 mx-auto w-fit bg-red-700 px-2 py-1 text-[0.62rem] font-extrabold tracking-wide text-white uppercase">
                {recommendedLabel}
              </span>
            ) : null}

            <span className="block text-4xl leading-none font-black">
              {plan.durationMonths}
            </span>
            <span className="mt-2 block text-sm font-semibold text-slate-500">
              {durationUnitLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
