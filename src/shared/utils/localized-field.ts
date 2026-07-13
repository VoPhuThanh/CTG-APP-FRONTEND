import type { Locale } from '@/i18n/routing';
import type { PublicBanner } from '@/modules/banners/types/banner.types';

function getLocalizedRequiredString(
  locale: Locale,
  enValue?: string | null,
  viValue?: string | null,
): string {
  if (locale === 'en') {
    return enValue ?? viValue ?? '';
  }

  return viValue ?? enValue ?? '';
}

function getLocalizedOptionalString(
  locale: Locale,
  enValue?: string | null,
  viValue?: string | null,
): string | null {
  if (locale === 'en') {
    return enValue ?? viValue ?? null;
  }

  return viValue ?? enValue ?? null;
}

export function getLocalizedBannerTitle(
  banner: PublicBanner,
  locale: Locale,
): string {
  return getLocalizedRequiredString(locale, banner.titleEn, banner.titleVi);
}

export function getLocalizedBannerSubtitle(
  banner: PublicBanner,
  locale: Locale,
): string {
  return getLocalizedRequiredString(
    locale,
    banner.subtitleEn,
    banner.subtitleVi,
  );
}

export function getLocalizedBannerLink(
  banner: PublicBanner,
  locale: Locale,
): string | null {
  return getLocalizedOptionalString(locale, banner.linkUrlEn, banner.linkUrlVi);
}

type LocalizedNameEntity = {
  nameEn?: string | null;
  nameVi?: string | null;
  titleEn?: string | null;
  titleVi?: string | null;
};

export function getLocalizedName(
  entity: LocalizedNameEntity,
  locale: Locale,
): string {
  if (locale === 'en') {
    return (
      entity.nameEn ?? entity.titleEn ?? entity.nameVi ?? entity.titleVi ?? ''
    );
  }

  return (
    entity.nameVi ?? entity.titleVi ?? entity.nameEn ?? entity.titleEn ?? ''
  );
}

type LocalizedTitleEntity = {
  titleEn?: string | null;
  titleVi?: string | null;
};

export function getLocalizedTitle(
  entity: LocalizedTitleEntity,
  locale: Locale,
): string {
  return getLocalizedRequiredString(locale, entity.titleEn, entity.titleVi);
}

type LocalizedShortDescriptionEntity = {
  shortDescriptionEn?: string | null;
  shortDescriptionVi?: string | null;
};

export function getLocalizedShortDescription(
  entity: LocalizedShortDescriptionEntity,
  locale: Locale,
): string {
  return getLocalizedRequiredString(
    locale,
    entity.shortDescriptionEn,
    entity.shortDescriptionVi,
  );
}

type LocalizedContentUrlEntity = {
  contentUrlEn?: string | null;
  contentUrlVi?: string | null;
};

export function getLocalizedContentUrl(
  entity: LocalizedContentUrlEntity,
  locale: Locale,
): string | null {
  return getLocalizedOptionalString(
    locale,
    entity.contentUrlEn,
    entity.contentUrlVi,
  );
}
type LocalizedAddressEntity = {
  addressEn?: string | null;
  addressVi?: string | null;
};

export function getLocalizedAddress(
  entity: LocalizedAddressEntity,
  locale: Locale,
): string {
  return getLocalizedRequiredString(locale, entity.addressEn, entity.addressVi);
}

type LocalizedOpeningHoursEntity = {
  openingHoursTextEn?: string | null;
  openingHoursTextVi?: string | null;
};

export function getLocalizedOpeningHours(
  entity: LocalizedOpeningHoursEntity,
  locale: Locale,
): string {
  return getLocalizedRequiredString(
    locale,
    entity.openingHoursTextEn,
    entity.openingHoursTextVi,
  );
}

type LocalizedDescriptionEntity = {
  descriptionEn?: string | null;
  descriptionVi?: string | null;
};

export function getLocalizedDescription(
  entity: LocalizedDescriptionEntity,
  locale: Locale,
): string {
  return getLocalizedRequiredString(
    locale,
    entity.descriptionEn,
    entity.descriptionVi,
  );
}
