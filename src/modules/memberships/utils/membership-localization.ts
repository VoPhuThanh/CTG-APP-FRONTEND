import type { Locale } from '@/i18n/routing';

type LocalizedName = {
  nameEn?: string | null;
  nameVi?: string | null;
};

type LocalizedDescription = {
  descriptionEn?: string | null;
  descriptionVi?: string | null;
};

type LocalizedShortDescription = {
  shortDescriptionEn?: string | null;
  shortDescriptionVi?: string | null;
};

function firstNonEmpty(values: Array<string | null | undefined>): string {
  return values.find((value) => value?.trim())?.trim() ?? '';
}

export function getLocalizedMembershipName(
  entity: LocalizedName,
  locale: Locale,
  fallback = '',
): string {
  const values =
    locale === 'en'
      ? [entity.nameEn, entity.nameVi]
      : [entity.nameVi, entity.nameEn];

  return firstNonEmpty(values) || fallback;
}

export function getLocalizedMembershipDescription(
  entity: LocalizedDescription,
  locale: Locale,
): string {
  const values =
    locale === 'en'
      ? [entity.descriptionEn, entity.descriptionVi]
      : [entity.descriptionVi, entity.descriptionEn];

  return firstNonEmpty(values);
}

export function getLocalizedMembershipShortDescription(
  entity: LocalizedShortDescription,
  locale: Locale,
): string {
  const values =
    locale === 'en'
      ? [entity.shortDescriptionEn, entity.shortDescriptionVi]
      : [entity.shortDescriptionVi, entity.shortDescriptionEn];

  return firstNonEmpty(values);
}
