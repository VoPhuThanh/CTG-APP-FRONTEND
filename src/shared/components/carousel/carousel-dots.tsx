'use client';

import { cn } from '@/shared/lib/utils';

type CarouselDotsProps = {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
};

export function CarouselDots({
  count,
  activeIndex,
  onSelect,
  className,
}: Readonly<CarouselDotsProps>) {
  if (count <= 1) {
    return null;
  }

  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={index}
            type="button"
            data-active={isActive}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => {
              onSelect(index);
            }}
            className={cn(
              'h-0.5 w-8 bg-slate-400 transition',
              isActive && 'w-16 bg-slate-900',
            )}
          />
        );
      })}
    </div>
  );
}
