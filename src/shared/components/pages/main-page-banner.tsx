import Image from 'next/image';

import { Enter } from '@/shared/components/motion/enter';

import {
  MAIN_PAGE_BANNER_IMAGES,
  type MainPageBannerKey,
} from './main-page-banner.config';

type MainPageBannerProps = {
  page: MainPageBannerKey;
  title?: string;
  imageAlt: string;
  imageSrc?: string | null;
  priority?: boolean;
};

export function MainPageBanner({
  page,
  title,
  imageAlt,
  imageSrc,
  priority = false,
}: Readonly<MainPageBannerProps>) {
  const resolvedImageSrc = imageSrc ?? MAIN_PAGE_BANNER_IMAGES[page];

  return (
    <Enter direction="none">
      <section className="relative isolate h-[clamp(22rem,38vw,37.5rem)] overflow-hidden">
        <Image
          src={resolvedImageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/15" />

        {title && (
          <div className="relative mx-auto flex h-full max-w-6xl items-end px-5 pb-16 sm:px-8 sm:pb-20 lg:px-0 lg:pb-24">
            <h1 className="text-3xl font-extrabold uppercase tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h1>
          </div>
        )}
      </section>
    </Enter>
  );
}
