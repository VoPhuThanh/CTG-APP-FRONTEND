'use client';

import { animate, motion, useMotionValue } from 'motion/react';
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';

const SWIPE_THRESHOLD = 80;

type WrappedCarouselItem<T> = {
  item: T;
  realIndex: number;
  key: string;
};

type DraggableCarouselProps<T> = {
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

function buildWrappedItems<T>(items: T[]): WrappedCarouselItem<T>[] {
  if (items.length <= 1) {
    return items.map((item, index) => ({
      item,
      realIndex: index,
      key: `real-${index}`,
    }));
  }

  const lastIndex = items.length - 1;

  return [
    {
      item: items[lastIndex],
      realIndex: lastIndex,
      key: 'clone-last',
    },
    ...items.map((item, index) => ({
      item,
      realIndex: index,
      key: `real-${index}`,
    })),
    {
      item: items[0],
      realIndex: 0,
      key: 'clone-first',
    },
  ];
}

export function DraggableCarousel<T>({
  items,
  activeIndex,
  onSelect,
  onNext,
  onPrevious,
  renderItem,
  className,
  trackClassName,
  slideClassName,
}: Readonly<DraggableCarouselProps<T>>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);

  const [containerWidth, setContainerWidth] = useState(0);
  const [isSnappingWithoutAnimation, setIsSnappingWithoutAnimation] =
    useState(false);

  const hasLoop = items.length > 1;
  const wrappedItems = useMemo(() => buildWrappedItems(items), [items]);
  const visualIndex = hasLoop ? activeIndex + 1 : activeIndex;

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

    const controls = animate(x, -visualIndex * containerWidth, {
      duration: isSnappingWithoutAnimation ? 0 : 1,
      ease: [0.22, 1, 0.36, 1],
    });

    return controls.stop;
  }, [containerWidth, isSnappingWithoutAnimation, visualIndex, x]);

  if (items.length === 0) {
    return null;
  }

  function snapToRealIndex(realIndex: number) {
    if (!containerWidth) return;

    const nextVisualIndex = hasLoop ? realIndex + 1 : realIndex;

    setIsSnappingWithoutAnimation(true);
    onSelect(realIndex);

    requestAnimationFrame(() => {
      x.set(-nextVisualIndex * containerWidth);
      setIsSnappingWithoutAnimation(false);
    });
  }

  function animateToCloneAndSnap(cloneVisualIndex: number, realIndex: number) {
    if (!containerWidth) return;

    const controls = animate(x, -cloneVisualIndex * containerWidth, {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    });

    controls.then(() => {
      snapToRealIndex(realIndex);
    });
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden', className)}
    >
      <motion.div
        drag={hasLoop ? 'x' : false}
        dragConstraints={{
          left: -visualIndex * containerWidth,
          right: -visualIndex * containerWidth,
        }}
        dragElastic={0.8}
        style={{ x }}
        onDragEnd={(_, info) => {
          if (!containerWidth) return;

          if (info.offset.x <= -SWIPE_THRESHOLD) {
            if (activeIndex === items.length - 1) {
              animateToCloneAndSnap(items.length + 1, 0);
              return;
            }

            onNext();
            return;
          }

          if (info.offset.x >= SWIPE_THRESHOLD) {
            if (activeIndex === 0) {
              animateToCloneAndSnap(0, items.length - 1);
              return;
            }

            onPrevious();
            return;
          }

          animate(x, -visualIndex * containerWidth, {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          });
        }}
        className={cn(
          'flex h-full cursor-grab active:cursor-grabbing',
          trackClassName,
        )}
      >
        {wrappedItems.map(({ item, realIndex, key }) => (
          <div
            key={key}
            className={cn('relative h-full w-full shrink-0', slideClassName)}
          >
            {renderItem(item, realIndex)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
