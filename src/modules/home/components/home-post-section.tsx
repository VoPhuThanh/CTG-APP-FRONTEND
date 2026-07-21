'use client';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicPost } from '@/modules/posts/types/post.types';
import { CarouselArrows } from '@/shared/components/carousel/carousel-arrows';
import { CarouselDots } from '@/shared/components/carousel/carousel-dots';
import { LoopingCardCarousel } from '@/shared/components/carousel/looping-card-carousel';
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

  return (
    <article className="h-full bg-white">
      <Link
        href={href}
        aria-label={title}
        onClick={(event) => {
          if (isDragging) {
            event.preventDefault();
          }
        }}
        className="group relative block aspect-16/9 overflow-hidden bg-slate-200"
      >
        {imageSource ? (
          <PublicMediaImage
            asset={post.coverImageAsset}
            locale={locale}
            fallbackAlt={title}
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-slate-800 to-red-950" />
        )}

        <div className="absolute inset-0 bg-red-900/0 transition duration-300 group-hover:bg-red-900/20" />

        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 -skew-x-12 bg-white/15 opacity-0 transition duration-300 group-hover:opacity-100" />
      </Link>

      <div className="px-4 py-4 text-left sm:px-5">
        <p className="text-sm leading-6 text-slate-700">
          {readableDescription.text}

          {readableDescription.isLong && (
            <>
              {' '}
              <Link
                href={href}
                onClick={(event) => {
                  if (isDragging) {
                    event.preventDefault();
                  }
                }}
                className="font-semibold text-red-700 transition hover:text-red-900"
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
    <section className="relative overflow-hidden px-5 py-12 text-white sm:px-8 sm:py-14 xl:py-16">
      <div
        className="pointer-events-none absolute -inset-4 scale-105 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/post-section-bg.jpg')",
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-red-700/75" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-black uppercase tracking-wide sm:text-3xl">
            {title}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/90 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="relative mx-auto mt-8 max-w-6xl bg-white px-3 py-4 text-slate-800 shadow-xl sm:px-4 sm:py-5">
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
              className="[&>button]:size-11 [&>button]:bg-black/10 [&>button]:text-white [&>button:hover]:bg-black/25"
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
