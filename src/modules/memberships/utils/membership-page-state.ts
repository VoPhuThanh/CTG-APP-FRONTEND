import type {
  PublicMembershipLevel,
  PublicMembershipPlan,
} from '@/modules/memberships/types/membership.types';
import {
  getDefaultMembershipLevel,
  getDefaultMembershipPlan,
} from '@/modules/memberships/utils/membership-selection';

export type MembershipPageSelection = {
  levelId: string;
  planId: string;
};

export type ResolvedMembershipPageSelection = MembershipPageSelection & {
  level: PublicMembershipLevel | undefined;
  plan: PublicMembershipPlan | undefined;
};

export function getInitialMembershipPageSelection(
  levels: PublicMembershipLevel[],
): MembershipPageSelection {
  const level = getDefaultMembershipLevel(levels);

  return {
    levelId: level?.id ?? '',
    planId: getDefaultMembershipPlan(level)?.id ?? '',
  };
}

export function resolveMembershipPageSelection(
  levels: PublicMembershipLevel[],
  selection: MembershipPageSelection,
): ResolvedMembershipPageSelection {
  const level =
    levels.find((candidate) => candidate.id === selection.levelId) ??
    getDefaultMembershipLevel(levels);
  const plan =
    level?.plans.find((candidate) => candidate.id === selection.planId) ??
    getDefaultMembershipPlan(level);

  return {
    level,
    plan,
    levelId: level?.id ?? '',
    planId: plan?.id ?? '',
  };
}

export function selectMembershipLevel(
  levels: PublicMembershipLevel[],
  selection: MembershipPageSelection,
  levelId: string,
): MembershipPageSelection {
  const current = resolveMembershipPageSelection(levels, selection);
  const level = levels.find((candidate) => candidate.id === levelId);

  if (!level || level.id === current.levelId) {
    return {
      levelId: current.levelId,
      planId: current.planId,
    };
  }

  return {
    levelId: level.id,
    planId: getDefaultMembershipPlan(level)?.id ?? '',
  };
}

export function selectMembershipPlan(
  levels: PublicMembershipLevel[],
  selection: MembershipPageSelection,
  planId: string,
): MembershipPageSelection {
  const current = resolveMembershipPageSelection(levels, selection);

  if (!current.level?.plans.some((plan) => plan.id === planId)) {
    return {
      levelId: current.levelId,
      planId: current.planId,
    };
  }

  return {
    levelId: current.levelId,
    planId,
  };
}
