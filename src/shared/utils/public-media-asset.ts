import type { Locale } from '@/i18n/routing';
import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';
import { getRenderableImageSource } from '@/shared/utils/image-source';
import { getLocalizedOptionalString } from '@/shared/utils/localized-field';

type NullablePublicMediaAsset = PublicMediaAsset | null | undefined;

export function getLocalizedAssetAlt(
  asset: NullablePublicMediaAsset,
  locale: Locale,
  fallback = '',
): string {
  const localizedAlt = getLocalizedOptionalString(
    locale,
    asset?.altTextEn,
    asset?.altTextVi,
  )?.trim();

  return localizedAlt || fallback;
}

export function getPublicMediaSource(
  asset: NullablePublicMediaAsset,
): string | null {
  return getRenderableImageSource(asset?.url ?? null);
}
