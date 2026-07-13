import { Clock3, MapPin, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6';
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
    href: '/posts',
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
    Icon: FaFacebookF,
  },
  {
    key: 'social.instagram_url',
    label: 'Instagram',
    Icon: FaInstagram,
  },
  {
    key: 'social.youtube_url',
    label: 'YouTube',
    Icon: FaYoutube,
  },
  {
    key: 'social.tiktok_url',
    label: 'TikTok',
    Icon: FaTiktok,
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
      className="group inline-flex text-sm leading-6 text-white/90 transition hover:text-white"
    >
      <span className="relative">
        {children}

        <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
      </span>
    </Link>
  );
}

export async function SiteFooter({ locale }: Readonly<SiteFooterProps>) {
  const t = await getTranslations({
    locale,
    namespace: 'footer',
  });

  const socialSettings = await getPublicSiteSettings('social').catch(() => []);

  const settingMap = buildSettingMap(socialSettings);
  const currentYear = new Date().getFullYear();

  return (
    <Reveal direction="up" distance={32} once>
      <footer className="text-white">
        <div className="bg-[#bd0000] px-6 py-14 md:px-8 lg:py-16">
          <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.8fr] lg:gap-20">
            {/* Contact information */}
            <section>
              <h2 className="text-2xl font-black uppercase tracking-wide">
                {t('brand')}
              </h2>

              <div className="mt-8 space-y-5 text-sm leading-6 text-white/90">
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 size-4 shrink-0" aria-hidden="true" />

                  <span>{t('contact.phone')}</span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />

                  <span>{t('contact.address')}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 className="mt-1 size-4 shrink-0" aria-hidden="true" />

                  <span>{t('contact.openingHours')}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 className="mt-1 size-4 shrink-0" aria-hidden="true" />

                  <span>{t('contact.lifestyleHours')}</span>
                </div>
              </div>
            </section>

            {/* Navigation */}
            <section>
              <h2 className="text-2xl font-black uppercase tracking-wide">
                {t('menuTitle')}
              </h2>

              <div className="mt-8 grid grid-cols-2 gap-x-10 gap-y-4">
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
              <h2 className="text-2xl font-black uppercase tracking-wide">
                {t('socialTitle')}
              </h2>

              <div className="mt-8 flex min-h-11 items-center gap-3">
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
                      className="flex size-10 items-center justify-center rounded-sm bg-white text-[#bd0000] transition hover:-translate-y-1 hover:bg-white/90"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-8">
                <Image
                  src="/images/footer/certification.png"
                  alt={t('certificationAlt')}
                  width={250}
                  height={100}
                  className="h-auto max-h-24 w-auto max-w-full object-contain object-left"
                />
              </div>
            </section>
          </div>
        </div>

        <div className="bg-[#870000] px-6 py-6 md:px-8">
          <div className="mx-auto max-w-6xl text-sm font-medium text-white/90">
            {t('copyright', {
              year: currentYear,
            })}
          </div>
        </div>
      </footer>
    </Reveal>
  );
}
