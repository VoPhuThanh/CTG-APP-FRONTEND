import type { Locale } from '@/i18n/routing';
import type { PublicMembershipPlan } from '@/modules/memberships/types/membership.types';

export type MembershipPricing = {
  total: string;
  monthly: string;
  daily: string;
};

function parseDecimalString(value: string): number | null {
  const normalized = value.trim();

  if (!/^\d+(?:\.\d+)?$/.test(normalized)) {
    return null;
  }

  const amount = Number(normalized);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

function formatCurrency(amount: number, currency: string, locale: Locale) {
  const normalizedCurrency = currency.trim().toUpperCase();
  const localeName = locale === 'vi' ? 'vi-VN' : 'en-US';

  try {
    return new Intl.NumberFormat(localeName, {
      style: 'currency',
      currency: normalizedCurrency,
      ...(normalizedCurrency === 'VND'
        ? {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }
        : {}),
    }).format(amount);
  } catch {
    return `${new Intl.NumberFormat(localeName, {
      maximumFractionDigits: 2,
    }).format(amount)} ${normalizedCurrency}`.trim();
  }
}

export function getMembershipPricing(
  plan: PublicMembershipPlan | undefined,
  locale: Locale,
): MembershipPricing | null {
  if (
    !plan ||
    !Number.isInteger(plan.durationMonths) ||
    plan.durationMonths <= 0
  ) {
    return null;
  }

  const totalAmount = parseDecimalString(plan.totalPrice);

  if (totalAmount === null) {
    return null;
  }

  const monthlyAmount = totalAmount / plan.durationMonths;
  const dailyAmount = monthlyAmount / 30;

  return {
    total: formatCurrency(totalAmount, plan.currency, locale),
    monthly: formatCurrency(monthlyAmount, plan.currency, locale),
    daily: formatCurrency(dailyAmount, plan.currency, locale),
  };
}
