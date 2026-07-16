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

export function filterDesktopComparisonBenefits(
  benefits: PublicMembershipBenefit[],
  levels: PublicMembershipLevel[],
  differencesOnly: boolean,
): PublicMembershipBenefit[] {
  if (!differencesOnly || levels.length < 2) {
    return benefits;
  }

  return benefits.filter((benefit) => {
    const firstStatus = membershipIncludesBenefit(levels[0], benefit.id);
    return levels.some(
      (level) => membershipIncludesBenefit(level, benefit.id) !== firstStatus,
    );
  });
}

export function filterPairwiseComparisonBenefits(
  benefits: PublicMembershipBenefit[],
  selectedLevel: PublicMembershipLevel,
  comparisonLevel: PublicMembershipLevel,
  differencesOnly: boolean,
): PublicMembershipBenefit[] {
  if (!differencesOnly) {
    return benefits;
  }

  return benefits.filter(
    (benefit) =>
      membershipIncludesBenefit(selectedLevel, benefit.id) !==
      membershipIncludesBenefit(comparisonLevel, benefit.id),
  );
}
