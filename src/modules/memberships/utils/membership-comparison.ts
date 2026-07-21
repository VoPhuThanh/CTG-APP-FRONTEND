import type {
  PublicMembershipBenefit,
  PublicMembershipLevel,
} from '@/modules/memberships/types/membership.types';

export function getMembershipBenefitUnion(
  levels: PublicMembershipLevel[],
): PublicMembershipBenefit[] {
  const benefitsById = new Map<string, PublicMembershipBenefit>();

  for (const level of levels) {
    for (const benefit of level.benefits) {
      if (!benefitsById.has(benefit.id)) {
        benefitsById.set(benefit.id, benefit);
      }
    }
  }

  return [...benefitsById.values()].sort(
    (left, right) =>
      left.displayOrder - right.displayOrder ||
      left.nameEn.localeCompare(right.nameEn) ||
      left.id.localeCompare(right.id),
  );
}

export function membershipIncludesBenefit(
  level: PublicMembershipLevel,
  benefitId: string,
): boolean {
  return level.benefits.some((benefit) => benefit.id === benefitId);
}
