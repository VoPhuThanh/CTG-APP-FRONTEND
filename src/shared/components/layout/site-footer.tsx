import {
  RiFacebookBoxFill,
  RiInstagramFill,
  RiMapPinLine,
  RiPhoneLine,
  RiTimeLine,
  RiTiktokFill,
  RiYoutubeFill,
} from 'react-icons/ri';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getPublicSiteSettings } from '@/modules/site-settings/api/site-setting.api';
import type { PublicSiteSetting } from '@/modules/site-settings/types/site-setting.types';
import { Reveal } from '@/shared/components/motion/reveal';

type SiteFooterProps = {
  locale: Locale;
};

type FooterLink = {
  href: string;
  labelKey:
    | 'paymentMethods'
    | 'services'
    | 'memberships'
    | 'privacyPolicy'
    | 'posts'
    | 'contact'
    | 'clubs'
    | 'contractTemplate';
};

const primaryLinks: FooterLink[] = [
  {
    href: '/payment-methods',
    labelKey: 'paymentMethods',
  },
  {
    href: '/services',
    labelKey: 'services',
  },
  {
    href: '/memberships',
    labelKey: 'memberships',
  },
  {
    href: '/privacy-policy',
    labelKey: 'privacyPolicy',
  },
];

const secondaryLinks: FooterLink[] = [
  {
    href: '/news',
    labelKey: 'posts',
  },
  {
    href: '/contact',
    labelKey: 'contact',
  },
  {
    href: '/clubs',
    labelKey: 'clubs',
  },
  {
    href: '/membership-contract',
    labelKey: 'contractTemplate',
  },
];

const socialLinks = [
  {
    key: 'social.facebook_url',
    label: 'Facebook',
    Icon: RiFacebookBoxFill,
  },
  {
    key: 'social.instagram_url',
    label: 'Instagram',
    Icon: RiInstagramFill,
  },
  {
    key: 'social.youtube_url',
    label: 'YouTube',
    Icon: RiYoutubeFill,
  },
  {
    key: 'social.tiktok_url',
    label: 'TikTok',
    Icon: RiTiktokFill,
  },
] as const;

function buildSettingMap(settings: PublicSiteSetting[]): Map<string, string> {
  return new Map(settings.map((setting) => [setting.key, setting.value]));
}

function FooterNavigationLink({
  href,
  children,
}: Readonly<{
  href: string;
  children: React.ReactNode;
}>) {
  return (
    <Link
      href={href}
      className="inline-flex font-body text-base font-normal leading-6 text-white/80 no-underline transition-colors hover:text-white hover:no-underline"
    >
      {children}
    </Link>
  );
}

export async function SiteFooter({ locale }: Readonly<SiteFooterProps>) {
  const t = await getTranslations({
    locale,
    namespace: 'footer',
  });

  const [socialSettings, footerSettings] = await Promise.all([
    getPublicSiteSettings('social').catch(() => []),
    getPublicSiteSettings('footer').catch(() => []),
  ]);

  const settingMap = buildSettingMap([...socialSettings, ...footerSettings]);

  const certificationHref = settingMap.get('footer.certification_url');
  const currentYear = new Date().getFullYear();

  return (
    <Reveal direction="up" distance={32} once>
      <footer className="font-body text-white">
        <div className="bg-[#a50000] px-6 pb-10 pt-12 md:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.8fr] lg:gap-12">
            {/* Contact information */}
            <section>
              <h2 className="font-sans text-2xl font-bold uppercase leading-tight">
                {t('brand')}
              </h2>

              <div className="mt-6 space-y-3 font-body text-base font-normal leading-6 text-white/80">
                <div className="flex items-center gap-3">
                  <RiPhoneLine className="size-4 shrink-0" aria-hidden="true" />
                  <span>{t('contact.phone')}</span>
                </div>

                <div className="flex items-center gap-3">
                  <RiMapPinLine
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t('contact.address')}</span>
                </div>

                <div className="flex items-center gap-3">
                  <RiTimeLine className="size-4 shrink-0" aria-hidden="true" />
                  <span>{t('contact.openingHours')}</span>
                </div>

                <div className="flex items-center gap-3">
                  <RiTimeLine className="size-4 shrink-0" aria-hidden="true" />
                  <span>{t('contact.lifestyleHours')}</span>
                </div>
              </div>
            </section>

            {/* Navigation */}
            <section>
              <h2 className="font-sans text-2xl font-bold uppercase leading-tight">
                {t('menuTitle')}
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-4">
                <div className="flex flex-col items-start gap-4">
                  {primaryLinks.map((item) => (
                    <FooterNavigationLink key={item.href} href={item.href}>
                      {t(`menu.${item.labelKey}`)}
                    </FooterNavigationLink>
                  ))}
                </div>

                <div className="flex flex-col items-start gap-4">
                  {secondaryLinks.map((item) => (
                    <FooterNavigationLink key={item.href} href={item.href}>
                      {t(`menu.${item.labelKey}`)}
                    </FooterNavigationLink>
                  ))}
                </div>
              </div>
            </section>

            {/* Social and certification */}
            <section>
              <h2 className="font-sans text-2xl font-bold uppercase leading-tight">
                {t('socialTitle')}
              </h2>

              <div className="mt-6 flex items-center gap-4">
                {socialLinks.map(({ key, label, Icon }) => {
                  const href = settingMap.get(key);

                  if (!href) {
                    return null;
                  }

                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="inline-flex items-center justify-center text-white/90 transition hover:-translate-y-0.5 hover:text-white"
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-6">
                {certificationHref ? (
                  <a
                    href={certificationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('certificationAlt')}
                    className="inline-block no-underline transition-opacity hover:opacity-90 hover:no-underline"
                  >
                    <Image
                      src="/images/footer/certification.png"
                      alt={t('certificationAlt')}
                      width={250}
                      height={100}
                      className="h-auto max-h-24 w-auto max-w-full object-contain object-left"
                    />
                  </a>
                ) : (
                  <Image
                    src="/images/footer/certification.png"
                    alt={t('certificationAlt')}
                    width={250}
                    height={100}
                    className="h-auto max-h-24 w-auto max-w-full object-contain object-left"
                  />
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="bg-[#720000] px-6 py-6 md:px-8">
          <div className="mx-auto max-w-6xl font-body text-base font-normal leading-6 text-white/80">
            {t('copyright', {
              year: currentYear,
            })}
          </div>
        </div>
      </footer>
    </Reveal>
  );
}
