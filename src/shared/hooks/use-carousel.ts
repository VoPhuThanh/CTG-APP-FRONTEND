'use client';

import { useCallback, useMemo, useState } from 'react';

type UseCarouselOptions = {
  itemCount: number;
  initialIndex?: number;
  maxIndex?: number;
  loop?: boolean;
};

export function useCarousel({
  itemCount,
  initialIndex = 0,
  maxIndex,
  loop = true,
}: UseCarouselOptions) {
  const resolvedMaxIndex = maxIndex ?? Math.max(itemCount - 1, 0);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const canNavigate = itemCount > 1 && resolvedMaxIndex > 0;

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (itemCount <= 0) return;

      if (loop) {
        const safeIndex = ((nextIndex % itemCount) + itemCount) % itemCount;
        setActiveIndex(safeIndex);
        return;
      }

      setActiveIndex(Math.min(Math.max(nextIndex, 0), resolvedMaxIndex));
    },
    [itemCount, loop, resolvedMaxIndex],
  );

  const goToNext = useCallback(() => {
    if (!canNavigate) return;

    setActiveIndex((currentIndex) => {
      if (loop) {
        return (currentIndex + 1) % itemCount;
      }

      return Math.min(currentIndex + 1, resolvedMaxIndex);
    });
  }, [canNavigate, itemCount, loop, resolvedMaxIndex]);

  const goToPrevious = useCallback(() => {
    if (!canNavigate) return;

    setActiveIndex((currentIndex) => {
      if (loop) {
        return (currentIndex - 1 + itemCount) % itemCount;
      }

      return Math.max(currentIndex - 1, 0);
    });
  }, [canNavigate, itemCount, loop]);

  const dots = useMemo(
    () =>
      Array.from({ length: resolvedMaxIndex + 1 }, (_, index) => ({
        index,
        isActive: index === activeIndex,
      })),
    [activeIndex, resolvedMaxIndex],
  );

  return {
    activeIndex,
    canNavigate,
    dots,
    goToIndex,
    goToNext,
    goToPrevious,
  };
}
