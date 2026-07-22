'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import type { Locale } from '@/i18n/routing';
import { BeforeAfterComparison } from '@/modules/home/components/before-after-comparison';
import {
  beforeAfterItems,
  getBeforeAfterDescription,
  getBeforeAfterTitle,
} from '@/modules/home/data/before-after.data';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { Reveal } from '@/shared/components/motion/reveal';
import { useState } from 'react';
import { useCarousel } from '@/shared/hooks/use-carousel';

type HomeBeforeAfterSectionProps = {
  locale: Locale;
};

export function HomeBeforeAfterSection({
  locale,
}: Readonly<HomeBeforeAfterSectionProps>) {
  const [direction, setDirection] = useState<1 | -1>(1);
  const { activeIndex, canNavigate, goToIndex, goToNext, goToPrevious } =
    useCarousel({
      itemCount: beforeAfterItems.length,
      loop: true,
    });

  const activeItem = beforeAfterItems[activeIndex];

  const staticContentItem = beforeAfterItems[0];

  if (!activeItem || !staticContentItem) {
    return null;
  }

  const title = getBeforeAfterTitle(staticContentItem, locale);
  const description = getBeforeAfterDescription(staticContentItem, locale);

  const handleNext = () => {
    setDirection(1);
    goToNext();
  };

  const handlePrevious = () => {
    setDirection(-1);
    goToPrevious();
  };

  const handleSelect = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    goToIndex(index);
  };

  return (
    <section className="bg-white px-5 py-12 text-slate-800 sm:px-8 sm:py-12 xl:py-22">
      <Reveal direction="up" distance={36}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:gap-16">
          {/* Static copy */}
          <div className="order-2 xl:order-1">
            <h2 className="text-2xl font-bold uppercase tracking-wide text-slate-700 md:text-4xl">
              {title}
            </h2>

            <div className="mt-7 space-y-4 text-lg leading-7 text-slate-700">
              {description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Comparison carousel */}
          <div className="order-1 xl:order-2">
            <div className="relative mx-auto aspect-[400/246] w-full max-w-[500px] overflow-hidden xl:max-w-[550px]">
              <AnimatePresence
                initial={false}
                custom={direction}
                mode="popLayout"
              >
                <motion.div
                  key={activeItem.id}
                  custom={direction}
                  initial={{
                    x: direction > 0 ? '100%' : '-100%',
                  }}
                  animate={{
                    x: 0,
                  }}
                  exit={{
                    x: direction > 0 ? '-100%' : '100%',
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="size-full"
                >
                  <BeforeAfterComparison item={activeItem} locale={locale} />
                </motion.div>
              </AnimatePresence>

              {canNavigate && (
                <>
                  <button
                    type="button"
                    aria-label={
                      locale === 'en'
                        ? 'Previous transformation'
                        : 'Xem thay đổi trước'
                    }
                    onClick={handlePrevious}
                    className="absolute left-0 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center bg-black/20 text-white transition hover:bg-black/40"
                  >
                    <ChevronLeft className="size-7" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    aria-label={
                      locale === 'en'
                        ? 'Next transformation'
                        : 'Xem thay đổi tiếp theo'
                    }
                    onClick={handleNext}
                    className="absolute right-0 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center bg-black/20 text-white transition hover:bg-black/40"
                  >
                    <ChevronRight className="size-7" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {canNavigate && (
              <CarouselDots
                count={beforeAfterItems.length}
                activeIndex={activeIndex}
                onSelect={handleSelect}
                className="mt-4"
              />
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
