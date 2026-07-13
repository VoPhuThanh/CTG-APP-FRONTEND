'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

type CarouselArrowsProps = {
  onPrevious: () => void;
  onNext: () => void;
  className?: string;
};

export function CarouselArrows({
  onPrevious,
  onNext,
  className,
}: Readonly<CarouselArrowsProps>) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 z-20', className)}>
      <button
        type="button"
        aria-label="Previous slide"
        onClick={onPrevious}
        className="pointer-events-auto absolute left-0 top-1/2 flex size-14 -translate-y-1/2 items-center justify-center bg-black/20 text-white transition hover:bg-black/35"
      >
        <ChevronLeft className="size-8" aria-hidden="true" />
      </button>

      <button
        type="button"
        aria-label="Next slide"
        onClick={onNext}
        className="pointer-events-auto absolute right-0 top-1/2 flex size-14 -translate-y-1/2 items-center justify-center bg-black/20 text-white transition hover:bg-black/35"
      >
        <ChevronRight className="size-8" aria-hidden="true" />
      </button>
    </div>
  );
}
