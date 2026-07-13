import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { SimpleInfoPage } from '@/shared/components/pages/simple-info-page';

type PaymentMethodsPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function PaymentMethodsPage({
  params,
}: Readonly<PaymentMethodsPageProps>) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: 'paymentMethodsPage',
  });

  return (
    <SimpleInfoPage
      title={t('title')}
      paragraphs={[t('intro'), t('details')]}
      backHomeLabel={t('backHome')}
    />
  );
}
