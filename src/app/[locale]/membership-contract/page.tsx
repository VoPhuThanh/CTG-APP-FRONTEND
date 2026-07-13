import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/i18n/routing';
import { SimpleInfoPage } from '@/shared/components/pages/simple-info-page';

type MembershipContractPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function MembershipContractPage({
  params,
}: Readonly<MembershipContractPageProps>) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: 'membershipContractPage',
  });

  return (
    <SimpleInfoPage
      title={t('title')}
      paragraphs={[t('intro'), t('details')]}
      backHomeLabel={t('backHome')}
    />
  );
}
