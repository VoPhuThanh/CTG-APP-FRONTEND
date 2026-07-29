'use client';

import type { Locale } from '@/i18n/routing';
import type { PublicBanner } from '@/modules/banners/types/banner.types';
import { CarouselArrows } from '@/shared/components/carousel/carousel-arrows';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { DraggableCarousel } from '@/shared/components/carousel/draggable-carousel';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { useCarousel } from '@/shared/hooks/use-carousel';
import {
  getLocalizedBannerLink,
  getLocalizedBannerTitle,
} from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';

type HeroCarouselProps = {
  banners: PublicBanner[];
  locale: Locale;
};

function getTargetProps(banner: PublicBanner) {
  if (banner.linkTarget !== 'blank') {
    return {};
  }

  return {
    target: '_blank',
    rel: 'noreferrer',
  };
}

function BannerSlide({
  banner,
  locale,
  priority,
}: Readonly<{
  banner: PublicBanner;
  locale: Locale;
  priority: boolean;
}>) {
  const link = getLocalizedBannerLink(banner, locale);
  const fallbackAlt = getLocalizedBannerTitle(banner, locale);
  const desktopSource = getPublicMediaSource(banner.imageAsset);
  const dedicatedMobileSource = getPublicMediaSource(banner.mobileImageAsset);
  const hasDedicatedMobileImage = Boolean(
    dedicatedMobileSource && dedicatedMobileSource !== desktopSource,
  );

  const content = (
    <div className="relative h-full w-full bg-slate-950">
      {desktopSource ? (
        <div
          className={
            hasDedicatedMobileImage
              ? 'absolute inset-0 hidden sm:block'
              : 'relative h-full w-full'
          }
        >
          <PublicMediaImage
            asset={banner.imageAsset}
            locale={locale}
            fallbackAlt={fallbackAlt}
            priority={priority}
            draggable={false}
            sizes="100vw"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      ) : null}

      {hasDedicatedMobileImage ? (
        <div className="absolute inset-0 sm:hidden">
          <PublicMediaImage
            asset={banner.mobileImageAsset}
            locale={locale}
            fallbackAlt={fallbackAlt}
            priority={priority}
            draggable={false}
            sizes="100vw"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      ) : null}
    </div>
  );

  if (!link) {
    return content;
  }

  return (
    <a
      href={link}
      draggable={false}
      className="block h-full w-full"
      {...getTargetProps(banner)}
    >
      {content}
    </a>
  );
}

export function HeroCarousel({ banners, locale }: Readonly<HeroCarouselProps>) {
  const { activeIndex, canNavigate, goToIndex, goToNext, goToPrevious } =
    useCarousel({
      itemCount: banners.length,
    });

  if (banners.length === 0) {
    return <section className="relative min-h-105 bg-slate-950" />;
  }

  return (
    <section className="relative bg-white">
      <div className="relative">
        <DraggableCarousel
          items={banners}
          activeIndex={activeIndex}
          onSelect={goToIndex}
          onNext={goToNext}
          onPrevious={goToPrevious}
          className="aspect-[375/440] min-h-90 w-full bg-slate-950 sm:aspect-[1905/834] sm:min-h-110 xl:aspect-[1905/834] xl:max-h-[calc(100vh-60px)]"
          renderItem={(banner, index) => (
            <BannerSlide
              banner={banner}
              locale={locale}
              priority={index === 0}
            />
          )}
        />

        {canNavigate && (
          <CarouselArrows onPrevious={goToPrevious} onNext={goToNext} />
        )}
      </div>

      {canNavigate && (
        <div className="flex h-12 items-center justify-center bg-white">
          <CarouselDots
            count={banners.length}
            activeIndex={activeIndex}
            onSelect={goToIndex}
          />
        </div>
      )}
    </section>
  );
}
