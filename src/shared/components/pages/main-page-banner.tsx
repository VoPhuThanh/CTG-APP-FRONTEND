import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { Enter } from '@/shared/components/motion/enter';
import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';
import {
  getLocalizedAssetAlt,
  getPublicMediaSource,
} from '@/shared/utils/public-media-asset';

import {
  MAIN_PAGE_BANNER_IMAGES,
  type MainPageBannerKey,
} from './main-page-banner.config';

function isManagedMainPageBannerProps(
  props: MainPageBannerProps,
): props is ManagedMainPageBannerProps {
  return 'imageAsset' in props;
}

type CommonMainPageBannerProps = {
  page: MainPageBannerKey;
  title?: string;
  titleAs?: 'h1' | 'p';
  imageAlt: string;
  priority?: boolean;
  size?: 'default' | 'detail';
};

/**
 * Managed editorial image. A missing relation falls back to the page's
 * repository-owned banner while localized asset alt text is preferred.
 */
type ManagedMainPageBannerProps = CommonMainPageBannerProps & {
  imageAsset: PublicMediaAsset | null;
  mobileImageAsset?: PublicMediaAsset | null;
  locale: Locale;
};

/**
 * Repository-owned or directly supplied image:
 * - no managed asset;
 * - imageAlt is used directly.
 */
type StaticMainPageBannerProps = CommonMainPageBannerProps & {
  imageAsset?: never;
  locale?: never;
  imageSrc?: string | null;
};

type MainPageBannerProps =
  ManagedMainPageBannerProps | StaticMainPageBannerProps;

export function MainPageBanner(props: Readonly<MainPageBannerProps>) {
  const {
    page,
    title,
    titleAs = 'h1',
    imageAlt,
    priority = false,
    size = 'default',
  } = props;

  const managedProps = isManagedMainPageBannerProps(props) ? props : null;
  const suppliedImageSrc = managedProps
    ? getPublicMediaSource(managedProps.imageAsset)
    : 'imageSrc' in props
      ? props.imageSrc
      : null;
  const mobileImageSrc = managedProps
    ? getPublicMediaSource(managedProps.mobileImageAsset)
    : null;
  let resolvedImageAlt = imageAlt;

  if (managedProps) {
    resolvedImageAlt = getLocalizedAssetAlt(
      managedProps.imageAsset,
      managedProps.locale,
      imageAlt,
    );
  }

  const resolvedImageSrc = suppliedImageSrc ?? MAIN_PAGE_BANNER_IMAGES[page];

  const Title = titleAs;

  return (
    <Enter direction="none">
      <section
        className={
          size === 'detail'
            ? 'relative isolate h-64 overflow-hidden sm:h-[37.48vw] sm:max-h-[900px]'
            : 'relative isolate h-[clamp(22rem,38vw,37.5rem)] overflow-hidden'
        }
      >
        {managedProps && suppliedImageSrc ? (
          <>
            <PublicMediaImage
              asset={managedProps.imageAsset}
              locale={managedProps.locale}
              fallbackAlt={imageAlt}
              priority={priority}
              sizes="100vw"
              className={`object-cover object-center ${mobileImageSrc ? 'hidden sm:block' : ''}`}
            />
            {mobileImageSrc ? (
              <PublicMediaImage
                asset={managedProps.mobileImageAsset}
                locale={managedProps.locale}
                fallbackAlt={imageAlt}
                priority={priority}
                sizes="100vw"
                className="object-cover object-center sm:hidden"
              />
            ) : null}
          </>
        ) : (
          <Image
            src={resolvedImageSrc}
            alt={resolvedImageAlt}
            fill
            priority={priority}
            sizes="100vw"
            className="object-cover object-center"
          />
        )}

        <div aria-hidden="true" className="absolute inset-0 bg-black/5" />

        {title ? (
          <div className="relative mx-auto flex h-full max-w-6xl items-end px-5 pb-16 sm:px-8 sm:pb-20 lg:px-0 lg:pb-24">
            <Title className="py-1 text-3xl leading-[1.15] font-extrabold break-words text-white uppercase tracking-tight drop-shadow-md sm:text-4xl lg:text-[2.75rem]">
              {title}
            </Title>
          </div>
        ) : null}
      </section>
    </Enter>
  );
}
