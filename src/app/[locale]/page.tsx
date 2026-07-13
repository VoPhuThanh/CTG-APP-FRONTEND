import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getHeroCarouselBanners } from '@/modules/banners/api/banner.api';
import { HeroCarousel } from '@/modules/home/components/hero-carousel';
import { HomeServicesSection } from '@/modules/home/components/home-services-section';
import { getPublicFeaturedServices } from '@/modules/services/api/service.api';
import { Enter } from '@/shared/components/motion/enter';
import { HomePostsSection } from '@/modules/home/components/home-post-section';
import { getPublicFeaturedPosts } from '@/modules/posts/api/post-api';
import { HomeBeforeAfterSection } from '@/modules/home/components/home-before-after-section';
import { HomeBmiSection } from '@/modules/home/components/home-bmi-section';

type HomePageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function HomePage({ params }: Readonly<HomePageProps>) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: 'home',
  });

  const [banners, services, posts] = await Promise.all([
    getHeroCarouselBanners(),
    getPublicFeaturedServices(),
    getPublicFeaturedPosts({
      categorySlug: 'member-stories',
      limit: 9,
    }),
  ]);
  return (
    <main>
      <Enter direction="none">
        <HeroCarousel banners={banners} locale={locale} />
      </Enter>

      <HomeServicesSection
        services={services}
        locale={locale}
        title={t('services.title')}
        subtitle={t('services.subtitle')}
        seeMoreLabel={t('services.seeMore')}
      />

      <HomePostsSection
        posts={posts}
        locale={locale}
        title={t('posts.title')}
        subtitle={t('posts.subtitle')}
        readMoreLabel={t('posts.readMore')}
      />

      <HomeBeforeAfterSection locale={locale} />
      <HomeBmiSection locale={locale} />
    </main>
  );
}
