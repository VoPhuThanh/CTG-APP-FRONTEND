'use client';

import { animate, motion, useMotionValue } from 'motion/react';
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';

const SWIPE_THRESHOLD = 80;
const SLIDE_DURATION = 0.8;
const RETURN_DURATION = 0.45;
const SLIDE_EASE = [0.4, 0, 0.2, 1] as const;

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
  const isDraggingRef = useRef(false);
  const x = useMotionValue(0);

  const [containerWidth, setContainerWidth] = useState(0);
  const hasLoop = items.length > 1;
  const wrappedItems = useMemo(() => buildWrappedItems(items), [items]);
  const visualIndex = hasLoop ? activeIndex + 1 : activeIndex;
  const visualIndexRef = useRef(visualIndex);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    visualIndexRef.current = visualIndex;
  }, [visualIndex]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = entry.contentRect.width;

      x.set(-visualIndexRef.current * nextWidth);
      setContainerWidth(nextWidth);
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [x]);

  useEffect(() => {
    if (!containerWidth) return;

    const controls = animate(x, -visualIndex * containerWidth, {
      duration: SLIDE_DURATION,
      ease: SLIDE_EASE,
    });

    return controls.stop;
  }, [containerWidth, visualIndex, x]);

  if (items.length === 0) {
    return null;
  }

  function snapToRealIndex(realIndex: number) {
    if (!containerWidth) return;

    const nextVisualIndex = hasLoop ? realIndex + 1 : realIndex;
    const nextX = -nextVisualIndex * containerWidth;

    // Teleport from the clone to its identical real slide before changing
    // activeIndex. Because both slides look identical, this is invisible.
    x.stop();
    x.set(nextX);

    onSelect(realIndex);
  }

  function animateToCloneAndSnap(cloneVisualIndex: number, realIndex: number) {
    if (!containerWidth) return;

    const cloneX = -cloneVisualIndex * containerWidth;
    const remainingDistance = Math.abs(x.get() - cloneX);

    if (remainingDistance < 2) {
      snapToRealIndex(realIndex);
      return;
    }

    const controls = animate(x, cloneX, {
      duration: Math.min(
        SLIDE_DURATION,
        (remainingDistance / containerWidth) * SLIDE_DURATION,
      ),
      ease: SLIDE_EASE,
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
          left: -(visualIndex + 1) * containerWidth,
          right: -(visualIndex - 1) * containerWidth,
        }}
        dragElastic={0}
        dragMomentum={false}
        // Keep the clone track hidden until its measured initial offset is
        // available, otherwise the prepended last slide flashes on first paint.
        style={{ x, opacity: containerWidth ? 1 : 0 }}
        onDragStart={() => {
          isDraggingRef.current = true;
        }}
        onDragEnd={(_, info) => {
          window.setTimeout(() => {
            isDraggingRef.current = false;
          }, 0);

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
            duration: RETURN_DURATION,
            ease: SLIDE_EASE,
          });
        }}
        onClickCapture={(event) => {
          if (isDraggingRef.current) {
            event.preventDefault();
            event.stopPropagation();
          }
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
