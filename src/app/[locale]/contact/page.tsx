import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { getPageBanner } from '@/modules/banners/api/banner.api';
import { ContactSection } from '@/modules/contacts/components/contact-section';
import { getPublicContact } from '@/modules/contacts/api/contact.api';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';
import { getLocalizedAddress } from '@/shared/utils/localized-field';

type ContactPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export async function generateMetadata({
  params,
}: Pick<ContactPageProps, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact.seo' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ContactPage({
  params,
}: Readonly<ContactPageProps>) {
  const { locale } = await params;
  const [t, contact, banner] = await Promise.all([
    getTranslations({ locale, namespace: 'contact' }),
    getPublicContact().catch(() => null),
    getPageBanner('contact'),
  ]);

  return (
    <main>
      <MainPageBanner
        page="contact"
        imageAsset={banner?.imageAsset ?? null}
        mobileImageAsset={banner?.mobileImageAsset ?? null}
        locale={locale}
        title={t('banner.title')}
        imageAlt={t('banner.imageAlt')}
        priority
      />

      <ContactSection
        contact={contact}
        localizedAddress={contact ? getLocalizedAddress(contact, locale) : ''}
        labels={{
          title: t('sectionTitle'),
          mapTitle: t('mapTitle'),
          address: t('labels.address'),
          hotline: t('labels.hotline'),
          email: t('labels.email'),
          contactUnavailable: t('states.contactUnavailable'),
          mapUnavailable: t('states.mapUnavailable'),
          form: {
            fullName: t('form.fullName'),
            phone: t('form.phone'),
            email: t('form.email'),
            message: t('form.message'),
            privacyConsentBefore: t('form.privacyConsentBefore'),
            privacyPolicyLabel: t('form.privacyPolicyLabel'),
            privacyConsentAfter: t('form.privacyConsentAfter'),
            promotionConsent: t('form.promotionConsent'),
            submit: t('form.submit'),
            submitting: t('form.submitting'),
            success: t('form.success'),
            error: t('form.error'),
            validation: {
              fullNameRequired: t('validation.fullNameRequired'),
              fullNameLength: t('validation.fullNameLength'),
              phoneRequired: t('validation.phoneRequired'),
              phoneLength: t('validation.phoneLength'),
              emailRequired: t('validation.emailRequired'),
              emailInvalid: t('validation.emailInvalid'),
              messageRequired: t('validation.messageRequired'),
              messageLength: t('validation.messageLength'),
              consentRequired: t('validation.consentRequired'),
            },
          },
        }}
      />
    </main>
  );
}
