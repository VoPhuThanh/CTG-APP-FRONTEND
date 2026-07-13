'use client';

import { animate, motion, useMotionValue } from 'motion/react';
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';

const SWIPE_THRESHOLD = 80;

type CardCarouselProps<T> = {
  items: T[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
  trackClassName?: string;
  slideClassName?: string;
};

function getVisibleCount(width: number): number {
  if (width >= 1280) return 3;
  if (width >= 768) return 2;
  return 1;
}

export function CardCarousel<T>({
  items,
  activeIndex,
  onSelect,
  onNext,
  onPrevious,
  renderItem,
  className,
  trackClassName,
  slideClassName,
}: Readonly<CardCarouselProps<T>>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);

  const [containerWidth, setContainerWidth] = useState(0);

  const visibleCount = useMemo(
    () => getVisibleCount(containerWidth),
    [containerWidth],
  );

  const maxIndex = Math.max(items.length - visibleCount, 0);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);
  const canDrag = items.length > visibleCount;
  const slideWidth = containerWidth / visibleCount;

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
    if (!containerWidth) return;

    if (activeIndex > maxIndex) {
      onSelect(maxIndex);
      return;
    }

    const controls = animate(x, -safeActiveIndex * slideWidth, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    });

    return controls.stop;
  }, [
    activeIndex,
    containerWidth,
    maxIndex,
    onSelect,
    safeActiveIndex,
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
        drag={canDrag ? 'x' : false}
        dragConstraints={{
          left: -maxIndex * slideWidth,
          right: 0,
        }}
        dragElastic={0.12}
        style={{ x }}
        onDragEnd={(_, info) => {
          if (!containerWidth) return;

          if (info.offset.x <= -SWIPE_THRESHOLD) {
            onNext();
            return;
          }

          if (info.offset.x >= SWIPE_THRESHOLD) {
            onPrevious();
            return;
          }

          animate(x, -safeActiveIndex * slideWidth, {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          });
        }}
        className={cn(
          'flex cursor-grab active:cursor-grabbing',
          trackClassName,
        )}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              width: `${100 / visibleCount}%`,
            }}
            className={cn('shrink-0 px-3', slideClassName)}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
