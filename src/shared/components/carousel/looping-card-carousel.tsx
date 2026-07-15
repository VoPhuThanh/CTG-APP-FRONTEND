'use client';

import { animate, motion, useMotionValue } from 'motion/react';
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';

const SWIPE_THRESHOLD = 80;

type RenderMeta = {
  isDragging: boolean;
};

type WrappedCarouselItem<T> = {
  item: T;
  realIndex: number;
  key: string;
};

type LoopingCardCarouselProps<T> = {
  items: T[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  renderItem: (item: T, index: number, meta: RenderMeta) => ReactNode;
  visibleCount?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  className?: string;
  trackClassName?: string;
  slideClassName?: string;
};

function getVisibleCount(
  width: number,
  counts: {
    mobile: number;
    tablet: number;
    desktop: number;
  },
): number {
  if (width >= 1080) return counts.desktop;
  if (width >= 640) return counts.tablet;

  return counts.mobile;
}

function buildWrappedItems<T>(
  items: T[],
  cloneCount: number,
): WrappedCarouselItem<T>[] {
  if (items.length <= 1) {
    return items.map((item, index) => ({
      item,
      realIndex: index,
      key: `real-${index}`,
    }));
  }

  const normalizedCloneCount = Math.min(cloneCount, items.length);

  const before = items.slice(-normalizedCloneCount).map((item, index) => {
    const realIndex = items.length - normalizedCloneCount + index;

    return {
      item,
      realIndex,
      key: `clone-before-${realIndex}`,
    };
  });

  const real = items.map((item, index) => ({
    item,
    realIndex: index,
    key: `real-${index}`,
  }));

  const after = items.slice(0, normalizedCloneCount).map((item, index) => ({
    item,
    realIndex: index,
    key: `clone-after-${index}`,
  }));

  return [...before, ...real, ...after];
}

export function LoopingCardCarousel<T>({
  items,
  activeIndex,
  onNext,
  onPrevious,
  renderItem,
  visibleCount: visibleCountConfig,
  className,
  trackClassName,
  slideClassName,
}: Readonly<LoopingCardCarouselProps<T>>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);

  const [containerWidth, setContainerWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const previousActiveIndexRef = useRef(activeIndex);
  const hasPositionedTrackRef = useRef(false);

  const resolvedVisibleCount = useMemo(
    () => ({
      mobile: visibleCountConfig?.mobile ?? 1,
      tablet: visibleCountConfig?.tablet ?? 2,
      desktop: visibleCountConfig?.desktop ?? 3,
    }),
    [visibleCountConfig],
  );

  const visibleCount = useMemo(
    () => getVisibleCount(containerWidth, resolvedVisibleCount),
    [containerWidth, resolvedVisibleCount],
  );

  useEffect(() => {
    hasPositionedTrackRef.current = false;
  }, [visibleCount]);

  const hasLoop = items.length > 1;
  const cloneCount = hasLoop ? Math.min(visibleCount, items.length) : 0;
  const wrappedItems = useMemo(
    () => buildWrappedItems(items, cloneCount),
    [items, cloneCount],
  );

  const slideWidth = containerWidth / Math.max(visibleCount, 1);
  const visualIndex = hasLoop ? activeIndex + cloneCount : activeIndex;

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!containerWidth) {
      return;
    }

    const previousActiveIndex = previousActiveIndexRef.current;
    const realVisualIndex = hasLoop ? activeIndex + cloneCount : activeIndex;

    if (!hasPositionedTrackRef.current) {
      previousActiveIndexRef.current = activeIndex;
      x.set(-realVisualIndex * slideWidth);
      hasPositionedTrackRef.current = true;
      return;
    }

    previousActiveIndexRef.current = activeIndex;

    const isForwardWrap =
      hasLoop && previousActiveIndex === items.length - 1 && activeIndex === 0;

    const isBackwardWrap =
      hasLoop && previousActiveIndex === 0 && activeIndex === items.length - 1;

    const animatedVisualIndex = isForwardWrap
      ? cloneCount + items.length
      : isBackwardWrap
        ? cloneCount - 1
        : realVisualIndex;

    let cancelled = false;

    const controls = animate(x, -animatedVisualIndex * slideWidth, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    });

    if (isForwardWrap || isBackwardWrap) {
      void controls.then(() => {
        if (!cancelled) {
          x.set(-realVisualIndex * slideWidth);
        }
      });
    }

    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [
    activeIndex,
    cloneCount,
    containerWidth,
    hasLoop,
    items.length,
    slideWidth,
    x,
  ]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden', className)}
    >
      <motion.div
        drag={hasLoop ? 'x' : false}
        dragConstraints={{
          left: -visualIndex * slideWidth,
          right: -visualIndex * slideWidth,
        }}
        dragElastic={0.16}
        style={{ x }}
        onDragStart={() => {
          setIsDragging(true);
        }}
        onDragEnd={(_, info) => {
          window.setTimeout(() => {
            setIsDragging(false);
          }, 0);

          if (!containerWidth) return;

          if (info.offset.x <= -SWIPE_THRESHOLD) {
            onNext();
            return;
          }

          if (info.offset.x >= SWIPE_THRESHOLD) {
            onPrevious();
            return;
          }

          animate(x, -visualIndex * slideWidth, {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          });
        }}
        className={cn(
          'flex cursor-grab active:cursor-grabbing',
          trackClassName,
        )}
      >
        {wrappedItems.map(({ item, realIndex, key }) => (
          <div
            key={key}
            style={{
              width: `${100 / Math.max(visibleCount, 1)}%`,
            }}
            className={cn('shrink-0 px-3', slideClassName)}
          >
            {renderItem(item, realIndex, { isDragging })}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
