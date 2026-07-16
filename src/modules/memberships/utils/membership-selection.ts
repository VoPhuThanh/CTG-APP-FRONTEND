import type { Locale } from '@/i18n/routing';
import type {
  PublicMembershipBenefit,
  PublicMembershipLevel,
  PublicMembershipPlan,
} from '@/modules/memberships/types/membership.types';

function sortBenefits(
  benefits: PublicMembershipBenefit[],
): PublicMembershipBenefit[] {
  return [...benefits].sort(
    (left, right) =>
      left.displayOrder - right.displayOrder ||
      left.nameEn.localeCompare(right.nameEn) ||
      left.id.localeCompare(right.id),
  );
}

export function sortMembershipPlans(
  plans: PublicMembershipPlan[],
): PublicMembershipPlan[] {
  return [...plans].sort(
    (left, right) =>
      left.displayOrder - right.displayOrder ||
      left.durationMonths - right.durationMonths ||
      left.id.localeCompare(right.id),
  );
}

export function sortMembershipLevels(
  levels: PublicMembershipLevel[],
): PublicMembershipLevel[] {
  return [...levels]
    .sort(
      (left, right) =>
        left.displayOrder - right.displayOrder ||
        left.slug.localeCompare(right.slug) ||
        left.id.localeCompare(right.id),
    )
    .map((level) => ({
      ...level,
      plans: sortMembershipPlans(level.plans),
      benefits: sortBenefits(level.benefits),
    }));
}

export function getDefaultMembershipLevel(
  levels: PublicMembershipLevel[],
): PublicMembershipLevel | undefined {
  return levels.find((level) => level.isFeatured) ?? levels[0];
}

export function getDefaultMembershipPlan(
  level: PublicMembershipLevel | undefined,
): PublicMembershipPlan | undefined {
  return level?.plans.find((plan) => plan.isFeatured) ?? level?.plans[0];
}

export function getLocalizedPlanLabel(
  plan: PublicMembershipPlan,
  locale: Locale,
): string | null {
  if (locale === 'en') {
    return plan.labelEn ?? plan.labelVi ?? null;
  }

  return plan.labelVi ?? plan.labelEn ?? null;
}
