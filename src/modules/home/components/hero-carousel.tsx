'use client';

import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import type { PublicBanner } from '@/modules/banners/types/banner.types';
import { CarouselArrows } from '@/shared/components/carousel/carousel-arrows';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { DraggableCarousel } from '@/shared/components/carousel/draggable-carousel';
import { useCarousel } from '@/shared/hooks/use-carousel';
import { getLocalizedBannerLink } from '@/shared/utils/localized-field';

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

  const content = (
    <Image
      src={banner.imageUrl}
      alt=""
      fill
      priority={priority}
      sizes="100vw"
      className="object-cover"
      draggable={false}
    />
  );

  if (!link) {
    return content;
  }

  return (
    <a href={link} className="block h-full w-full" {...getTargetProps(banner)}>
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
      <DraggableCarousel
        items={banners}
        activeIndex={activeIndex}
        onSelect={goToIndex}
        onNext={goToNext}
        onPrevious={goToPrevious}
        className="aspect-4/3 min-h-70 w-full bg-slate-950 sm:aspect-16/8 sm:min-h-90 xl:aspect-1920/760 xl:max-h-[calc(100vh-76px)]"
        renderItem={(banner, index) => (
          <BannerSlide banner={banner} locale={locale} priority={index === 0} />
        )}
      />

      {canNavigate && (
        <>
          <CarouselArrows onPrevious={goToPrevious} onNext={goToNext} />

          <CarouselDots
            count={banners.length}
            activeIndex={activeIndex}
            onSelect={goToIndex}
            className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2"
          />
        </>
      )}
    </section>
  );
}
