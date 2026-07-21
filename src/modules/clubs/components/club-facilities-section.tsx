'use client';

import type { Locale } from '@/i18n/routing';
import { CLUB_FACILITIES_SECTION_COPY } from '@/modules/clubs/data/club-facilities-section.data';
import { CarouselArrows } from '@/shared/components/carousel/carousel-arrows';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { LoopingCardCarousel } from '@/shared/components/carousel/looping-card-carousel';
import { Reveal } from '@/shared/components/motion/reveal';
import { useCarousel } from '@/shared/hooks/use-carousel';
import {
  getLocalizedDescription,
  getLocalizedName,
} from '@/shared/utils/localized-field';
import type { PublicClubFacility } from '@/modules/clubs/types/club.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import {
  getPublicMediaSource,
  getLocalizedAssetAlt,
} from '@/shared/utils/public-media-asset';

type ClubFacilitiesSectionProps = {
  facilities: PublicClubFacility[];
  locale: Locale;
};

function FacilityCard({
  facility,
  locale,
}: Readonly<{
  facility: PublicClubFacility;
  locale: Locale;
}>) {
  const name = getLocalizedName(facility, locale);
  const description = getLocalizedDescription(facility, locale);

  const managedImageSrc = getPublicMediaSource(facility.coverImageAsset);

  const imageAlt = getLocalizedAssetAlt(facility.coverImageAsset, locale, name);

  return (
    <article className="h-full">
      <div className="relative aspect-3/4 overflow-hidden bg-slate-200">
        {managedImageSrc ? (
          <PublicMediaImage
            asset={facility.coverImageAsset}
            locale={locale}
            fallbackAlt={imageAlt}
            sizes="(min-width: 900px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-slate-800 to-red-950" />
        )}
      </div>

      <h3 className="mt-5 text-lg leading-6 font-extrabold text-red-700 uppercase">
        {name}
      </h3>

      {description ? (
        <p className="mt-3 text-base leading-6 text-slate-600">{description}</p>
      ) : null}
    </article>
  );
}

export function ClubFacilitiesSection({
  facilities,
  locale,
}: Readonly<ClubFacilitiesSectionProps>) {
  const copy = CLUB_FACILITIES_SECTION_COPY[locale];

  const { activeIndex, canNavigate, goToIndex, goToNext, goToPrevious } =
    useCarousel({
      itemCount: facilities.length,
      loop: true,
    });

  if (facilities.length === 0) {
    return null;
  }

  return (
    <Reveal direction="up" distance={36} once>
      <section className="overflow-hidden bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">
              {copy.title}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-700">
              {copy.description}
            </p>
          </div>

          <div className="relative mt-10">
            <LoopingCardCarousel
              items={facilities}
              activeIndex={activeIndex}
              onSelect={goToIndex}
              onNext={goToNext}
              onPrevious={goToPrevious}
              visibleCount={{
                mobile: 1,
                tablet: 2,
                desktop: 4,
              }}
              renderItem={(facility) => (
                <FacilityCard facility={facility} locale={locale} />
              )}
            />

            {canNavigate && (
              <CarouselArrows
                onPrevious={goToPrevious}
                onNext={goToNext}
                className="-left-4 -right-4 [&>button]:bg-black/35 [&>button:hover]:bg-black/55"
              />
            )}
          </div>

          {canNavigate && (
            <CarouselDots
              count={facilities.length}
              activeIndex={activeIndex}
              onSelect={goToIndex}
              className="mt-12"
            />
          )}
        </div>
      </section>
    </Reveal>
  );
}
