import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';
import { isNextImageCompatibleSource } from '@/shared/utils/image-source';
import {
  getLocalizedAssetAlt,
  getPublicMediaSource,
} from '@/shared/utils/public-media-asset';

type PublicMediaImageProps = {
  asset: PublicMediaAsset | null | undefined;
  locale: Locale;
  fallbackAlt?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  draggable?: boolean;
};

/**
 * Renders a managed public media asset. Missing or invalid relations render
 * nothing so the owning component can supply its established empty state.
 */
export function PublicMediaImage({
  asset,
  locale,
  fallbackAlt = '',
  sizes,
  className,
  priority = false,
  draggable,
}: Readonly<PublicMediaImageProps>) {
  const source = getPublicMediaSource(asset);

  if (!source) {
    return null;
  }

  const alt = getLocalizedAssetAlt(asset, locale, fallbackAlt);

  if (!isNextImageCompatibleSource(source)) {
    return (
      // External URL-only managed records stay outside the narrow Next host list.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={source}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`absolute inset-0 size-full ${className ?? ''}`}
        draggable={draggable}
      />
    );
  }

  return (
    <Image
      src={source}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
      draggable={draggable}
    />
  );
}
