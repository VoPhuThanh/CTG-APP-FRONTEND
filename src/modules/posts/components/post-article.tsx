import { Languages } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import type { PublicPostDetail } from '@/modules/posts/types/post.types';
import type { LocalizedPostContent } from '@/modules/posts/server/post-content';
import { getLocalizedPostDate } from '@/modules/posts/utils/post-date';
import {
  getLocalizedName,
  getLocalizedShortDescription,
  getLocalizedTitle,
} from '@/shared/utils/localized-field';

import styles from './post-article.module.css';

type PostArticleProps = {
  post: PublicPostDetail;
  content: LocalizedPostContent;
  locale: Locale;
  dateUnavailable: string;
  contentUnavailableTitle: string;
  contentUnavailableDescription: string;
  fallbackNotice: string;
};

export function PostArticle({
  post,
  content,
  locale,
  dateUnavailable,
  contentUnavailableTitle,
  contentUnavailableDescription,
  fallbackNotice,
}: Readonly<PostArticleProps>) {
  const title = getLocalizedTitle(post, locale);
  const description = getLocalizedShortDescription(post, locale);
  const category = getLocalizedName(post.category, locale);
  const date = getLocalizedPostDate(post.publishedAt, locale);

  return (
    <article className="min-w-0">
      <header className="border-b border-slate-200 pb-7 sm:pb-9">
        <p className="text-xs font-extrabold tracking-[0.12em] text-red-700 uppercase">
          {category}
        </p>
        <h1 className="mt-3 text-3xl leading-tight font-black text-slate-950 uppercase sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            {description}
          </p>
        )}
        <p className="mt-5 text-sm font-semibold text-slate-500">
          {date ? (
            <time dateTime={date.dateTime}>{date.label}</time>
          ) : (
            dateUnavailable
          )}
        </p>
      </header>

      {content.status === 'available' ? (
        <>
          {content.isFallback && (
            <div className="mt-7 flex items-start gap-3 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
              <Languages
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0"
              />
              <p>{fallbackNotice}</p>
            </div>
          )}
          <div
            className={`${styles.content} mt-8`}
            dangerouslySetInnerHTML={{ __html: content.html }}
          />
        </>
      ) : (
        <div className="mt-8 border border-slate-200 bg-slate-50 px-5 py-7 sm:px-7">
          <h2 className="text-xl font-black text-slate-950 uppercase">
            {contentUnavailableTitle}
          </h2>
          <p className="mt-2 leading-7 text-slate-600">
            {contentUnavailableDescription}
          </p>
        </div>
      )}
    </article>
  );
}
