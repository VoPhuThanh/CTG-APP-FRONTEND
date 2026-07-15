import Image from 'next/image';

import { Enter } from '@/shared/components/motion/enter';

import {
  MAIN_PAGE_BANNER_IMAGES,
  type MainPageBannerKey,
} from './main-page-banner.config';

type MainPageBannerProps = {
  page: MainPageBannerKey;
  title?: string;
  titleAs?: 'h1' | 'p';
  imageAlt: string;
  imageSrc?: string | null;
  priority?: boolean;
  size?: 'default' | 'detail';
};

export function MainPageBanner({
  page,
  title,
  titleAs = 'h1',
  imageAlt,
  imageSrc,
  priority = false,
  size = 'default',
}: Readonly<MainPageBannerProps>) {
  const resolvedImageSrc = imageSrc ?? MAIN_PAGE_BANNER_IMAGES[page];
  const Title = titleAs;

  return (
    <Enter direction="none">
      <section
        className={
          size === 'detail'
            ? 'relative isolate h-[clamp(13rem,36vw,34rem)] overflow-hidden'
            : 'relative isolate h-[clamp(22rem,38vw,37.5rem)] overflow-hidden'
        }
      >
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
            <Title className="py-1 text-3xl leading-[1.15] font-extrabold break-words text-white uppercase tracking-tight drop-shadow-md sm:text-4xl lg:text-[2.75rem]">
              {title}
            </Title>
          </div>
        )}
      </section>
    </Enter>
  );
}
