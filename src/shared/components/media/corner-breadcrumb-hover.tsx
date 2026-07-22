import Image from 'next/image';

import { cn } from '@/shared/lib/utils';

type CornerBreadcrumbHoverProps = {
  className?: string;
  imageClassName?: string;
};

type StaticCornerBreadcrumbProps = {
  className?: string;
  imageClassName?: string;
};

type BreadcrumbCornerProps = {
  corner: 'top-left' | 'bottom-right';
  className?: string;
  imageClassName?: string;
  animated?: boolean;
};

function BreadcrumbCorner({
  corner,
  className,
  imageClassName,
  animated = true,
}: Readonly<BreadcrumbCornerProps>) {
  const isTopLeft = corner === 'top-left';

  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-[2]',
        'size-52 md:size-64 xl:size-72',
        isTopLeft ? 'left-0 top-0' : 'bottom-0 right-0',
        animated && [
          'opacity-0 transition-opacity duration-50 ease-linear',
          'group-hover:opacity-100',
          'group-focus-visible:opacity-100',
        ],
        className,
      )}
    >
      <span
        className={cn(
          'relative block size-full',
          animated && [
            'will-change-transform',
            'transition-transform duration-[700ms]',
            'ease-[cubic-bezier(0.22,1,0.36,1)]',
          ],
          isTopLeft
            ? animated
              ? [
                  '[transform:translate3d(-100%,-100%,0)]',
                  'group-hover:[transform:translate3d(-35%,-35%,0)]',
                  'group-focus-visible:[transform:translate3d(-35%,-35%,0)]',
                ]
              : '[transform:translate3d(-35%,-35%,0)]'
            : animated
              ? [
                  '[transform:translate3d(100%,100%,0)]',
                  'group-hover:[transform:translate3d(30%,20%,0)]',
                  'group-focus-visible:[transform:translate3d(30%,20%,0)]',
                ]
              : '[transform:translate3d(30%,20%,0)]',
        )}
      >
        <Image
          src="/stripe-breadcrumb.svg"
          alt=""
          fill
          sizes="(min-width: 1280px) 288px, (min-width: 768px) 256px, 208px"
          className={cn(
            'object-contain opacity-25',
            isTopLeft ? 'rotate-180 object-left-top' : 'object-right-bottom',
            imageClassName,
          )}
        />
      </span>
    </span>
  );
}

export function CornerBreadcrumbHover({
  className,
  imageClassName,
}: Readonly<CornerBreadcrumbHoverProps>) {
  return (
    <>
      <BreadcrumbCorner
        corner="top-left"
        className={className}
        imageClassName={imageClassName}
      />

      <BreadcrumbCorner
        corner="bottom-right"
        className={className}
        imageClassName={imageClassName}
      />
    </>
  );
}

export function StaticCornerBreadcrumb({
  className,
  imageClassName,
}: Readonly<StaticCornerBreadcrumbProps>) {
  return (
    <>
      <BreadcrumbCorner
        corner="top-left"
        animated={false}
        className={className}
        imageClassName={imageClassName}
      />

      <BreadcrumbCorner
        corner="bottom-right"
        animated={false}
        className={className}
        imageClassName={imageClassName}
      />
    </>
  );
}
