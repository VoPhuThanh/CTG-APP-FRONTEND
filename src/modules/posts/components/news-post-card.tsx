import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicPost } from '@/modules/posts/types/post.types';
import { getLocalizedPostDate } from '@/modules/posts/utils/post-date';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';
import {
  getLocalizedName,
  getLocalizedShortDescription,
  getLocalizedTitle,
} from '@/shared/utils/localized-field';

type NewsPostCardProps = {
  post: PublicPost;
  locale: Locale;
  dateUnavailable: string;
  imageUnavailable: string;
};

export function NewsPostCard({
  post,
  locale,
  dateUnavailable,
  imageUnavailable,
}: Readonly<NewsPostCardProps>) {
  const title = getLocalizedTitle(post, locale);
  const description = getLocalizedShortDescription(post, locale);
  const category = getLocalizedName(post.category, locale);
  const date = getLocalizedPostDate(post.publishedAt, locale);
  const imageSource = getPublicMediaSource(post.coverImageAsset);

  return (
    <article className="h-full border border-slate-200 bg-white shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:border-red-200 hover:shadow-lg">
      <Link
        href={`/news/${post.slug}`}
        aria-label={title}
        className="group grid h-full grid-cols-[7.75rem_minmax(0,1fr)] outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 sm:flex sm:flex-col"
      >
        <div className="relative min-h-36 overflow-hidden bg-slate-900 sm:aspect-16/10 sm:min-h-0">
          {imageSource ? (
            <PublicMediaImage
              asset={post.coverImageAsset}
              locale={locale}
              fallbackAlt={title}
              sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 124px"
              className="absolute inset-0 size-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-slate-900 to-red-950 px-3 text-center text-xs font-bold text-white/75 uppercase">
              {imageUnavailable}
            </div>
          )}
          <div className="absolute inset-0 bg-red-950/0 transition group-hover:bg-red-950/15" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <p className="text-[0.7rem] font-extrabold tracking-[0.08em] text-slate-500 uppercase">
            {category}
          </p>
          <h2 className="mt-2 line-clamp-2 text-base leading-snug font-black text-slate-950 uppercase transition-colors group-hover:text-red-700 sm:text-lg">
            {title}
          </h2>
          {description && (
            <p className="mt-3 hidden line-clamp-3 text-sm leading-6 text-slate-600 sm:block">
              {description}
            </p>
          )}
          <p className="mt-auto pt-3 text-xs font-semibold text-slate-500">
            {date ? (
              <time dateTime={date.dateTime}>{date.label}</time>
            ) : (
              dateUnavailable
            )}
          </p>
        </div>
      </Link>
    </article>
  );
}
