import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicPost } from '@/modules/posts/types/post.types';
import { getLocalizedPostDate } from '@/modules/posts/utils/post-date';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';
import { getLocalizedTitle } from '@/shared/utils/localized-field';

type RelatedPostsProps = {
  posts: PublicPost[];
  locale: Locale;
  title: string;
  emptyLabel: string;
  dateUnavailable: string;
};

export function RelatedPosts({
  posts,
  locale,
  title,
  emptyLabel,
  dateUnavailable,
}: Readonly<RelatedPostsProps>) {
  return (
    <aside aria-labelledby="related-posts-title" className="min-w-0">
      <div className="border-t-4 border-red-700 bg-slate-50 p-5 lg:sticky lg:top-24">
        <h2
          id="related-posts-title"
          className="text-xl font-black text-slate-950 uppercase"
        >
          {title}
        </h2>
        {posts.length > 0 ? (
          <div className="mt-5 divide-y divide-slate-200">
            {posts.map((post) => {
              const postTitle = getLocalizedTitle(post, locale);
              const imageSource = getPublicMediaSource(post.coverImageAsset);
              const date = getLocalizedPostDate(post.publishedAt, locale);

              return (
                <article key={post.id} className="py-4 first:pt-0 last:pb-0">
                  <Link
                    href={`/news/${post.slug}`}
                    className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3"
                  >
                    <div className="relative aspect-4/3 overflow-hidden bg-slate-900">
                      {imageSource && (
                        <PublicMediaImage
                          asset={post.coverImageAsset}
                          locale={locale}
                          sizes="88px"
                          className="absolute inset-0 size-full object-cover transition duration-300 motion-safe:group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="line-clamp-3 text-sm leading-5 font-extrabold text-slate-900 transition group-hover:text-red-700">
                        {postTitle}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500">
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
            })}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-6 text-slate-600">{emptyLabel}</p>
        )}
      </div>
    </aside>
  );
}
