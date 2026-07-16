import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cache } from 'react';

import type { Locale } from '@/i18n/routing';
import { getPublicClubs } from '@/modules/clubs/api/club.api';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import {
  getPublicPostBySlug,
  getPublicPosts,
} from '@/modules/posts/api/post-api';
import { NewsRegistrationSection } from '@/modules/posts/components/news-registration-section';
import { PostArticle } from '@/modules/posts/components/post-article';
import { RelatedPosts } from '@/modules/posts/components/related-posts';
import { loadLocalizedPostContent } from '@/modules/posts/server/post-content';
import type { PublicPost } from '@/modules/posts/types/post.types';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { PublicApiError } from '@/shared/lib/public-api-client';
import { getRenderableImageSource } from '@/shared/utils/image-source';
import {
  getLocalizedShortDescription,
  getLocalizedTitle,
} from '@/shared/utils/localized-field';

type NewsDetailPageProps = {
  params: Promise<{
    locale: Locale;
    slug: string;
  }>;
};

type ClubsResult = {
  data: PublicClub[];
  hasError: boolean;
};

const getPost = cache(async (slug: string): Promise<PublicPost> => {
  try {
    return await getPublicPostBySlug(slug);
  } catch (error) {
    if (error instanceof PublicApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
});

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug);
  const title = getLocalizedTitle(post, locale);
  const description = getLocalizedShortDescription(post, locale);
  const coverImage = getRenderableImageSource(post.coverImageUrl);

  return {
    title,
    description: description || undefined,
    openGraph: {
      title,
      description: description || undefined,
      type: 'article',
      publishedTime: post.publishedAt ?? undefined,
      images: coverImage ? [{ url: coverImage, alt: title }] : undefined,
    },
  };
}

export default async function NewsDetailPage({
  params,
}: Readonly<NewsDetailPageProps>) {
  const { locale, slug } = await params;
  const [t, post, clubsResult] = await Promise.all([
    getTranslations({ locale, namespace: 'news' }),
    getPost(slug),
    getPublicClubs()
      .then<ClubsResult>((data) => ({ data, hasError: false }))
      .catch<ClubsResult>(() => ({ data: [], hasError: true })),
  ]);

  const [content, relatedPosts] = await Promise.all([
    loadLocalizedPostContent({
      contentUrlEn: post.contentUrlEn,
      contentUrlVi: post.contentUrlVi,
      locale,
    }),
    getPublicPosts({
      page: 1,
      limit: 7,
      categorySlug: post.category.slug,
    })
      .then((response) =>
        response.data
          .filter((candidate) => candidate.id !== post.id)
          .slice(0, 6),
      )
      .catch(() => []),
  ]);

  const title = getLocalizedTitle(post, locale);
  const coverImage = getRenderableImageSource(post.coverImageUrl);

  return (
    <main>
      <MainPageBanner
        page="news"
        imageSrc={coverImage}
        imageAlt={t('detail.bannerAlt', { title })}
        priority
        size="detail"
      />

      <section className="bg-white px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-12">
          <PostArticle
            post={post}
            content={content}
            locale={locale}
            dateUnavailable={t('cards.dateUnavailable')}
            contentUnavailableTitle={t('detail.contentUnavailableTitle')}
            contentUnavailableDescription={t(
              'detail.contentUnavailableDescription',
            )}
            fallbackNotice={t('detail.fallbackNotice')}
          />
          <RelatedPosts
            posts={relatedPosts}
            locale={locale}
            title={t('detail.otherNews')}
            emptyLabel={t('detail.noRelatedPosts')}
            dateUnavailable={t('cards.dateUnavailable')}
          />
        </div>
      </section>

      <NewsRegistrationSection
        locale={locale}
        clubs={clubsResult.data}
        hasError={clubsResult.hasError}
      />
    </main>
  );
}
