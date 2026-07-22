'use client';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicPost } from '@/modules/posts/types/post.types';
import { CarouselArrows } from '@/shared/components/carousel/carousel-arrows';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { LoopingCardCarousel } from '@/shared/components/carousel/looping-card-carousel';
import { StaticCornerBreadcrumb } from '@/shared/components/media/corner-breadcrumb-hover';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { useCarousel } from '@/shared/hooks/use-carousel';
import {
  getLocalizedShortDescription,
  getLocalizedTitle,
} from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';

const DESCRIPTION_LIMIT = 115;

type HomePostsSectionProps = {
  posts: PublicPost[];
  locale: Locale;
  title: string;
  subtitle: string;
  readMoreLabel: string;
};

function getPostHref(post: PublicPost) {
  return `/news/${post.slug}`;
}

function getReadableDescription(description: string) {
  const normalized = description.trim();

  if (normalized.length <= DESCRIPTION_LIMIT) {
    return {
      text: normalized,
      isLong: false,
    };
  }

  return {
    text: `${normalized.slice(0, DESCRIPTION_LIMIT).trimEnd()}...`,
    isLong: true,
  };
}

function PostCard({
  post,
  locale,
  isDragging,
  readMoreLabel,
}: Readonly<{
  post: PublicPost;
  locale: Locale;
  isDragging: boolean;
  readMoreLabel: string;
}>) {
  const title = getLocalizedTitle(post, locale);
  const description = getLocalizedShortDescription(post, locale);
  const readableDescription = getReadableDescription(description);
  const href = getPostHref(post);
  const imageSource = getPublicMediaSource(post.coverImageAsset);

  const preventNavigationWhileDragging = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (isDragging) {
      event.preventDefault();
    }
  };

  return (
    <article className="flex h-full w-full flex-col bg-white">
      <Link
        href={href}
        aria-label={title}
        onClick={preventNavigationWhileDragging}
        className="group relative mx-4 mt-1 block aspect-[4/3] overflow-hidden bg-slate-200"
      >
        {imageSource ? (
          <PublicMediaImage
            asset={post.coverImageAsset}
            locale={locale}
            fallbackAlt={title}
            sizes="(min-width: 1280px) 330px, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-slate-800 to-red-950" />
        )}

        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-[#a50000]/20" />
      </Link>

      <div className="flex flex-1 px-5 py-5 text-left">
        <p className="text-base font-normal leading-6 text-[#454545]">
          {readableDescription.text}

          {readableDescription.isLong && (
            <>
              {' '}
              <Link
                href={href}
                onClick={preventNavigationWhileDragging}
                className="font-normal hover:underline text-[#a50000] transition-colors hover:text-red-900"
              >
                {readMoreLabel}
              </Link>
            </>
          )}
        </p>
      </div>
    </article>
  );
}

export function HomePostsSection({
  posts,
  locale,
  title,
  subtitle,
  readMoreLabel,
}: Readonly<HomePostsSectionProps>) {
  const { activeIndex, canNavigate, goToIndex, goToNext, goToPrevious } =
    useCarousel({
      itemCount: posts.length,
      loop: true,
    });

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="relative min-h-[680px] overflow-hidden px-5 py-20 text-white sm:min-h-[720px] sm:px-8 sm:py-24 xl:min-h-[780px] xl:py-28">
      <div
        className="pointer-events-none absolute -inset-4 scale-105 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/post-section-bg.jpg')",
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-red-700/75" />

      <StaticCornerBreadcrumb
        className="size-[34rem] md:size-[46rem] xl:size-[58rem]"
        imageClassName="opacity-20"
      />

      <div className="relative z-[3] mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold uppercase leading-[1.2] sm:text-[34px]">
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-6 text-white/90">
            {subtitle}
          </p>
        </div>

        <div className="relative mx-auto mt-10 max-w-6xl bg-white py-4 text-slate-800 shadow-xl sm:py-5">
          <LoopingCardCarousel
            items={posts}
            activeIndex={activeIndex}
            onSelect={goToIndex}
            onNext={goToNext}
            onPrevious={goToPrevious}
            visibleCount={{
              mobile: 1,
              tablet: 2,
              desktop: 3,
            }}
            slideClassName="border-r border-black/10 last:border-r-0"
            renderItem={(post, _index, meta) => (
              <PostCard
                post={post}
                locale={locale}
                isDragging={meta.isDragging}
                readMoreLabel={readMoreLabel}
              />
            )}
          />

          {canNavigate && (
            <CarouselArrows
              onPrevious={goToPrevious}
              onNext={goToNext}
              className={[
                'z-20',
                '[&>button]:size-11',
                '[&>button]:bg-black/10',
                '[&>button]:text-white',
                '[&>button:hover]:bg-black/25',
              ].join(' ')}
            />
          )}
        </div>

        {canNavigate && (
          <CarouselDots
            count={posts.length}
            activeIndex={activeIndex}
            onSelect={goToIndex}
            className="mt-4 [&_button]:bg-white/40 [&_button]:data-[active=true]:bg-white"
          />
        )}
      </div>
    </section>
  );
}
