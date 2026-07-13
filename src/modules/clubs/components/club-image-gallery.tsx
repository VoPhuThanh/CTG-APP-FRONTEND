'use client';

import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

import { CarouselArrows } from '@/shared/components/carousel/carousel-arrows';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { DraggableCarousel } from '@/shared/components/carousel/draggable-carousel';
import { useCarousel } from '@/shared/hooks/use-carousel';

type ClubImageGalleryProps = {
  clubName: string;
  coverImageUrl: string | null;
  galleryImageUrls: string[];
  openImageLabel: string;
  closeLabel: string;
};

function buildImageList(
  coverImageUrl: string | null,
  galleryImageUrls: string[],
): string[] {
  return Array.from(
    new Set(
      [coverImageUrl, ...galleryImageUrls].filter(
        (imageUrl): imageUrl is string =>
          typeof imageUrl === 'string' && imageUrl.trim().length > 0,
      ),
    ),
  );
}

export function ClubImageGallery({
  clubName,
  coverImageUrl,
  galleryImageUrls,
  openImageLabel,
  closeLabel,
}: Readonly<ClubImageGalleryProps>) {
  const images = useMemo(
    () => buildImageList(coverImageUrl, galleryImageUrls),
    [coverImageUrl, galleryImageUrls],
  );

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const { activeIndex, canNavigate, goToIndex, goToNext, goToPrevious } =
    useCarousel({
      itemCount: images.length,
      loop: true,
    });

  useEffect(() => {
    if (!isLightboxOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }

      if (event.key === 'ArrowLeft') {
        goToPrevious();
      }

      if (event.key === 'ArrowRight') {
        goToNext();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNext, goToPrevious, isLightboxOpen]);

  if (images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex];

  function openImage(index: number) {
    goToIndex(index);
    setIsLightboxOpen(true);
  }

  function closeLightbox() {
    setIsLightboxOpen(false);
  }

  return (
    <>
      <section className="bg-white">
        <div className="relative">
          <DraggableCarousel
            items={images}
            activeIndex={activeIndex}
            onSelect={goToIndex}
            onNext={goToNext}
            onPrevious={goToPrevious}
            className="h-[clamp(27rem,38vw,44rem)]"
            renderItem={(imageUrl, index) => (
              <div className="relative h-full w-full">
                <Image
                  src={imageUrl}
                  alt={`${clubName} ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="pointer-events-none select-none object-cover"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/10"
                />
              </div>
            )}
          />

          {canNavigate && (
            <CarouselArrows
              onPrevious={goToPrevious}
              onNext={goToNext}
              className="[&>button]:bg-black/20 [&>button:hover]:bg-black/40"
            />
          )}

          {images.length > 1 && (
            <div className="absolute bottom-8 left-1/2 z-30 w-full max-w-6xl -translate-x-1/2 px-5 sm:px-8">
              <div className="flex max-w-full gap-2 overflow-x-auto">
                {images.map((imageUrl, index) => (
                  <button
                    key={imageUrl}
                    type="button"
                    onClick={() => {
                      openImage(index);
                    }}
                    aria-label={`${openImageLabel}: ${index + 1}`}
                    className={`relative h-20 w-24 shrink-0 overflow-hidden border-2 bg-slate-800 transition ${
                      index === activeIndex
                        ? 'border-white'
                        : 'border-white/35 hover:border-white/75'
                    }`}
                  >
                    <Image
                      src={imageUrl}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {canNavigate && (
          <CarouselDots
            count={images.length}
            activeIndex={activeIndex}
            onSelect={goToIndex}
            className="py-3"
          />
        )}
      </section>

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={clubName}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
            className="fixed inset-0 z-[100] bg-black/95 text-white"
          >
            <div className="absolute inset-x-0 top-0 z-30 flex h-14 items-center justify-between bg-black/75 px-4">
              <span className="text-sm font-medium text-white/80">
                {activeIndex + 1} / {images.length}
              </span>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={closeLabel}
                className="flex size-10 items-center justify-center text-white/80 transition hover:text-white"
              >
                <X aria-hidden="true" className="size-7" />
              </button>
            </div>

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.78,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.78,
              }}
              transition={{
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex h-full items-center justify-center px-4 pb-28 pt-16 sm:px-14"
            >
              <div className="relative h-full w-full">
                <Image
                  src={activeImage}
                  alt={`${clubName} ${activeIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>

            {canNavigate && (
              <CarouselArrows
                onPrevious={goToPrevious}
                onNext={goToNext}
                className="[&>button]:bg-white/10 [&>button:hover]:bg-white/20"
              />
            )}

            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 z-30 flex justify-center px-4">
                <div className="flex max-w-full gap-2 overflow-x-auto bg-black/55 p-2">
                  {images.map((imageUrl, index) => (
                    <button
                      key={imageUrl}
                      type="button"
                      onClick={() => {
                        goToIndex(index);
                      }}
                      aria-label={`${clubName} ${index + 1}`}
                      className={`relative h-16 w-20 shrink-0 overflow-hidden border-2 ${
                        index === activeIndex
                          ? 'border-red-600'
                          : 'border-white/30'
                      }`}
                    >
                      <Image
                        src={imageUrl}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
