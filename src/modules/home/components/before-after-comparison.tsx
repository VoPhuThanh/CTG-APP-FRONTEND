'use client';

import { ChevronsLeftRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import type { Locale } from '@/i18n/routing';
import type { BeforeAfterItem } from '@/modules/home/data/before-after.data';
import {
  getAfterImageAlt,
  getBeforeImageAlt,
} from '@/modules/home/data/before-after.data';

type BeforeAfterComparisonProps = {
  item: BeforeAfterItem;
  locale: Locale;
};

type ComparisonImageLayerProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

function ComparisonImageLayer({
  src,
  alt,
  priority = false,
}: Readonly<ComparisonImageLayerProps>) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-200">
      {/* Blurred extension behind the real image */}
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1024px) 555px, 100vw"
        className="scale-110 object-cover blur-xl"
        draggable={false}
        aria-hidden="true"
      />

      {/* Slight darkening prevents the blurred background looking washed out */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Full sharp image */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 555px, 100vw"
        className="object-contain"
        draggable={false}
      />
    </div>
  );
}

export function BeforeAfterComparison({
  item,
  locale,
}: Readonly<BeforeAfterComparisonProps>) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-13/8 w-full select-none overflow-hidden bg-slate-200">
      {/* After image: base layer */}
      <ComparisonImageLayer
        src={item.afterImageUrl}
        alt={getAfterImageAlt(item, locale)}
        priority
      />

      {/* Before image: clipped upper layer */}
      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <ComparisonImageLayer
          src={item.beforeImageUrl}
          alt={getBeforeImageAlt(item, locale)}
          priority
        />
      </div>

      {/* Comparison divider */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_6px_rgba(0,0,0,0.45)]"
        style={{
          left: `${position}%`,
        }}
      >
        <div className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/25 text-white shadow-lg backdrop-blur-sm">
          <ChevronsLeftRight className="size-6" aria-hidden="true" />
        </div>
      </div>

      {/* Invisible interactive slider */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => {
          setPosition(Number(event.target.value));
        }}
        aria-label={
          locale === 'en'
            ? 'Compare before and after images'
            : 'So sánh hình ảnh trước và sau'
        }
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
